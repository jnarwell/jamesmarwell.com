// Devices connect straight to each other (WebRTC). PeerJS's public server only introduces them.
import { makeCode } from './protocol.js';

const PREFIX = 'jamesmarwell-hookline-';
const parse = data => { try { return JSON.parse(data); } catch { return null; } };
const link = (conn, on) => {
  conn.on('data', d => { const m = typeof d === 'string' && d.length < 60000 ? parse(d) : null; if (m) on.message(conn.peer, m); });
  conn.on('close', () => on.leave(conn.peer));
  conn.on('error', () => on.leave(conn.peer));
};

export function hostRoom(wanted, on) {
  let conns = new Map(), peer = null, closed = false;
  const open = (code, tries) => {
    peer = new window.Peer(PREFIX + code);
    peer.on('open', () => on.ready(code));
    peer.on('connection', conn => {
      conn.on('open', () => { conns = new Map(conns).set(conn.peer, conn); });
      link(conn, { ...on, leave: id => { conns = new Map([...conns].filter(([k]) => k !== id)); on.leave(id); } });
    });
    peer.on('disconnected', () => { if (!closed && !peer.destroyed) setTimeout(() => !peer.destroyed && peer.disconnected && peer.reconnect(), 1500); });
    peer.on('error', e => {
      if (e.type === 'unavailable-id' && tries > 0) { peer.destroy(); open(makeCode(), tries - 1); } else if (!peer.open) on.fail(e.type);
    });
  };
  open(wanted ?? makeCode(), 4);
  return {
    send: (id, m) => { const c = conns.get(id); if (c?.open) c.send(JSON.stringify(m)); },
    // A slow connection skips updates instead of falling further behind.
    sendAll: m => { const text = JSON.stringify(m); for (const c of conns.values()) if (c.open && (c.dataChannel?.bufferedAmount ?? 0) < 20000) c.send(text); },
    close: () => { closed = true; peer.destroy(); },
  };
}

export function joinRoom(code, on) {
  const peer = new window.Peer();
  let conn = null, done = false;
  const fail = why => { if (done) return; done = true; clearTimeout(wait); peer.destroy(); on.fail(why); };
  const wait = setTimeout(() => fail('timeout'), 8000);
  peer.on('open', () => {
    conn = peer.connect(PREFIX + code, { reliable: true, serialization: 'raw' });
    conn.on('open', () => { clearTimeout(wait); on.ready(); });
    link(conn, { message: on.message, leave: () => fail('closed') });
  });
  peer.on('error', e => fail(e.type));
  return { send: m => { if (conn?.open) conn.send(JSON.stringify(m)); }, drop: () => fail('closed'), close: () => { done = true; clearTimeout(wait); peer.destroy(); } };
}
