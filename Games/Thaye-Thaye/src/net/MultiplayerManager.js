import { Peer } from "peerjs";
import { WssRelayClient } from "./WssRelayClient.js";

const PEER_PREFIX = "thaye-thaye-room-";
const RELAY_PREFIX = "thaye-thaye/v2/r/";
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MAX_PLAYERS = 5;

const PEER_CONFIG = {
  pingInterval: 5000,
  config: {
    iceCandidatePoolSize: 10,
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
      { urls: "stun:stun2.l.google.com:19302" },
      { urls: "stun:stun.cloudflare.com:3478" },
    ],
  },
};

function generateRoomCode(len = 5) {
  let out = "";
  for (let i = 0; i < len; i++) {
    out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return out;
}

export function normalizeRoomCode(raw) {
  const cleaned = String(raw || "")
    .trim()
    .toUpperCase()
    .replace(/^THAYE-/, "")
    .replace(/[^A-Z0-9]/g, "");
  return cleaned;
}

export function sanitizeCallsign(raw, fallback = "OPERATIVE") {
  const clean = String(raw || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9 _-]/g, "")
    .slice(0, 12);
  return clean || fallback;
}

/**
 * Hybrid WebRTC P2P + Encrypted Global WSS Relay multiplayer manager (Host-authoritative, 2-5 players).
 * Uses direct P2P when NAT allows, and seamlessly fails over to a global WebSocket relay
 * when players are across mobile carrier CGNAT, Symmetric NAT, or strict firewalls.
 */
export class MultiplayerManager {
  constructor(callbacks = {}) {
    this.callbacks = callbacks;
    this.role = "none"; // none | host | client
    this.roomCode = "";
    this.peer = null;
    this.relay = null;
    this.clientRelayId = "";
    this.localId = "";
    this.localName = "OPERATIVE";
    this.connections = new Map(); // peerId -> connection (P2P DataConnection or Relay adapter)
    this.hostConn = null; // connection to host (client only)
    this.players = []; // [{ id, peerId, name, slot, isHost, ping }]
    this.settings = {
      scoreLimit: 20,
      fillBots: false,
      difficulty: "hard",
    };
    this.inMatch = false;
    this.nextPlayerNum = 1;
    this._pingTimer = null;
    this._pendingJoinTimer = null;
    this._p2pFallbackTimer = null;
    this._p2pJoinRetryTimer = null;
    this._relayJoinRetry2Timer = null;
    this._relayNoReplyTimer = null;
    this._hostSilenceTimer = null;
    this._pingSentAt = new Map();
    this._intentionalClose = false;
    this._sessionToken = 0;
    this._lastRelaySnapAt = 0;
  }

  _canSendRelayStateNow() {
    const isRateLimitedBroker = this.relay?.brokerUrl?.includes("emqx");
    if (!isRateLimitedBroker) return true;
    const now = performance.now();
    if (now - this._lastRelaySnapAt < 95) return false;
    this._lastRelaySnapAt = now;
    return true;
  }

  setCallbacks(callbacks) {
    this.callbacks = { ...this.callbacks, ...callbacks };
  }

  isHost() {
    return this.role === "host";
  }

  isClient() {
    return this.role === "client";
  }

  isConnected() {
    return this.role === "host" || (this.role === "client" && !!this.hostConn?.open);
  }

  _emitLobby() {
    this.callbacks.onLobbyUpdate?.({
      role: this.role,
      roomCode: this.roomCode,
      localId: this.localId,
      players: this.players.map((p) => ({ ...p })),
      settings: { ...this.settings },
      inMatch: this.inMatch,
    });
  }

  _emitStatus(msg, isError = false) {
    this.callbacks.onStatus?.(msg, isError);
  }

  _emitError(msg) {
    this.callbacks.onError?.(msg);
  }

  _lowestFreeSlot() {
    const used = new Set(this.players.map((p) => p.slot));
    for (let s = 0; s < MAX_PLAYERS; s++) {
      if (!used.has(s)) return s;
    }
    return -1;
  }

