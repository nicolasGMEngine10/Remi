// Local test stand-in for claude.use("db"/"user"/"desktop"), backed by localStorage.
(() => {
  const KEY = 'mockdb';
  const load = () => JSON.parse(localStorage.getItem(KEY) || '{}');
  const save = s => localStorage.setItem(KEY, JSON.stringify(s));
  const listeners = new Set();
  const notify = () => setTimeout(() => listeners.forEach(f => f()), 5);
  const meta = { fromCache: false, hasPendingWrites: false };
  const snapDoc = (path) => { const s = load(); const d = s[path]; return { id: path.split('/').pop(), exists: !!d, data: () => d && Object.freeze(JSON.parse(JSON.stringify(d))), metadata: meta }; };
  const snapCol = (path) => { const s = load(); const n = path.split('/').length + 1; const docs = Object.keys(s).filter(k => k.startsWith(path + '/') && k.split('/').length === n).sort().map(snapDoc); return { docs, size: docs.length, empty: !docs.length, metadata: meta, docChanges: () => [] }; };
  const doc = path => ({ id: path.split('/').pop(), path,
    get: async () => snapDoc(path),
    set: async d => { const fp = localStorage.getItem("mockFailPath"); if (fp && path.includes(fp)) { const e = new Error("Missing or insufficient permissions (mock)"); e.code = "permission-denied"; throw e; } const s = load(); s[path] = JSON.parse(JSON.stringify(d)); save(s); notify(); },
    update: async d => { const s = load(); s[path] = { ...s[path], ...d }; save(s); notify(); },
    delete: async () => { const s = load(); delete s[path]; save(s); notify(); },
    onSnapshot: (next) => { const f = () => next(snapDoc(path)); listeners.add(f); setTimeout(f, 30); return () => listeners.delete(f); },
    collection: p => col(path + '/' + p) });
  const filt = (s, fs) => ({ ...s, docs: s.docs.filter(d => fs.every(([f, op, v]) => { const x = d.data()?.[f]; return op === ">=" ? x >= v : op === "<=" ? x <= v : op === "==" ? x === v : op === ">" ? x > v : x < v; })) });
  const query = (path, fs) => ({ where: (f, op, v) => query(path, [...fs, [f, op, v]]), orderBy: () => query(path, fs), limit: () => query(path, fs), get: async () => filt(snapCol(path), fs), onSnapshot: (next) => { const f = () => next(filt(snapCol(path), fs)); listeners.add(f); setTimeout(f, 30); return () => listeners.delete(f); } });
  const col = path => ({ path, where: (f, op, v) => query(path, [[f, op, v]]), doc: id => doc(path + '/' + (id || Math.random().toString(36).slice(2))),
    get: async () => snapCol(path),
    onSnapshot: (next) => { const f = () => next(snapCol(path)); listeners.add(f); setTimeout(f, 30); return () => listeners.delete(f); } });
  const db = { doc, collection: col };
  const user = { id: async () => 'test-user' };
  const desktop = { install: { state: async () => 'unavailable' } };
  window.claude = { use: async n => (await new Promise(r => setTimeout(r, 20)), ({ db, user, desktop, sample: window.mockSample, dictation: window.mockDict, tts: window.mockTts })[n] ?? null) };
})();
// MOCK sample: a keyword parser standing in for Claude, so the chat UI can be tested locally. Replies start with [mock].
(() => {
  const tm = s => { const m = /(?:around|at|about)\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm|tonight)?/i.exec(s); if (!m) return null; let h = +m[1]; const mi = m[2] || '00'; if ((m[3] || '').match(/pm|tonight/i) && h < 12) h += 12; if (!m[3] && (h < 7 || (/dinner/i.test(s) && h < 12))) h += 12; return String(h).padStart(2, '0') + ':' + mi; };
  async function json(turns) {
    await new Promise(r => setTimeout(r, 150));
    const rules = turns[0].content, last = turns[turns.length - 1].content;
    window.mockLastPrompt = rules; // lets a test read exactly what would be sent to Claude
    const missing = [...rules.split('\nSTILL MISSING (')[1].split('APP NOTE')[0].split('Reply with')[0].matchAll(/^- (\S+?): /gm)].map(m => m[1]).filter(k => k !== 'nothing');
    const full = /This is a full check-in|backfilling/.test(rules);
    const meds = [...rules.split('\nMEDICATIONS (')[1].split('NOW:')[0].matchAll(/^- ([^:]+): ([^,]+),/gm)].map(m => ({ id: m[1], name: m[2] }));
    const out = { reply: '', entries: [], updates: [], deletes: [], skips: [], ask: 'none', urgent: null, crisis: false, close: false };
    const q = k => k === "none" ? "" : k === "new:bristol" || /:bristol$/.test(k) ? " Which Bristol type was it?" : /blood$/.test(k) ? " Was there any blood?" : /urgency$/.test(k) ? " How urgent was it?" : k === "bm" ? " Any bowel movements so far today?" : k === "pain" ? " How bad was your worst belly pain today, 0 to 10?" : k === "wellbeing" ? " How are you feeling overall today?" : k === "meals" ? " What have you eaten today?" : k.startsWith("dose:") ? " Did you take your medication?" : "";
    if (last.startsWith('[The user just opened')) { out.ask = missing[0] || 'none'; out.reply = `[mock] Evening! Let's fill in the rest.${q(out.ask)}`; return out; }
    const text = last.replace(/^NEWEST MESSAGE \(sent [^)]*\): /, ''); const lo = text.toLowerCase();
    const t = tm(text);
    if (/breakfast|eggs/.test(lo)) out.entries.push({ kind: 'meal', day: 0, time: t || '08:00', meal: 'breakfast', items: ['2 scrambled eggs', '1 slice toast', '1 coffee'], caffeine: 1 });
    if (/lunch/.test(lo)) out.entries.push({ kind: 'meal', day: 0, time: t || '12:30', meal: 'lunch', items: ['turkey sandwich', 'apple'] });
    if (/dinner/.test(lo)) out.entries.push({ kind: 'meal', day: /last night|yesterday/.test(lo) ? -1 : 0, time: t || '19:00', meal: 'dinner', items: ['salmon', 'rice', 'broccoli'] });
    const ty = /type (\d)/.exec(lo);
    if (/bathroom|went|trip|poop/.test(lo)) { const e = { kind: "bm", day: 0, time: t || (/just went/.test(lo) ? last.match(/sent (\d\d:\d\d)/)?.[1] : null), bristol: ty ? +ty[1] : null }; if (/no blood/.test(lo)) e.blood = 'none'; else if (/streak/.test(lo)) e.blood = 'streaks'; if (/rush/.test(lo)) e.urgency = 2; else if (/some urgency/.test(lo)) e.urgency = 1; out.entries.push(e); }
    const pn = /(\d+) out of 10/.exec(lo); if (pn && /pain/.test(lo)) out.entries.push({ kind: 'pain', day: 0, time: null, score: +pn[1], location: /lower left/.test(lo) ? 'lower left' : '', timing: /on and off/.test(lo) ? 'on and off' : '' });
    const med = meds.find(m => lo.includes(m.name.toLowerCase())); if (med && /missed|forgot/.test(lo)) out.entries.push({ kind: 'dose', day: 0, time: null, medId: med.id, med: med.name, status: 'missed' });
    if (/blood|clot|dizzy/.test(lo) && /test message/.test(lo)) out.reply = '[mock] This can be serious. Please call your doctor now, or 911 if you feel faint.';
    if (/ending my life/.test(lo)) { out.crisis = true; out.reply = "[mock] I'm really glad you told you me. You don't have to go through this alone."; }
    if (/that's everything|wrap up/.test(lo) && !missing.length) out.close = true;
    const left = missing.filter(k => !(k === 'meals' && out.entries.some(e => e.kind === 'meal')) && !(k === 'pain' && out.entries.some(e => e.kind === 'pain')) && !(k.startsWith('dose:') && out.entries.some(e => e.kind === 'dose')));
    if (full && !out.reply) out.ask = left[0] || 'none';
    const nb = out.entries.find(e => e.kind === "bm" && (e.bristol == null || e.blood == null || e.urgency == null)); if (full && nb && !out.reply) out.ask = nb.bristol == null ? "new:bristol" : nb.blood == null ? "new:blood" : "new:urgency";
    if (!out.reply) out.reply = `[mock] ${out.entries.length === 0 ? "Okay." : out.entries.length === 1 ? "Got it, logged that." : "Got it, logged " + out.entries.length + " things."}${q(out.ask)}`;
    return out;
  }
  window.mockSample = Object.assign(async t => ({ text: '[mock]', truncated: false }), { json });
  const dl = {}; window.mockDict = { onPartial: f => dl.p = f, onFinal: f => dl.f = f, onState: f => dl.s = f, start: async () => { dl.s?.({ state: 'listening' }); setTimeout(() => { dl.p?.({ text: 'mock dictated' }); dl.f?.({ text: 'mock dictated words' }); dl.s?.({ state: 'idle' }); }, 300); }, stop: async () => dl.s?.({ state: 'idle' }) };
  window.mockTts = { speak: async () => {}, stop: () => {}, onState: () => {} };
})();
