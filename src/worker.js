// Ripetitore per i giochi: la TV e i telefoni si collegano qui con un WebSocket
// e una "stanza" (Durable Object) inoltra i messaggi tra i telefoni e la TV.
// Tutto il resto del sito sono file statici in public/.

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/ws') {
      const room = (url.searchParams.get('room') || '').toLowerCase();
      if (!/^[a-z]+-[a-z]{4}$/.test(room)) return new Response('Stanza non valida', { status: 400 });
      return env.ROOMS.get(env.ROOMS.idFromName(room)).fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};

export class Room {
  constructor(state) {
    this.state = state;
    // i "ping" dei client ricevono "pong" senza svegliare la stanza
    this.state.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  async fetch(request) {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('Serve un WebSocket', { status: 426 });
    const url = new URL(request.url);
    const role = url.searchParams.get('role');
    const [client, server] = Object.values(new WebSocketPair());

    if (role === 'host') {
      const key = (url.searchParams.get('key') || '').slice(0, 40);
      const hosts = this.state.getWebSockets('host');
      // un'altra TV con chiave diversa sta già usando questo codice: rifiuta
      if (hosts.some(h => this.state.getTags(h)[1] !== key)) {
        this.state.acceptWebSocket(server, ['reject']);
        server.close(4009, 'codice occupato');
        return new Response(null, { status: 101, webSocket: client });
      }
      for (const h of hosts) { try { h.close(4000, 'sostituita'); } catch {} }
      this.state.acceptWebSocket(server, ['host', key]);
      // la TV (ri)collegata scopre i telefoni già presenti, e loro si ripresentano
      for (const p of this.state.getWebSockets('player')) {
        const sid = this.state.getTags(p)[1];
        server.send(JSON.stringify({ from: sid, open: true }));
        try { p.send(JSON.stringify({ __hostback: true })); } catch {}
      }
      return new Response(null, { status: 101, webSocket: client });
    }

    const sid = (url.searchParams.get('sid') || crypto.randomUUID()).slice(0, 64);
    this.state.acceptWebSocket(server, ['player', sid]);
    if (!this.state.getWebSockets('host').length) {
      server.send(JSON.stringify({ __nohost: true }));
      server.close(4004, 'nessuna TV');
    } else {
      this.toHost({ from: sid, open: true });
      server.send(JSON.stringify({ __ready: true }));
    }
    return new Response(null, { status: 101, webSocket: client });
  }

  toHost(m) {
    for (const h of this.state.getWebSockets('host')) { try { h.send(JSON.stringify(m)); } catch {} }
  }

  async webSocketMessage(ws, msg) {
    if (typeof msg !== 'string' || msg.length > 20000) return;
    const tags = this.state.getTags(ws);
    let m; try { m = JSON.parse(msg); } catch { return; }
    if (tags[0] === 'host') {
      if (typeof m.to !== 'string') return;
      for (const p of this.state.getWebSockets(m.to)) {
        try { if (m.kick) p.close(1000, 'chiusa'); else p.send(JSON.stringify(m.data)); } catch {}
      }
    } else if (tags[0] === 'player') {
      this.toHost({ from: tags[1], data: m });
    }
  }

  async webSocketClose(ws) {
    const tags = this.state.getTags(ws);
    if (tags[0] === 'player') this.toHost({ from: tags[1], closed: true });
    else if (tags[0] === 'host' && !this.state.getWebSockets('host').some(h => h !== ws)) {
      for (const p of this.state.getWebSockets('player')) { try { p.send(JSON.stringify({ __hostgone: true })); } catch {} }
    }
  }

  async webSocketError(ws) { return this.webSocketClose(ws); }
}