  _clearTimers() {
    clearInterval(this._pingTimer);
    clearTimeout(this._pendingJoinTimer);
    clearTimeout(this._p2pFallbackTimer);
    clearTimeout(this._p2pJoinRetryTimer);
    clearTimeout(this._relayJoinRetry2Timer);
    clearTimeout(this._relayNoReplyTimer);
    clearInterval(this._hostSilenceTimer);
    this._pingTimer = null;
    this._pendingJoinTimer = null;
    this._p2pFallbackTimer = null;
    this._p2pJoinRetryTimer = null;
    this._relayJoinRetry2Timer = null;
    this._relayNoReplyTimer = null;
    this._hostSilenceTimer = null;
  }

  _relayTopics(code) {
    const base = `${RELAY_PREFIX}${code}`;
    return {
      hostIn: `${base}/h`,
      clientDirect: (cid) => `${base}/c/${cid}`,
      broadcastAll: `${base}/all`,
    };
  }

  createRoom(playerName, initialSettings = {}) {
    this.disconnect();
    this._intentionalClose = false;
    this.localName = sanitizeCallsign(playerName, "HOST");
    this.settings = {
      scoreLimit: initialSettings.scoreLimit ?? 20,
      fillBots: !!initialSettings.fillBots,
      difficulty: initialSettings.difficulty ?? "hard",
    };

    return new Promise((resolve, reject) => {
      let attempts = 0;

      const tryCreate = () => {
        const token = ++this._sessionToken;
        attempts += 1;
        const code = generateRoomCode(5);
        const peerId = `${PEER_PREFIX}${code}`;
        const topics = this._relayTopics(code);
        this._emitStatus("Creating room...", false);

        let peer = null;
        let relay = null;
        let peerDone = false;
        let peerFailed = false;
        let relayDone = false;
        let relayFailed = false;
        let settled = false;

        const activateHost = () => {
          if (settled || token !== this._sessionToken) return;
          settled = true;
          clearTimeout(startupTimeout);
          clearTimeout(peerSoftTimer);

          this.role = "host";
          this.roomCode = code;
          this.localId = "p0";
          this.nextPlayerNum = 1;
          this.inMatch = false;
          this.players = [
            {
              id: "p0",
              peerId,
              name: this.localName,
              slot: 0,
              isHost: true,
              ping: 0,
            },
          ];

          this._startHeartbeat();
          this._emitStatus(`Room ${code} ready. Waiting for players...`, false);
          this._emitLobby();
          resolve(code);
        };

        const checkFailBoth = (msg) => {
          if (settled || token !== this._sessionToken) return;
          if (peerFailed && relayFailed) {
            settled = true;
            clearTimeout(startupTimeout);
            clearTimeout(peerSoftTimer);
            this.disconnect();
            this._emitError(msg);
            reject(new Error(msg));
          }
        };

        const startupTimeout = setTimeout(() => {
          if (!settled && token === this._sessionToken) {
            if (relayDone) {
              activateHost();
            } else {
              settled = true;
              clearTimeout(peerSoftTimer);
              this.disconnect();
              const msg = "Timed out contacting multiplayer servers.";
              this._emitError(msg);
              reject(new Error(msg));
            }
          }
        }, 14000);

        // If PeerJS signaling takes >5s but global WSS relay is already live, open lobby immediately
        const peerSoftTimer = setTimeout(() => {
          if (!settled && token === this._sessionToken && relayDone) {
            activateHost();
          }
        }, 5000);

        // Channel 1: Global encrypted WSS relay (always active for cross-network / CGNAT clients)
        relay = new WssRelayClient();
        this.relay = relay;
        relay.onMessage((topic, envelope) => {
          if (token !== this._sessionToken || topic !== topics.hostIn) return;
          if (!envelope || typeof envelope !== "object" || !envelope.from || !envelope.msg) return;
          this._handleIncomingRelayClientMsg(code, envelope.from, envelope.msg);
        });
        relay
          .connect(5500)
          .then(() => {
            if (token !== this._sessionToken) {
              relay.close();
              return;
            }
            return relay.subscribe(topics.hostIn, 4500);
          })
          .then(() => {
            if (token !== this._sessionToken) return;
            relayDone = true;
            if (!settled && peerFailed) {
              activateHost();
            }
          })
          .catch(() => {
            if (token !== this._sessionToken) return;
            relayFailed = true;
            checkFailBoth("Failed to reach multiplayer servers.");
          });

        // Channel 2: Direct WebRTC PeerJS P2P
        peer = new Peer(peerId, PEER_CONFIG);
        this.peer = peer;

        peer.on("open", () => {
          if (token !== this._sessionToken) return;
          peerDone = true;
          activateHost();
        });

        peer.on("connection", (conn) => {
          if (token !== this._sessionToken) return;
          this._handleIncomingP2PClient(conn);
        });

        peer.on("error", (err) => {
          if (token !== this._sessionToken) return;
          if (!settled && err?.type === "unavailable-id" && attempts < 3) {
            clearTimeout(startupTimeout);
            clearTimeout(peerSoftTimer);
            try {
              relay?.close();
            } catch (_) {}
            this.relay = null;
            try {
              peer.destroy();
            } catch (_) {}
            this.peer = null;
            tryCreate();
            return;
          }
          if (!settled && !peerDone) {
            peerFailed = true;
            if (relayDone) {
              activateHost();
            } else {
              checkFailBoth(`Failed to create room: ${err?.message || err?.type || "Unknown error"}`);
            }
          } else if (settled) {
            this._emitStatus(`Network warning: ${err?.type || err?.message || "Connection error"}`, true);
          }
        });

        peer.on("disconnected", () => {
          if (!this._intentionalClose && this.role === "host" && token === this._sessionToken) {
            try {
              peer.reconnect();
            } catch (_) {}
          }
        });
      };

      tryCreate();
    });
  }

