const textEnc = new TextEncoder();
const textDec = new TextDecoder();

export const RELAY_BROKERS = [
  { url: "wss://mqtt-dashboard.com:8884/mqtt", protocol: "mqtt" },
  { url: "wss://broker.emqx.io:8084/mqtt", protocol: "mqtt" },
  { url: "wss://broker.hivemq.com:8884/mqtt", protocol: "mqttv3.1" },
];

function encodeVarInt(n) {
  const out = [];
  let v = n;
  do {
    let b = v % 128;
    v = Math.floor(v / 128);
    if (v > 0) b |= 128;
    out.push(b);
  } while (v > 0);
  return out;
}

function encodeUtf8Bytes(bytes) {
  const len = bytes.length;
  const out = new Uint8Array(2 + len);
  out[0] = (len >> 8) & 0xff;
  out[1] = len & 0xff;
  out.set(bytes, 2);
  return out;
}

function buildPacket(firstByte, ...sections) {
  let remLen = 0;
  for (const s of sections) remLen += s.length;
  const varLen = encodeVarInt(remLen);
  const out = new Uint8Array(1 + varLen.length + remLen);
  out[0] = firstByte;
  out.set(varLen, 1);
  let off = 1 + varLen.length;
  for (const s of sections) {
    out.set(s, off);
    off += s.length;
  }
  return out;
}

/**
 * Lightweight zero-dependency MQTT 3.1.1 client over encrypted WebSockets (WSS).
 * Used as a global NAT/firewall-proof multiplayer relay when direct WebRTC P2P is blocked.
 */
export class WssRelayClient {
  constructor() {
    this.ws = null;
    this.brokerUrl = "";
    this.connected = false;
    this.closed = false;
    this._rxBuf = new Uint8Array(0);
    this._nextPacketId = 1;
    this._pingInterval = null;
    this._subWaiters = new Map();
    this._onMessage = null;
    this._onClose = null;
    this._clientId = `thaye_${Math.random().toString(36).slice(2, 11)}`;
  }

  onMessage(cb) {
    this._onMessage = cb;
  }

  onClose(cb) {
    this._onClose = cb;
  }

