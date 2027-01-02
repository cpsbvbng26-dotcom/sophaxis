#!/usr/bin/env node
/* Fixture answers for the saves to the Internet Archive (2027-01-02): tools/watch.js asks for every save; a refused save
 * counts only if the archive then holds the bytes served now; an earlier version, no capture or an unreadable index is
 * "not held". No request leaves the machine. Exit 0 when every case holds.
 * Run by verification/check.js. */
'use strict';
const Wsp = require('../tools/watch.js');
(async () => {
  const U = 'https://sophaxis.vercel.app/abs/2026.0002.html';
  const answer = (status, body) => ({ ok: status >= 200 && status < 300, status, text: async () => body, arrayBuffer: async () => new TextEncoder().encode(body).buffer });
  const fake = (o) => { const asked = []; const get = async (url) => { asked.push(url);
    if (url === U) return answer(200, o.live);
    if (url.startsWith('https://web.archive.org/cdx/')) { if (o.cdx === 'fail') return answer(503, ''); return answer(200, JSON.stringify(o.cdx)); }
    if (url.includes('id_/')) return answer(200, o.archived);
    if (url.startsWith('https://web.archive.org/save/')) { const s = o.saves.shift(); if (s === 'capture') { o.cdx = [['timestamp'], ['20270104043700']]; o.archived = o.live; return answer(429, ''); } return answer(s, ''); }
    throw new Error('unexpected ' + url); }; return { get, asked }; };
  const heldCases = async () => {
    const same = await Wsp.heldCopy(U, fake({ live: 'A', cdx: [['timestamp'], ['20261207160555']], archived: 'A' }).get);
    const other = await Wsp.heldCopy(U, fake({ live: 'B', cdx: [['timestamp'], ['20261207160555']], archived: 'A' }).get);
    const none = await Wsp.heldCopy(U, fake({ live: 'A', cdx: [], archived: 'A' }).get);
    let threw = false; try { await Wsp.heldCopy(U, fake({ live: 'A', cdx: 'fail', archived: 'A' }).get); } catch (e) { threw = true; }
    return same === '20261207160555' && other === null && none === null && threw;
  };
  const saveCases = async () => {
    const w0 = async () => {};
    const a = fake({ live: 'A', cdx: [['timestamp'], ['20261207160555']], archived: 'A', saves: [429, 429, 429] });
    const heldFailed = await Wsp.saveToArchive([U], [], { get: a.get, wait: w0 });
    const b = fake({ live: 'B', cdx: [['timestamp'], ['20261207160555']], archived: 'A', saves: ['capture', 429, 429] });
    const capturedFailed = await Wsp.saveToArchive([U], [], { get: b.get, wait: w0 });
    const c = fake({ live: 'B', cdx: [['timestamp'], ['20261207160555']], archived: 'A', saves: [429, 429, 429] });
    const refusedFailed = await Wsp.saveToArchive([U], [], { get: c.get, wait: w0 });
    return heldFailed.length === 0 && a.asked.filter((x) => x.includes('/save/')).length === 3
      && capturedFailed.length === 0 && refusedFailed.length === 1 && c.asked.filter((x) => x.includes('/save/')).length === 3;
  };
  const okAll = await heldCases() && await saveCases();
  process.exit(okAll ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