  _registerClientConnection(conn) {
    let dropped = false;
    const handleDrop = () => {
      if (dropped) return;
      dropped = true;
      conn.open = false;
      this.connections.delete(conn.peer);
      this._pingSentAt.delete(conn.peer);
      const idx = this.players.findIndex((p) => p.peerId === conn.peer);
      if (idx === -1) return;
      const [removed] = this.players.splice(idx, 1);

      if (this.inMatch) {
        this.sendToAll({ type: "player_left", playerId: removed.id, name: removed.name });
        this.callbacks.onPlayerLeft?.(removed);
      } else {
        this._broadcastLobbyState();
      }
      this._emitLobby();
    };
    conn._dropHandler = handleDrop;
    return handleDrop;
  }

  _handleClientData(conn, msg) {
    if (!msg || typeof msg !== "object") return;
    if (conn.transport === "relay") {
      conn.lastSeen = performance.now();
    }

    if (msg.type === "client_leave") {
      conn._dropHandler?.();
      return;
    }

    if (msg.type === "join") {
      // Idempotent welcome if the same client already joined (e.g. join retry packet)
      const existing = this.players.find((p) => p.peerId === conn.peer);
      if (existing) {
        conn.send({
          type: "welcome",
          localId: existing.id,
          roomCode: this.roomCode,
          players: this.players.map((p) => ({ ...p })),
          settings: { ...this.settings },
        });
        return;
      }

      if (this.inMatch) {
        conn.send({ type: "join_error", message: "Match already in progress." });
        setTimeout(() => {
          try {
            conn.close?.();
          } catch (_) {}
        }, 120);
        return;
      }
      if (this.players.length >= MAX_PLAYERS) {
        conn.send({ type: "join_error", message: "Room is full (5/5 players)." });
        setTimeout(() => {
          try {
            conn.close?.();
          } catch (_) {}
        }, 120);
        return;
      }

      const slot = this._lowestFreeSlot();
      if (slot < 0) {
        conn.send({ type: "join_error", message: "No free player slots." });
        return;
      }

      const id = `p${this.nextPlayerNum++}`;
      const rawName = sanitizeCallsign(msg.name, `PLAYER ${slot + 1}`);
      const existingNames = new Set(this.players.map((p) => p.name));
      let finalName = rawName;
      let suffix = 2;
      while (existingNames.has(finalName)) {
        finalName = `${rawName.slice(0, 10)}#${suffix++}`;
      }

      const player = {
        id,
        peerId: conn.peer,
        name: finalName,
        slot,
        isHost: false,
        ping: 0,
      };
      this.connections.set(conn.peer, conn);
      this.players.push(player);

      conn.send({
        type: "welcome",
        localId: id,
        roomCode: this.roomCode,
        players: this.players.map((p) => ({ ...p })),
        settings: { ...this.settings },
      });
      this._broadcastLobbyState();
      this._emitLobby();
      return;
    }

    if (msg.type === "pong") {
      const sentAt = this._pingSentAt.get(conn.peer);
      if (typeof sentAt === "number") {
        const rtt = Math.max(1, Math.round(performance.now() - sentAt));
        const p = this.players.find((pl) => pl.peerId === conn.peer);
        if (p) p.ping = rtt;
      }
      return;
    }

    if (!this.connections.has(conn.peer)) return;
    this.callbacks.onMessage?.(conn.peer, msg);
  }