  async connect(timeoutPerBrokerMs = 4500) {
    this.closed = false;
    let lastErr = null;
    for (const broker of RELAY_BROKERS) {
      if (this.closed) throw new Error("Relay client closed.");
      try {
        await this._connectSingle(broker, timeoutPerBrokerMs);
        return { url: broker.url };
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr || new Error("Unable to reach any global relay server.");
  }

  _connectSingle(broker, timeoutMs) {
    return new Promise((resolve, reject) => {
      let settled = false;
      let ws;
      try {
        ws = broker.protocol ? new WebSocket(broker.url, broker.protocol) : new WebSocket(broker.url);
      } catch (err) {
        reject(err);
        return;
      }
      ws.binaryType = "arraybuffer";

      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          try {
            ws.close();
          } catch (_) {}
          reject(new Error(`Relay timeout (${broker.url})`));
        }
      }, timeoutMs);

      const fail = (err) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try {
          ws.close();
        } catch (_) {}
        reject(err instanceof Error ? err : new Error(String(err || "Relay connect error")));
      };

      ws.addEventListener("open", () => {
        if (this.closed || settled) {
          try {
            ws.close();
          } catch (_) {}
          return;
        }
        const proto = encodeUtf8Bytes(textEnc.encode("MQTT"));
        const vh = new Uint8Array(proto.length + 4);
        vh.set(proto, 0);
        vh[proto.length] = 4; // MQTT 3.1.1
        vh[proto.length + 1] = 0x02; // Clean session
        vh[proto.length + 2] = 0; // Keep alive MSB
        vh[proto.length + 3] = 30; // Keep alive LSB (30s)
        const cid = encodeUtf8Bytes(textEnc.encode(this._clientId));
        ws.send(buildPacket(0x10, vh, cid));
      });

      ws.addEventListener("message", (ev) => {
        const chunk = new Uint8Array(ev.data);
        if (!settled) {
          // Wait for CONNACK (type 2) before handing over to steady-state stream
          this._appendRx(chunk);
          this._drainPackets((type, _flags, payload) => {
            if (!settled && type === 2) {
              const rc = payload[1];
              if (rc !== 0) {
                fail(new Error(`MQTT CONNACK rejected (${rc})`));
                return;
              }
              settled = true;
              clearTimeout(timer);
              this.ws = ws;
              this.brokerUrl = broker.url;
              this.connected = true;
              this._startKeepalive();
              resolve();
            }
          });
          return;
        }
        this._appendRx(chunk);
        this._drainPackets((type, flags, payload) => this._handlePacket(type, flags, payload));
      });

      ws.addEventListener("error", () => {
        if (!settled) {
          fail(new Error(`WebSocket error (${broker.url})`));
        } else if (this.connected && !this.closed) {
          this._handleUnexpectedClose();
        }
      });

      ws.addEventListener("close", () => {
        if (!settled) {
          fail(new Error(`WebSocket closed (${broker.url})`));
        } else if (this.connected && !this.closed) {
          this._handleUnexpectedClose();
        }
      });
    });
  }

  _startKeepalive() {
    clearInterval(this._pingInterval);
    this._pingInterval = setInterval(() => {
      if (!this.connected || this.closed || this.ws?.readyState !== WebSocket.OPEN) return;
      try {
        this.ws.send(new Uint8Array([0xc0, 0x00]));
      } catch (_) {}
    }, 20000);
  }

  _handleUnexpectedClose() {
    this.connected = false;
    clearInterval(this._pingInterval);
    this._pingInterval = null;
    for (const waiter of this._subWaiters.values()) {
      clearTimeout(waiter.timer);
      waiter.reject(new Error("Relay closed before SUBACK."));
    }
    this._subWaiters.clear();
    if (!this.closed) {
      this._onClose?.();
    }
  }

  _appendRx(chunk) {
    if (this._rxBuf.length === 0) {
      this._rxBuf = chunk;
      return;
    }
    const merged = new Uint8Array(this._rxBuf.length + chunk.length);
    merged.set(this._rxBuf, 0);
    merged.set(chunk, this._rxBuf.length);
    this._rxBuf = merged;
  }

  _drainPackets(dispatch) {
    const buf = this._rxBuf;
    let offset = 0;

    while (offset + 2 <= buf.length) {
      const firstByte = buf[offset];
      let mult = 1;
      let remLen = 0;
      let pos = offset + 1;
      let varDone = false;

      for (let i = 0; i < 4; i++) {
        if (pos >= buf.length) break;
        const b = buf[pos++];
        remLen += (b & 0x7f) * mult;
        mult *= 128;
        if ((b & 0x80) === 0) {
          varDone = true;
          break;
        }
      }
      if (!varDone) break;

      const totalLen = (pos - offset) + remLen;
      if (offset + totalLen > buf.length) break;

      const payload = buf.subarray(pos, offset + totalLen);
      offset += totalLen;
      dispatch(firstByte >> 4, firstByte & 0x0f, payload);
    }

    this._rxBuf = offset > 0 ? buf.slice(offset) : buf;
  }

  _handlePacket(type, flags, payload) {
    if (type === 9 && payload.length >= 2) {
      // SUBACK
      const pid = (payload[0] << 8) | payload[1];
      const waiter = this._subWaiters.get(pid);
      if (waiter) {
        clearTimeout(waiter.timer);
        this._subWaiters.delete(pid);
        waiter.resolve();
      }
      return;
    }

    if (type === 3 && payload.length >= 2) {
      // PUBLISH
      const tLen = (payload[0] << 8) | payload[1];
      let off = 2 + tLen;
      if (off > payload.length) return;
      const topic = textDec.decode(payload.subarray(2, off));
      const qos = (flags >> 1) & 0x03;
      if (qos > 0) off += 2;
      if (off > payload.length) return;
      const jsonStr = textDec.decode(payload.subarray(off));
      try {
        const parsed = JSON.parse(jsonStr);
        this._onMessage?.(topic, parsed);
      } catch (_) {
        // Ignore malformed payloads
      }
    }
  }

  subscribe(topics, timeoutMs = 4500) {
    const list = Array.isArray(topics) ? topics : [topics];
    if (!this.connected || this.closed || this.ws?.readyState !== WebSocket.OPEN) {
      return Promise.reject(new Error("Relay not connected."));
    }
    const pid = this._nextPacketId;
    this._nextPacketId = (this._nextPacketId % 65535) + 1;
    const vh = new Uint8Array([(pid >> 8) & 0xff, pid & 0xff]);
    const parts = [vh];
    for (const t of list) {
      const tb = encodeUtf8Bytes(textEnc.encode(t));
      const entry = new Uint8Array(tb.length + 1);
      entry.set(tb, 0);
      entry[tb.length] = 0; // QoS 0
      parts.push(entry);
    }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this._subWaiters.delete(pid);
        reject(new Error("Relay subscribe timed out."));
      }, timeoutMs);
      this._subWaiters.set(pid, { resolve, reject, timer });
      try {
        this.ws.send(buildPacket(0x82, ...parts));
      } catch (err) {
        clearTimeout(timer);
        this._subWaiters.delete(pid);
        reject(err);
      }
    });
  }

  publishJson(topic, obj) {
    if (!this.connected || this.closed || this.ws?.readyState !== WebSocket.OPEN) return false;
    try {
      const tBytes = encodeUtf8Bytes(textEnc.encode(topic));
      const pBytes = textEnc.encode(JSON.stringify(obj));
      this.ws.send(buildPacket(0x30, tBytes, pBytes));
      return true;
    } catch (_) {
      return false;
    }
  }

  close() {
    this.closed = true;
    const wasOpen = this.connected && this.ws?.readyState === WebSocket.OPEN;
    this.connected = false;
    clearInterval(this._pingInterval);
    this._pingInterval = null;
    for (const waiter of this._subWaiters.values()) {
      clearTimeout(waiter.timer);
      waiter.reject(new Error("Relay closed."));
    }
    this._subWaiters.clear();
    if (this.ws) {
      try {
        if (wasOpen) this.ws.send(new Uint8Array([0xe0, 0x00]));
      } catch (_) {}
      try {
        this.ws.close();
      } catch (_) {}
      this.ws = null;
    }
    this._rxBuf = new Uint8Array(0);
  }
}
