// Collegamento di riserva tra telefoni e TV attraverso il ripetitore su Cloudflare (/ws).
// Offre "connessioni" con la stessa forma di quelle di PeerJS: on('open'|'data'|'close'|'error'), send(), close(), open.
(function () {
  const ok = /^https?:$/.test(location.protocol) && 'WebSocket' in window;
  const wsUrl = q => `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws?${new URLSearchParams(q)}`;
  const rnd = () => Math.random().toString(36).slice(2, 10);

  function emitter(o) {
    const h = {};
    o.on = (e, f) => { (h[e] = h[e] || []).push(f); return o; };
    o.emit = (e, ...a) => { for (const f of h[e] || []) { try { f(...a); } catch (err) { console.error(err); } } };
    return o;
  }

  // TV: riceve una connessione per ogni telefono che entra
  function host(room, onConnection, onState) {
    let key = '';
    try { key = sessionStorage.getItem('relay-key') || ''; if (!key) { key = rnd(); sessionStorage.setItem('relay-key', key); } } catch { key = rnd(); }
    let ws = null, ping = null, stopped = false, wait = 1000;
    const conns = {};
    function open() {
      if (stopped) return;
      ws = new WebSocket(wsUrl({ room, role: 'host', key }));
      ws.onopen = () => { wait = 1000; onState && onState('open'); clearInterval(ping); ping = setInterval(() => { try { ws.send('ping'); } catch {} }, 25000); };
      ws.onmessage = e => {
        if (e.data === 'pong') return;
        let m; try { m = JSON.parse(e.data); } catch { return; }
        if (m.open) {
          const sid = m.from, sock = ws;
          const c = emitter({ open: true, sid, via: 'relay' });
          c.send = d => { if (sock.readyState === 1) sock.send(JSON.stringify({ to: sid, data: d })); };
          c.close = () => { if (sock.readyState === 1) sock.send(JSON.stringify({ to: sid, kick: true })); };
          if (conns[sid]) { conns[sid].open = false; conns[sid].emit('close'); }
          conns[sid] = c;
          onConnection(c);
          setTimeout(() => c.emit('open'), 0);
        } else if (m.closed) {
          const c = conns[m.from]; if (c) { c.open = false; delete conns[m.from]; c.emit('close'); }
        } else if (m.from && 'data' in m) {
          const c = conns[m.from]; if (c) c.emit('data', m.data);
        }
      };
      ws.onclose = e => {
        clearInterval(ping);
        for (const sid in conns) { const c = conns[sid]; c.open = false; delete conns[sid]; c.emit('close'); }
        if (e.code === 4009) { stopped = true; onState && onState('taken'); return; }
        onState && onState('closed');
        setTimeout(open, wait); wait = Math.min(wait * 2, 15000);
      };
    }
    if (ok) open(); else onState && onState('unavailable');
    return { stop() { stopped = true; try { ws && ws.close(); } catch {} } };
  }

  // telefono: una connessione verso la TV della stanza
  function connect(room, sid) {
    const c = emitter({ open: false, via: 'relay' });
    let ws, ping = null, ready = false, closedByMe = false, nohost = false;
    try { ws = new WebSocket(wsUrl({ room, role: 'player', sid })); }
    catch { setTimeout(() => c.emit('error', { type: 'relay-unavailable' }), 0); c.send = () => {}; c.close = () => {}; return c; }
    ws.onopen = () => { ping = setInterval(() => { try { ws.send('ping'); } catch {} }, 25000); };
    ws.onmessage = e => {
      if (e.data === 'pong') return;
      let m; try { m = JSON.parse(e.data); } catch { return; }
      if (m.__ready || m.__hostback) { ready = true; c.open = true; c.emit('open'); }
      else if (m.__nohost) { nohost = true; c.emit('error', { type: 'peer-unavailable' }); }
      else if (m.__hostgone) { if (c.open) { c.open = false; c.emit('close'); } }
      else c.emit('data', m);
    };
    ws.onerror = () => {};
    ws.onclose = () => { clearInterval(ping); if (c.open) { c.open = false; c.emit('close'); } else if (!ready && !closedByMe && !nohost) c.emit('error', { type: 'relay-unavailable' }); };
    c.send = d => { if (ws.readyState === 1) ws.send(JSON.stringify(d)); else throw new Error('non collegato'); };
    c.close = () => { closedByMe = true; c.open = false; try { ws.close(); } catch {} };
    return c;
  }

  // browser interni alle app (WhatsApp, Instagram, Facebook…) spesso bloccano le connessioni
  const inApp = /FBAN|FBAV|Instagram|Line\/|WhatsApp|Snapchat|TikTok|; wv\)/i.test(navigator.userAgent);

  window.Relay = { ok, host, connect, inApp };
})();