  _handleIncomingP2PClient(conn) {
    conn.transport = "p2p";
    const handleDrop = this._registerClientConnection(conn);
    conn.on("data", (msg) => this._handleClientData(conn, msg));
    conn.on("close", handleDrop);
    conn.on("error", handleDrop);
  }

  _handleIncomingRelayClientMsg(code, clientId, msg) {
    if (this.role !== "host" || this.roomCode !== code) return;
    let conn = this.connections.get(clientId);
    if (!conn) {
      if (msg?.type !== "join") return;
      const topics = this._relayTopics(code);
      const relayRef = this.relay;
      conn = {
        peer: clientId,
        transport: "relay",
        open: true,
        lastSeen: performance.now(),
        send: (m) => {
          relayRef?.publishJson(topics.clientDirect(clientId), m);
        },
        close: () => {
          conn._dropHandler?.();
        },
      };
      this._registerClientConnection(conn);
    }
    this._handleClientData(conn, msg);
  }

  joinRoom(rawCode, playerName, { fromInvite = false } = {}) {
    const code = normalizeRoomCode(rawCode);
    if (code.length < 4 || code.length > 8) {
      const msg = fromInvite
        ? "This invite link is no longer active."
        : "Enter a valid 5-character room code.";
      this._emitError(msg);
      return Promise.reject(new Error(msg));
    }

    this.disconnect();
    this._intentionalClose = false;
    const token = ++this._sessionToken;
    this.localName = sanitizeCallsign(playerName, "PLAYER");

    return new Promise((resolve, reject) => {
      this._emitStatus(`Connecting to room ${code}...`, false);
      let settled = false;
      let relayFallbackStarted = false;
      let p2pAborting = false;

      const unavailableMsg = fromInvite
        ? "This invite link is no longer active."
        : `Room ${code} is not active or could not be found.`;

      const failJoin = (msg) => {
        if (settled || token !== this._sessionToken) return;
        settled = true;
        this._clearTimers();
        this.disconnect();
        this._emitError(msg);
        reject(new Error(msg));
      };

      const cleanupP2PBeforeFallback = () => {
        p2pAborting = true;
        clearTimeout(this._p2pFallbackTimer);
        clearTimeout(this._p2pJoinRetryTimer);
        this._p2pFallbackTimer = null;
        this._p2pJoinRetryTimer = null;
        if (this.hostConn && this.hostConn.transport === "p2p") {
          try {
            this.hostConn.close();
          } catch (_) {}
          this.hostConn = null;
        }
        if (this.peer) {
          try {
            this.peer.destroy();
          } catch (_) {}
          this.peer = null;
        }
      };

      const handleClientInbound = (msg, sourceConn) => {
        if (!msg || typeof msg !== "object" || token !== this._sessionToken) return;

        if (msg.type === "join_error") {
          failJoin(msg.message || "Unable to join room.");
          return;
        }

        if (msg.type === "host_closed") {
          handleHostDrop();
          return;
        }

        if (msg.type === "welcome") {
          if (!settled) {
            settled = true;
            clearTimeout(this._pendingJoinTimer);
            clearTimeout(this._p2pFallbackTimer);
            clearTimeout(this._p2pJoinRetryTimer);
            clearTimeout(this._relayNoReplyTimer);
          }
          if (sourceConn) this.hostConn = sourceConn;
          this.role = "client";
          this.roomCode = msg.roomCode || code;
          this.localId = msg.localId;
          this.players = Array.isArray(msg.players) ? msg.players : [];
          this.settings = msg.settings || this.settings;
          this.inMatch = false;
          this._emitStatus(`Connected to room ${this.roomCode}`, false);
          this._emitLobby();
          resolve(this.roomCode);
          return;
        }

        if (!settled) return;

        if (msg.type === "lobby_state") {
          this.players = Array.isArray(msg.players) ? msg.players : this.players;
          if (msg.settings) this.settings = msg.settings;
          this.inMatch = !!msg.inMatch;
          this._emitLobby();
          return;
        }

        if (msg.type === "ping") {
          this.hostConn?.send({ type: "pong", t: msg.t });
          return;
        }

        if (msg.type === "match_start") {
          this.inMatch = true;
          this.callbacks.onMatchStart?.(msg.payload);
          return;
        }

        if (msg.type === "return_lobby") {
          this.inMatch = false;
          if (Array.isArray(msg.players)) this.players = msg.players;
          if (msg.settings) this.settings = msg.settings;
          this.callbacks.onReturnLobby?.();
          this._emitLobby();
          return;
        }

        if (msg.type === "player_left") {
          this.players = this.players.filter((p) => p.id !== msg.playerId);
          this.callbacks.onPlayerLeft?.({ id: msg.playerId, name: msg.name });
          this._emitLobby();
          return;
        }

        this.callbacks.onMessage?.(sourceConn?.peer || `${PEER_PREFIX}${code}`, msg);
      };

      const handleHostDrop = () => {
        if (token !== this._sessionToken) return;
        if (!settled) {
          failJoin(unavailableMsg);
          return;
        }
        if (this._intentionalClose) return;
        const wasInMatch = this.inMatch;
        this.disconnect();
        this.callbacks.onHostDisconnect?.(wasInMatch);
      };

      const startRelayFallback = () => {
        if (relayFallbackStarted || settled || token !== this._sessionToken) return;
        relayFallbackStarted = true;
        cleanupP2PBeforeFallback();
        this._emitStatus("Connecting via global relay...", false);

        const topics = this._relayTopics(code);
        const clientRelayId = `r_${Math.random().toString(36).slice(2, 10)}`;
        this.clientRelayId = clientRelayId;

        const relay = new WssRelayClient();
        this.relay = relay;
        let lastHostRx = performance.now();

        const relayConn = {
          peer: `${PEER_PREFIX}${code}`,
          transport: "relay",
          open: true,
          send: (m) => {
            relay.publishJson(topics.hostIn, { from: clientRelayId, msg: m });
          },
          close: () => {},
        };

        relay.onMessage((topic, payload) => {
          if (token !== this._sessionToken) return;
          let actualMsg = null;
          if (topic === topics.clientDirect(clientRelayId)) {
            actualMsg = payload;
          } else if (topic === topics.broadcastAll && payload && typeof payload === "object") {
            if (payload.exclude === clientRelayId) return;
            actualMsg = payload.msg;
          }
          if (!actualMsg) return;
          lastHostRx = performance.now();
          handleClientInbound(actualMsg, relayConn);
        });

        relay.onClose(() => {
          if (token !== this._sessionToken || this._intentionalClose) return;
          handleHostDrop();
        });

        relay
          .connect(5500)
          .then(() => {
            if (token !== this._sessionToken) {
              relay.close();
              return;
            }
            return relay.subscribe([topics.clientDirect(clientRelayId), topics.broadcastAll], 4500);
          })
          .then(() => {
            if (token !== this._sessionToken || settled) return;
            const sendJoin = () => {
              if (!settled && token === this._sessionToken) {
                relay.publishJson(topics.hostIn, {
                  from: clientRelayId,
                  msg: { type: "join", name: this.localName },
                });
              }
            };
            sendJoin();
            this._p2pJoinRetryTimer = setTimeout(sendJoin, 1500);
            this._relayJoinRetry2Timer = setTimeout(sendJoin, 3500);
            this._relayNoReplyTimer = setTimeout(() => {
              if (!settled && token === this._sessionToken) {
                failJoin(unavailableMsg);
              }
            }, 6500);

            clearInterval(this._hostSilenceTimer);
            this._hostSilenceTimer = setInterval(() => {
              if (!settled || token !== this._sessionToken || this._intentionalClose) return;
              if (performance.now() - lastHostRx > 12000) {
                handleHostDrop();
              }
            }, 3000);
          })
          .catch(() => {
            if (!settled && token === this._sessionToken) {
              failJoin("Could not connect to multiplayer relay. Check your internet connection.");
            }
          });
      };

      // Overall hard timeout covering both direct P2P attempt and global relay failover
      this._pendingJoinTimer = setTimeout(() => {
        failJoin(
          fromInvite
            ? "This invite link is no longer active."
            : "Connection timed out. Check the room code or network."
        );
      }, 18000);

      // Step 1: Attempt direct WebRTC PeerJS P2P first, with 4.2s failover to global WSS relay
      const peer = new Peer(PEER_CONFIG);
      this.peer = peer;

      this._p2pFallbackTimer = setTimeout(() => {
        startRelayFallback();
      }, 4200);

      peer.on("open", () => {
        if (token !== this._sessionToken || p2pAborting || relayFallbackStarted) return;
        const hostPeerId = `${PEER_PREFIX}${code}`;
        const conn = peer.connect(hostPeerId, {
          reliable: true,
          serialization: "json",
        });
        conn.transport = "p2p";
        this.hostConn = conn;

        if (conn.peerConnection) {
          conn.peerConnection.addEventListener("iceconnectionstatechange", () => {
            if (token !== this._sessionToken || p2pAborting) return;
            const st = conn.peerConnection?.iceConnectionState;
            if (!settled && (st === "failed" || st === "disconnected" || st === "closed")) {
              startRelayFallback();
            }
          });
        }

        conn.on("open", () => {
          if (token !== this._sessionToken || p2pAborting || relayFallbackStarted) return;
          conn.send({ type: "join", name: this.localName });
          this._p2pJoinRetryTimer = setTimeout(() => {
            if (!settled && token === this._sessionToken && !p2pAborting && conn.open) {
              try {
                conn.send({ type: "join", name: this.localName });
              } catch (_) {}
            }
          }, 1200);
        });

        conn.on("data", (msg) => {
          if (token !== this._sessionToken || p2pAborting) return;
          handleClientInbound(msg, conn);
        });

        conn.on("close", () => {
          if (token !== this._sessionToken || p2pAborting) return;
          if (!settled) {
            startRelayFallback();
          } else {
            handleHostDrop();
          }
        });

        conn.on("error", () => {
          if (token !== this._sessionToken || p2pAborting) return;
          if (!settled) {
            startRelayFallback();
          } else {
            handleHostDrop();
          }
        });
      });

      peer.on("error", () => {
        if (token !== this._sessionToken || p2pAborting) return;
        if (!settled) {
          startRelayFallback();
        }
      });
    });
  }

