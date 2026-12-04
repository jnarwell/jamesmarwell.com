// Passes messages between the players in a Hookline room. It keeps nothing and never reads the game data.
//   host:   wss://relay/CODE?key=SECRET    friend: wss://relay/CODE
//   to host:   ">id\n<text>" message from a friend, "-id" friend left
//   from host: "id\n<text>" to one friend, "*\n<text>" to all
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import { WebSocketServer } from 'ws';

const PORT = Number(process.env.PORT ?? 8932);
const ORIGINS = (process.env.ORIGINS ?? 'https://jamesmarwell.com,http://127.0.0.1:8931,http://localhost:8931').split(',');
const MAX_ROOMS = 200, MAX_FRIENDS = 7, MAX_PER_SECOND = 120, BEHIND = 30000, HOST_AWAY_MS = 30000;

const rooms = new Map(); // code -> { key, host, friends: Map(id -> socket), timer }

const http = createServer((req, res) => { res.writeHead(req.url === '/health' ? 200 : 404).end(req.url === '/health' ? 'ok' : ''); });
const wss = new WebSocketServer({ noServer: true, maxPayload: 64 * 1024 });
http.on('upgrade', (req, socket, head) => {
  if (!ORIGINS.includes(req.headers.origin)) { socket.end('HTTP/1.1 403 Forbidden\r\n\r\n'); return; }
  wss.handleUpgrade(req, socket, head, ws => join(ws, new URL(req.url, 'http://relay')));
});

const send = (ws, text) => { if (ws?.readyState === 1) ws.send(text); };

function closeRoom(code, why) {
  const room = rooms.get(code);
  rooms.delete(code);
  for (const ws of room?.friends.values() ?? []) ws.close(4004, why);
}

function join(ws, url) {
  const code = url.pathname.slice(1), key = url.searchParams.get('key');
  ws.alive = true; ws.on('pong', () => { ws.alive = true; }); ws.on('error', () => ws.terminate());
  if (!/^[A-Z2-9]{5}$/.test(code)) { ws.close(4000, 'bad code'); return; }
  let count = 0, since = Date.now();
  const tooFast = () => { const now = Date.now(); if (now - since > 1000) { count = 0; since = now; } return ++count > MAX_PER_SECOND; };
  if (key) hostRoom(ws, code, key, tooFast); else joinRoom(ws, code, tooFast);
}

function hostRoom(ws, code, key, tooFast) {
  const old = rooms.get(code);
  if (old && old.key !== key) { ws.close(4009, 'taken'); return; }
  if (!old && rooms.size >= MAX_ROOMS) { ws.close(4013, 'busy'); return; }
  clearTimeout(old?.timer);
  old?.host?.close(4010, 'replaced');
  const room = { key, host: ws, friends: old?.friends ?? new Map(), timer: null };
  rooms.set(code, room);
  send(ws, 'ready');
  ws.on('message', data => {
    if (tooFast()) { ws.close(4029, 'too fast'); return; }
    const text = data.toString(), cut = text.indexOf('\n'), to = text.slice(0, cut), body = text.slice(cut + 1);
    if (to !== '*') { send(room.friends.get(to), body); return; }
    // A slow connection skips updates instead of falling further behind.
    for (const friend of room.friends.values()) if (friend.bufferedAmount < BEHIND) send(friend, body);
  });
  ws.on('close', () => {
    if (rooms.get(code) !== room) return;
    room.host = null;
    room.timer = setTimeout(() => closeRoom(code, 'host left'), HOST_AWAY_MS);
  });
}

function joinRoom(ws, code, tooFast) {
  const room = () => rooms.get(code);
  if (!room()) { ws.close(4004, 'no room'); return; }
  if (room().friends.size >= MAX_FRIENDS) { ws.close(4008, 'full'); return; }
  const id = randomUUID().slice(0, 8);
  room().friends.set(id, ws);
  send(ws, 'ready');
  ws.on('message', data => { if (tooFast()) ws.close(4029, 'too fast'); else send(room()?.host, `>${id}\n${data}`); });
  ws.on('close', () => { room()?.friends.delete(id); send(room()?.host, `-${id}`); });
}

setInterval(() => {
  for (const ws of wss.clients) { if (!ws.alive) ws.terminate(); else { ws.alive = false; ws.ping(); } }
}, 15000);

// Under systemd the socket is opened for us, so the relay itself needs no network access.
http.listen(process.env.LISTEN_FDS ? { fd: 3 } : { port: PORT, host: '127.0.0.1' }, () => console.log('relay ready'));
