// Players connect through a small relay (relay/server.js), so it works on any network that can open the page.
import { RELAY } from './config.js';
import { makeCode } from './protocol.js';

const parse = text => { try { return JSON.parse(text); } catch { return null; } };
const roomKey = () => {
  const key = sessionStorage.getItem('room.key') ?? crypto.randomUUID();
  sessionStorage.setItem('room.key', key);
  return key;
};

export function hostRoom(wanted, on) {
  let ws = null, closed = false, code = wanted ?? makeCode(), opened = false, tries = 0;
  const open = () => {
    ws = new WebSocket(`${RELAY}/${code}?key=${roomKey()}`);
    ws.onmessage = ({ data }) => {
      if (data === 'ready') { opened = true; tries = 0; on.ready(code); return; }
      if (data[0] === '-') { on.leave(data.slice(1)); return; }
      const cut = data.indexOf('\n'), m = parse(data.slice(cut + 1));
      if (data[0] === '>' && m) on.message(data.slice(1, cut), m);
    };
    ws.onclose = e => {
      if (closed || e.code === 4010) return;
      if (e.code === 4009) code = makeCode();
      if (tries++ < (opened ? 20 : 3)) setTimeout(open, e.code === 4009 ? 0 : 1500); else on.fail(e.reason);
    };
  };
  open();
  const send = text => { if (ws.readyState === 1 && ws.bufferedAmount < 60000) ws.send(text); };
  return {
    send: (id, m) => send(`${id}\n${JSON.stringify(m)}`),
    sendAll: m => send(`*\n${JSON.stringify(m)}`),
    close: () => { closed = true; ws.close(); },
  };
}

export function joinRoom(code, on) {
  const ws = new WebSocket(`${RELAY}/${code}`);
  let done = false;
  const fail = why => { if (done) return; done = true; clearTimeout(wait); ws.close(); on.fail(why); };
  const wait = setTimeout(() => fail('timeout'), 8000);
  ws.onmessage = ({ data }) => {
    if (data === 'ready') { clearTimeout(wait); on.ready(); return; }
    const m = parse(data);
    if (m) on.message('host', m);
  };
  ws.onclose = e => fail(e.reason || 'closed');
  return { send: m => { if (ws.readyState === 1) ws.send(JSON.stringify(m)); }, drop: () => fail('closed'), close: () => { done = true; clearTimeout(wait); ws.close(); } };
}