  _startHeartbeat() {
    clearInterval(this._pingTimer);
    this._pingTimer = setInterval(() => {
      if (this.role !== "host") return;
      const now = performance.now();
      for (const [peerId, conn] of [...this.connections.entries()]) {
        if (conn.transport === "relay" && now - (conn.lastSeen ?? now) > 12000) {
          conn._dropHandler?.();
          continue;
        }
        if (conn.open) {
          this._pingSentAt.set(peerId, now);
          try {
            conn.send({ type: "ping", t: now });
          } catch (_) {}
        }
      }
      if (!this.inMatch) {
        this._broadcastLobbyState();
        this._emitLobby();
      }
    }, 2000);
  }

  _broadcastLobbyState() {
    if (this.role !== "host") return;
    this.sendToAll({
      type: "lobby_state",
      players: this.players.map((p) => ({ ...p })),
      settings: { ...this.settings },
      inMatch: this.inMatch,
    });
  }

  updateSettings(partial) {
    if (this.role !== "host") return;
    this.settings = { ...this.settings, ...partial };
    this._broadcastLobbyState();
    this._emitLobby();
  }

  broadcastMatchStart(payload) {
    if (this.role !== "host") return;
    this.inMatch = true;
    this.sendToAll({ type: "match_start", payload });
  }

