import { Peer } from "peerjs";

const PEER_PREFIX = "thaye-thaye-room-";
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MAX_PLAYERS = 5;

const PEER_CONFIG = {
  pingInterval: 5000,
  config: {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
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
 * PeerJS WebRTC star-topology multiplayer manager (Host-authoritative, 2-5 players).
 */
export class MultiplayerManager {
  constructor(callbacks = {}) {
    this.callbacks = callbacks;
    this.role = "none"; // none | host | client
    this.roomCode = "";
    this.peer = null;
    this.localId = "";
    this.localName = "OPERATIVE";
    this.connections = new Map(); // peerId -> DataConnection (host only)
    this.hostConn = null; // DataConnection to host (client only)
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
    this._joinRetryTimer = null;
    this._pingSentAt = new Map();
    this._intentionalClose = false;
    this._recoveryBound = false;
    this._onVisibilityOrOnline = () => {
      if (typeof document !== "undefined" && document.visibilityState && document.visibilityState !== "visible") {
        return;
      }
      if (!this._intentionalClose && this.role === "host" && this.peer && !this.peer.destroyed && this.peer.disconnected) {
        try {
          this.peer.reconnect();
        } catch (_) {}
      }
    };
  }

  _bindRecoveryListeners() {
    if (this._recoveryBound) return;
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", this._onVisibilityOrOnline);
    }
    if (typeof window !== "undefined") {
      window.addEventListener("online", this._onVisibilityOrOnline);
    }
    this._recoveryBound = true;
  }

  _unbindRecoveryListeners() {
    if (!this._recoveryBound) return;
    if (typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", this._onVisibilityOrOnline);
    }
    if (typeof window !== "undefined") {
      window.removeEventListener("online", this._onVisibilityOrOnline);
    }
    this._recoveryBound = false;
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
        attempts += 1;
        const code = generateRoomCode(5);
        const peerId = `${PEER_PREFIX}${code}`;
        this._emitStatus("Creating room...", false);

        const peer = new Peer(peerId, PEER_CONFIG);
        this.peer = peer;

        let settled = false;
        const startupTimeout = setTimeout(() => {
          if (!settled) {
            settled = true;
            this.disconnect();
            const msg = "Timed out contacting PeerJS signaling server.";
            this._emitError(msg);
            reject(new Error(msg));
          }
        }, 12000);

        peer.on("open", () => {
          if (settled) return;
          settled = true;
          clearTimeout(startupTimeout);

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

          this._bindRecoveryListeners();
          this._startHeartbeat();
          this._emitStatus(`Room ${code} ready. Waiting for players...`, false);
          this._emitLobby();
          resolve(code);
        });

        peer.on("connection", (conn) => {
          this._handleIncomingClient(conn);
        });

        peer.on("error", (err) => {
          if (!settled && err?.type === "unavailable-id" && attempts < 3) {
            clearTimeout(startupTimeout);
            try {
              peer.destroy();
            } catch (_) {}
            tryCreate();
            return;
          }
          if (!settled) {
            settled = true;
            clearTimeout(startupTimeout);
            this.disconnect();
            const msg = `Failed to create room: ${err?.message || err?.type || "Unknown error"}`;
            this._emitError(msg);
            reject(new Error(msg));
          } else {
            this._emitStatus(`Network warning: ${err?.type || err?.message || "Connection error"}`, true);
          }
        });

        peer.on("disconnected", () => {
          if (!this._intentionalClose && this.role === "host") {
            try {
              peer.reconnect();
            } catch (_) {}
          }
        });
      };

      tryCreate();
    });
  }

  _handleIncomingClient(conn) {
    conn.on("open", () => {
      // Wait for explicit join message
    });

    conn.on("data", (msg) => {
      if (!msg || typeof msg !== "object") return;

      if (msg.type === "join") {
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
              conn.close();
            } catch (_) {}
          }, 120);
          return;
        }
        if (this.players.length >= MAX_PLAYERS) {
          conn.send({ type: "join_error", message: "Room is full (5/5 players)." });
          setTimeout(() => {
            try {
              conn.close();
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
        // Deduplicate identical callsigns subtly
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

      this.callbacks.onMessage?.(conn.peer, msg);
    });

    let dropped = false;
    const handleClientDrop = () => {
      if (dropped) return;
      dropped = true;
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

    conn.on("close", handleClientDrop);
    conn.on("error", handleClientDrop);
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
    this.localName = sanitizeCallsign(playerName, "PLAYER");

    return new Promise((resolve, reject) => {
      this._emitStatus(`Connecting to room ${code}...`, false);
      const peer = new Peer(PEER_CONFIG);
      this.peer = peer;

      let settled = false;
      const failJoin = (msg) => {
        if (settled) return;
        settled = true;
        clearTimeout(this._pendingJoinTimer);
        clearTimeout(this._joinRetryTimer);
        this._pendingJoinTimer = null;
        this._joinRetryTimer = null;
        this.disconnect();
        this._emitError(msg);
        reject(new Error(msg));
      };

      const unavailableMsg = fromInvite
        ? "This invite link is no longer active."
        : `Room ${code} is not active or could not be found.`;

      this._pendingJoinTimer = setTimeout(() => {
        failJoin(fromInvite ? "This invite link is no longer active." : "Connection timed out. Check the room code or network.");
      }, 15000);

      peer.on("open", () => {
        const hostPeerId = `${PEER_PREFIX}${code}`;
        const conn = peer.connect(hostPeerId, {
          reliable: true,
          serialization: "json",
        });
        this.hostConn = conn;

        conn.on("open", () => {
          conn.send({ type: "join", name: this.localName });
          clearTimeout(this._joinRetryTimer);
          this._joinRetryTimer = setTimeout(() => {
            if (!settled && conn.open) {
              try {
                conn.send({ type: "join", name: this.localName });
              } catch (_) {}
            }
          }, 1500);
        });

        conn.on("data", (msg) => {
          if (!msg || typeof msg !== "object") return;

          if (msg.type === "join_error") {
            failJoin(msg.message || "Unable to join room.");
            return;
          }

          if (msg.type === "welcome") {
            if (!settled) {
              settled = true;
              clearTimeout(this._pendingJoinTimer);
              clearTimeout(this._joinRetryTimer);
              this._pendingJoinTimer = null;
              this._joinRetryTimer = null;
            }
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

          if (msg.type === "lobby_state") {
            this.players = Array.isArray(msg.players) ? msg.players : this.players;
            if (msg.settings) this.settings = msg.settings;
            this.inMatch = !!msg.inMatch;
            this._emitLobby();
            return;
          }

          if (msg.type === "ping") {
            conn.send({ type: "pong", t: msg.t });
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

          this.callbacks.onMessage?.(conn.peer, msg);
        });

        const handleHostDrop = () => {
          if (!settled) {
            failJoin(unavailableMsg);
            return;
          }
          if (this._intentionalClose) return;
          const wasInMatch = this.inMatch;
          this.disconnect();
          this.callbacks.onHostDisconnect?.(wasInMatch);
        };

        conn.on("close", handleHostDrop);
        conn.on("error", handleHostDrop);
      });

      peer.on("error", (err) => {
        if (!settled) {
          const msg =
            err?.type === "peer-unavailable"
              ? unavailableMsg
              : `Connection error: ${err?.message || err?.type || "Failed"}`;
          failJoin(msg);
        }
      });
    });
  }

  _startHeartbeat() {
    clearInterval(this._pingTimer);
    this._pingTimer = setInterval(() => {
      if (this.role !== "host") return;
      if (!this._intentionalClose && this.peer && !this.peer.destroyed && this.peer.disconnected) {
        try {
          this.peer.reconnect();
        } catch (_) {}
      }
      const now = performance.now();
      for (const [peerId, conn] of this.connections.entries()) {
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
    for (const conn of this.connections.values()) {
      if (conn.open) {
        try {
          conn.send(msg);
        } catch (_) {}
      }
    }
  }

  sendToAllExcept(excludePeerId, msg) {
    if (this.role !== "host") return;
    for (const [peerId, conn] of this.connections.entries()) {
      if (peerId === excludePeerId || !conn.open) continue;
      try {
        conn.send(msg);
      } catch (_) {}
    }
  }

  sendToHost(msg) {
    if (this.role !== "client" || !this.hostConn?.open) return;
    try {
      this.hostConn.send(msg);
    } catch (_) {}
  }

  disconnect() {
    this._intentionalClose = true;
    this._unbindRecoveryListeners();
    clearInterval(this._pingTimer);
    clearTimeout(this._pendingJoinTimer);
    clearTimeout(this._joinRetryTimer);
    this._pingTimer = null;
    this._pendingJoinTimer = null;
    this._joinRetryTimer = null;
    this._pingSentAt.clear();

    for (const conn of this.connections.values()) {
      try {
        conn.close();
      } catch (_) {}
    }
    this.connections.clear();

    if (this.hostConn) {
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

    this.role = "none";
    this.roomCode = "";
    this.localId = "";
    this.players = [];
    this.inMatch = false;
    this.nextPlayerNum = 1;
  }
}