  broadcastReturnLobby() {
    if (this.role !== "host") return;
    this.inMatch = false;
    this.sendToAll({
      type: "return_lobby",
      players: this.players.map((p) => ({ ...p })),
      settings: { ...this.settings },
    });
    this._emitLobby();
  }

  sendToPeer(peerId, msg) {
    const conn = this.connections.get(peerId);
    if (conn?.open) {
      try {
        conn.send(msg);
      } catch (_) {}
    }
  }

  sendToAll(msg) {
    if (this.role !== "host") return;
    let hasRelayTarget = false;
    for (const conn of this.connections.values()) {
      if (!conn.open) continue;
      if (conn.transport === "relay") {
        hasRelayTarget = true;
      } else {
        try {
          conn.send(msg);
        } catch (_) {}
      }
    }
    if (hasRelayTarget && this.relay && this.roomCode) {
      if (msg?.type === "h_state" && !this._canSendRelayStateNow()) return;
      this.relay.publishJson(this._relayTopics(this.roomCode).broadcastAll, {
        exclude: null,
        msg,
      });
    }
  }

  sendToAllExcept(excludePeerId, msg) {
    if (this.role !== "host") return;
    let hasRelayTarget = false;
    for (const [peerId, conn] of this.connections.entries()) {
      if (peerId === excludePeerId || !conn.open) continue;
      if (conn.transport === "relay") {
        hasRelayTarget = true;
      } else {
        try {
          conn.send(msg);
        } catch (_) {}
      }
    }
    if (hasRelayTarget && this.relay && this.roomCode) {
      this.relay.publishJson(this._relayTopics(this.roomCode).broadcastAll, {
        exclude: excludePeerId || null,
        msg,
      });
    }
  }

  sendToHost(msg) {
    if (this.role !== "client" || !this.hostConn?.open) return;
    if (this.hostConn.transport === "relay" && msg?.type === "c_state" && !this._canSendRelayStateNow()) {
      return;
    }
    try {
      this.hostConn.send(msg);
    } catch (_) {}
  }

  disconnect() {
    this._intentionalClose = true;
    this._sessionToken += 1;
    this._clearTimers();
    this._pingSentAt.clear();

    if (this.relay && this.roomCode) {
      try {
        const topics = this._relayTopics(this.roomCode);
        if (this.role === "host") {
          this.relay.publishJson(topics.broadcastAll, {
            exclude: null,
            msg: { type: "host_closed" },
          });
        } else if (this.role === "client" && this.clientRelayId) {
          this.relay.publishJson(topics.hostIn, {
            from: this.clientRelayId,
            msg: { type: "client_leave" },
          });
        }
      } catch (_) {}
    }

    for (const conn of this.connections.values()) {
      try {
        if (conn.transport === "p2p") conn.close();
      } catch (_) {}
    }
    this.connections.clear();

    if (this.hostConn) {
      try {
        if (this.hostConn.transport === "p2p") this.hostConn.close();
      } catch (_) {}
      this.hostConn = null;
    }

    if (this.peer) {
      try {
        this.peer.destroy();
      } catch (_) {}
      this.peer = null;
    }

    if (this.relay) {
      try {
        this.relay.close();
      } catch (_) {}
      this.relay = null;
    }

    this.role = "none";
    this.roomCode = "";
    this.clientRelayId = "";
    this.localId = "";
    this.players = [];
    this.inMatch = false;
    this.nextPlayerNum = 1;
  }
}
