// Remi — Phase 1 desktop app, steps D1 (shell, profile, medications, settings) and D2 (check-in chat)
{
const VERSION = 'D2';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ymd(new Date());
const parseYmd = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const fmtDate = s => s ? parseYmd(s).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
const fmtTime = t => { if (!t) return ''; const [h, m] = t.split(':').map(Number); const d = new Date(); d.setHours(h, m, 0, 0); return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); };
const uid8 = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const clone = o => JSON.parse(JSON.stringify(o));
const TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } })();

/* ---------- reference data ---------- */
const STATES = 'AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming'.split('|').map(s => [s.slice(0, 2), s.slice(3)]);
const DIAG = [['cd', "Crohn's disease"], ['uc', 'Ulcerative colitis'], ['ibd_u', 'IBD-unclassified'], ['unsure', 'Not sure']];
const OSTOMY = [['none', 'None'], ['ileostomy', 'Ileostomy'], ['colostomy', 'Colostomy'], ['jpouch', 'J-pouch']];
const SEX = [['', 'Prefer not to say'], ['female', 'Female'], ['male', 'Male'], ['intersex', 'Intersex']];
const CLASSES = [['5asa', 'Aminosalicylate (5-ASA)'], ['steroid', 'Corticosteroid'], ['immunomod', 'Immunomodulator'], ['biologic', 'Biologic'], ['jak', 'JAK inhibitor'], ['s1p', 'S1P modulator'], ['antibiotic', 'Antibiotic'], ['antidiarrheal', 'Antidiarrheal'], ['pain', 'Pain reliever (incl. NSAIDs)'], ['supplement', 'Supplement'], ['other', 'Other']];
const ROUTES = [['oral', 'Oral'], ['injection', 'Injection'], ['infusion', 'Infusion'], ['rectal', 'Rectal']];
const UNITS = ['mg', 'g', 'mcg', 'IU', 'mL', 'mg/kg', 'units', 'tablet(s)', 'capsule(s)', 'scoop(s)', 'other'];
const SCHED = [['daily', 'Once a day'], ['multi', 'Several times a day'], ['every', 'Every N days or weeks'], ['prn', 'As needed'], ['taper', 'Taper']];
const FORMS = ['', 'Capsule', 'Tablet', 'Powder', 'Liquid', 'Gummy', 'Chewable', 'Other'];
const label = (list, v) => (list.find(x => x[0] === v) || [, ''])[1];
const opts = (list, v) => list.map(([k, t]) => `<option value="${esc(k)}"${k === v ? ' selected' : ''}>${esc(t)}</option>`).join('');

/* ---------- avatar (placeholder art) ---------- */
const AVATAR = `<svg viewBox="0 0 120 120" role="img" aria-label="Remi"><ellipse cx="60" cy="110" rx="34" ry="6" fill="#12343b" opacity=".14"/><path d="M38 30c-2-10 6-18 15-16 4 1 6 4 6 7" fill="none" stroke="#e2566f" stroke-width="7" stroke-linecap="round"/><path d="M62 18c25 0 44 18 44 42 0 27-21 46-47 46-24 0-43-15-43-37 0-13 7-21 16-25 7-3 9-7 10-13 1-8 9-13 20-13z" fill="#ff8fa3"/><path d="M28 74c4 16 18 26 34 26 20 0 36-13 40-32-6 15-21 25-38 25-15 0-28-7-36-19z" fill="#e2566f" opacity=".45"/><path d="M58 24c-7 0-12 3-13 8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><circle cx="48" cy="58" r="6" fill="#12343b"/><circle cx="76" cy="58" r="6" fill="#12343b"/><circle cx="50" cy="56" r="2" fill="#fff"/><circle cx="78" cy="56" r="2" fill="#fff"/><ellipse cx="38" cy="70" rx="7" ry="4.5" fill="#ff5c7a" opacity=".55"/><ellipse cx="86" cy="70" rx="7" ry="4.5" fill="#ff5c7a" opacity=".55"/><path d="M52 70q10 10 20 0" fill="none" stroke="#12343b" stroke-width="4" stroke-linecap="round"/></svg>`;
const ava = size => `<span class="ava ${size}">${AVATAR}</span>`;

/* ---------- state ---------- */
const defaults = () => ({
  v: 1, onboarded: false, step: 0, consentAt: null, teen: false, createdAt: Date.now(), updatedAt: Date.now(),
  profile: { first: '', last: '', nickname: '', dob: '', sex: '', country: 'US', state: '', city: '', zip: '', phone: '', email: '', address: '', timezone: TZ },
  health: { diagnosis: '', year: '', ostomy: 'none', baselineBM: '', baselinePouch: '', location: '', allergies: [], intolerances: [], triggers: [], diet: '', surgeries: [], family: [], strictures: false, index: 'auto' },
  careTeam: [],
  character: { name: 'Remi' },
  settings: { dayEnd: '04:00', chattiness: 'normal', humor: true, emoji: true, optionalQs: 'normal', reminder: true, reminderTime: '20:00', nudges: 'normal', streakNotif: true, weeklyNotif: true, quietStart: '22:00', quietEnd: '07:00', spoken: false, voice: 'rounded', tier: 'quick', vault: true, mealRetention: 'forever', units: 'us' },
});
const merge = (base, over) => { for (const k in over) { const b = base[k], o = over[k]; base[k] = (b && o && typeof b === 'object' && typeof o === 'object' && !Array.isArray(b) && !Array.isArray(o)) ? merge(b, o) : o; } return base; };
const S = { p: defaults(), meds: [], ready: false, store: 'loading', view: 'dashboard', err: '', blocked: false, desktop: null };
let db = null, uid = null, profRef = null, medsCol = null;

const name = () => S.p.profile.nickname || S.p.profile.first || 'there';
const remi = () => S.p.character.name || 'Remi';
const age = dob => { if (!dob) return null; const b = parseYmd(dob), n = new Date(); let a = n.getFullYear() - b.getFullYear(); if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--; return a; };
const hasOstomy = () => ['ileostomy', 'colostomy'].includes(S.p.health.ostomy);
const activeMeds = () => S.meds.filter(m => !m.endDate).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
const pastMeds = () => S.meds.filter(m => m.endDate).sort((a, b) => (b.endDate || '').localeCompare(a.endDate || ''));

/* ---------- storage ---------- */
let saveTimer = null, saving = false, again = false, dirty = false;
function setSave(t) { const el = $('#save-state'); if (el) el.textContent = t; }
function saveP(delay = 600) { S.p.updatedAt = Date.now(); dirty = true; clearTimeout(saveTimer); saveTimer = setTimeout(flush, delay); setSave('Saving…'); }
async function flush() {
  clearTimeout(saveTimer);
  if (!profRef) { dirty = false; setSave(S.store === 'memory' ? 'Not saved (no database here)' : ''); return; }
  if (saving) { again = true; return; }
  saving = true;
  try { await profRef.set(clone(S.p)); setSave('All changes saved'); }
  catch (e) { setSave('Couldn’t save'); toast(saveError(e)); }
  saving = false;
  if (again) { again = false; return flush(); }
  dirty = false;
}
const saveError = e => e?.code === 'quota_exceeded' ? 'Remi’s storage is full. Export and clear old data.' : e?.code === 'revoked' || e?.code === 'not_granted' ? 'Saving is off in this view.' : 'Couldn’t save just now. Your last change may be lost.';
async function saveMed(m) {
  m.updatedAt = Date.now();
  const i = S.meds.findIndex(x => x.id === m.id); if (i >= 0) S.meds[i] = m; else S.meds.push(m);
  if (medsCol) { try { await medsCol.doc(m.id).set(clone(m)); } catch (e) { toast(saveError(e)); } }
}
async function deleteMed(id) {
  S.meds = S.meds.filter(m => m.id !== id);
  if (medsCol) { try { await medsCol.doc(id).delete(); } catch (e) { toast(saveError(e)); } }
}
async function wipeAll() {
  clearTimeout(saveTimer); dirty = false;
  const ids = S.meds.map(m => m.id);
  S.meds = []; S.p = defaults(); S.blocked = false;
  if (medsCol) {
    try { const snap = await medsCol.get(); for (const d of snap.docs) if (!ids.includes(d.id)) ids.push(d.id); } catch {}
    for (const id of ids) { try { await medsCol.doc(id).delete(); } catch {} }
  }
  await clearCtx(C.main); await clearCtx(C.test); ST.last = null; C.main.past = null;
  if (C.test.root) { try { await C.test.root.delete(); } catch {} }
  if (usageRef) { try { await usageRef.delete(); } catch {} } S.usage = { days: {} };
  if (profRef) { try { await profRef.delete(); } catch (e) { toast(saveError(e)); } }
}

function connect() {
  const timer = setTimeout(() => { if (!S.ready) banner('Remi can’t reach your saved data yet. Check that you’re online and signed in to Claude.'); }, 10000);
  (async () => {
    try { db = await claude.use('db'); const user = await claude.use('user'); uid = db && user ? await user.id() : null; } catch { db = null; }
    if (!db || !uid) {
      clearTimeout(timer); S.store = 'memory'; S.ready = true;
      banner('Saving is unavailable in this view, so nothing you enter will be kept. Open Remi in Claude while signed in.');
      return route();
    }
    profRef = db.doc(`data/users/${uid}/profile`);
    medsCol = profRef.collection('meds');
    bindCtx(C.main, profRef); bindCtx(C.test, profRef.collection('sandbox').doc('test')); C.test.test = true;
    usageRef = profRef.collection('meta').doc('usage');
    usageRef.onSnapshot(s => { if (s.exists && !usageBusy) S.usage = { days: {}, ...clone(s.data()) }; }, () => {});
    C.test.root.onSnapshot(s => { const r = s.exists ? s.data().lastRun : null; if (r && r.done && !ST.running && (!ST.last || (r.at || 0) >= (ST.last.at || 0))) { ST.last = clone(r); chatChanged(); } }, () => {});
    subCtx(C.main); subCtx(C.test);
    let gotP = false, gotM = false;
    const settle = () => { if (gotP && gotM && !S.ready) { clearTimeout(timer); banner(''); S.ready = true; S.store = 'ok'; route(); } else if (S.ready) softRender(); };
    profRef.onSnapshot(snap => {
      if (snap.metadata.hasPendingWrites || dirty || saving) return;
      if (!snap.exists && snap.metadata.fromCache) return;
      S.p = merge(defaults(), snap.exists ? clone(snap.data()) : {});
      if (!snap.metadata.fromCache) gotP = true; settle();
    }, e => { clearTimeout(timer); banner('Remi lost its connection to your saved data. Reopen the app to reconnect.'); console.warn(e); });
    medsCol.onSnapshot(snap => {
      if (snap.metadata.hasPendingWrites) return;
      if (snap.empty && snap.metadata.fromCache) return;
      S.meds = snap.docs.map(d => ({ ...clone(d.data()), id: d.id }));
      if (!snap.metadata.fromCache) gotM = true; settle();
    }, e => console.warn(e));
  })();
}

/* ---------- small UI helpers ---------- */
let toastT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600); }
function banner(t) { const el = $('#banner'); el.textContent = t; el.hidden = !t; }
function modal(html) { $('#sheet').innerHTML = html; $('#modal').hidden = false; setTimeout(() => $('#sheet input, #sheet select, #sheet button')?.focus(), 30); }
function closeModal() { $('#modal').hidden = true; $('#sheet').innerHTML = ''; }
const editing = () => { const a = document.activeElement; return a && /INPUT|SELECT|TEXTAREA/.test(a.tagName) && $('#main').contains(a); };
let pendingRender = false;
function softRender() { if (!$('#modal').hidden || editing()) { pendingRender = true; return; } render(); }
document.addEventListener('focusout', () => setTimeout(() => { if (pendingRender && !editing() && $('#modal').hidden) { pendingRender = false; render(); } }, 50));
const getPath = (o, path) => path.split('.').reduce((a, k) => a?.[k], o);
const setPath = (o, path, v) => { const ks = path.split('.'); const last = ks.pop(); ks.reduce((a, k) => (a[k] ??= {}), o)[last] = v; };
const toList = s => String(s).split(',').map(x => x.trim()).filter(Boolean);

/* field builders (data-k binds to S.p) */
function field(k, lab, { type = 'text', hint = '', req = false, list = null, attrs = '' } = {}) {
  const v = getPath(S.p, k);
  if (list) return `<label>${esc(lab)}${req ? ' *' : ''}<select data-k="${k}" id="f-${k}" ${attrs}>${opts(list, v ?? '')}</select>${hint ? `<span class="hint">${esc(hint)}</span>` : ''}</label>`;
  if (type === 'list') return `<label>${esc(lab)}<input data-k="${k}" data-type="list" id="f-${k}" value="${esc((v || []).join(', '))}" ${attrs}><span class="hint">${esc(hint || 'Separate with commas')}</span></label>`;
  if (type === 'textarea') return `<label>${esc(lab)}<textarea data-k="${k}" id="f-${k}" ${attrs}>${esc(v)}</textarea>${hint ? `<span class="hint">${esc(hint)}</span>` : ''}</label>`;
  return `<label>${esc(lab)}${req ? ' *' : ''}<input type="${type}" data-k="${k}" id="f-${k}" value="${esc(v)}" ${attrs}>${hint ? `<span class="hint">${esc(hint)}</span>` : ''}</label>`;
}
const toggle = (k, lab, hint = '') => `<label class="check"><input type="checkbox" data-k="${k}" id="f-${k}"${getPath(S.p, k) ? ' checked' : ''}><span>${esc(lab)}${hint ? `<span class="hint">${esc(hint)}</span>` : ''}</span></label>`;
const seg = (k, lab, list) => `<div><b style="display:block;margin-bottom:6px">${esc(lab)}</b><div class="seg" role="radiogroup" aria-label="${esc(lab)}">${list.map(([v, t]) => `<label><input type="radio" name="${k}" data-k="${k}" value="${esc(v)}"${getPath(S.p, k) === v ? ' checked' : ''}>${esc(t)}</label>`).join('')}</div></div>`;

/* ---------- medications ---------- */
function schedText(m) {
  const s = m.schedule || {};
  if (s.type === 'daily') return `Once a day${s.times?.[0] ? ' at ' + fmtTime(s.times[0]) : ''}`;
  if (s.type === 'multi') return `${s.perDay || 2} times a day${s.times?.length ? ' (' + s.times.filter(Boolean).map(fmtTime).join(', ') + ')' : ''}`;
  if (s.type === 'every') return `Every ${s.every || '?'} ${s.everyUnit || 'weeks'}`;
  if (s.type === 'prn') return 'As needed';
  if (s.type === 'taper') return `Taper${s.notes ? ': ' + s.notes : ''}`;
  return 'No schedule set';
}
const doseText = m => [m.dose, m.unit].filter(Boolean).join(' ') || 'Dose not set';
function medRow(m, { actions = true } = {}) {
  const sup = m.cls === 'supplement';
  const bits = [doseText(m), label(ROUTES, m.route), schedText(m)].filter(Boolean).join(' · ');
  const extra = [sup && m.form, sup && m.reason ? 'for ' + m.reason : '', m.lastDose ? 'last dose ' + fmtDate(m.lastDose) : ''].filter(Boolean).join(' · ');
  const dates = m.endDate ? `${fmtDate(m.startDate)} to ${fmtDate(m.endDate)}${m.stopReason ? ' · ' + m.stopReason : ''}` : `Since ${fmtDate(m.startDate)}`;
  return `<li><div class="what"><b>${esc(m.name)}</b><span class="soft">${esc(bits)}</span>${extra ? `<br><span class="soft">${esc(extra)}</span>` : ''}<br><small>${esc(dates)} · ${esc(label(CLASSES, m.cls))}</small></div>${actions ? (m.endDate
    ? `<div class="row"><button class="link" data-act="med-del" data-id="${esc(m.id)}">Delete</button></div>`
    : `<div class="row"><button class="link" data-act="med-edit" data-id="${esc(m.id)}">Edit</button><button class="link" data-act="med-change" data-id="${esc(m.id)}">Change dose</button><button class="link" data-act="med-stop" data-id="${esc(m.id)}">Stop</button></div>`) : ''}</li>`;
}
function medsBlock({ compact = false } = {}) {
  const act = activeMeds(); const meds = act.filter(m => m.cls !== 'supplement'), sups = act.filter(m => m.cls === 'supplement');
  const group = (t, arr, empty) => `<h3 style="margin-top:14px">${t}</h3>${arr.length ? `<ul class="list">${arr.map(m => medRow(m, { actions: !compact })).join('')}</ul>` : `<p class="soft">${empty}</p>`}`;
  return group('Medications', meds, 'No medications yet.') + group('Supplements', sups, 'No supplements yet.');
}
function medForm(m, mode) {
  const s = m.schedule || { type: 'daily', times: ['08:00'], perDay: 2, every: 8, everyUnit: 'weeks', notes: '' };
  const title = mode === 'change' ? `Change dose: ${m.name}` : mode === 'edit' ? `Edit ${m.name}` : 'Add a medication or supplement';
  const times = s.type === 'multi' ? Array.from({ length: Number(s.perDay) || 2 }, (_, i) => s.times?.[i] || '') : [s.times?.[0] || ''];
  return `<form id="med-form" data-mode="${mode}" data-id="${esc(m.id || '')}">
  <h2>${esc(title)}</h2>
  ${mode === 'change' ? '<p class="soft">The current entry is ended today and a new one starts, so your dose history stays intact.</p>' : ''}
  <div class="grid2">
    <label>Name *<input id="m-name" value="${esc(m.name)}" required placeholder="For example, mesalamine"></label>
    <label>Type *<select id="m-cls">${opts(CLASSES, m.cls || '5asa')}</select></label>
    <label>Dose<input id="m-dose" inputmode="decimal" value="${esc(m.dose)}" placeholder="2.4"></label>
    <label>Unit<select id="m-unit">${opts(UNITS.map(u => [u, u]), m.unit || 'mg')}</select></label>
    <label>How it’s taken<select id="m-route">${opts(ROUTES, m.route || 'oral')}</select></label>
    <label>Schedule *<select id="m-sched">${opts(SCHED, s.type)}</select></label>
  </div>
  <div class="grid2" id="m-sched-more" style="margin-top:14px">${schedFields(s, times)}</div>
  <div class="grid2" style="margin-top:14px">
    <label>Start date *<input type="date" id="m-start" value="${esc(mode === 'change' ? today() : (m.startDate || today()))}" max="${today()}" required></label>
    <label>Last dose date<input type="date" id="m-last" value="${esc(m.lastDose || '')}" max="${today()}"><span class="hint">For infusions and injections</span></label>
  </div>
  <div class="grid2" id="m-sup" style="margin-top:14px"${(m.cls || '') === 'supplement' ? '' : ' hidden'}>
    <label>Form<select id="m-form">${opts(FORMS.map(f => [f, f || 'Choose…']), m.form || '')}</select></label>
    <label>Why you take it<input id="m-reason" value="${esc(m.reason)}" placeholder="For example, low iron"></label>
  </div>
  <p class="err" id="m-err"></p>
  <div class="onb-nav"><button type="button" class="ghost" data-act="close">Cancel</button><button class="pink">${mode === 'change' ? 'Save new dose' : 'Save'}</button></div>
  </form>`;
}
function schedFields(s, times) {
  if (s.type === 'daily') return `<label>Time of day<input type="time" class="m-time" value="${esc(times[0])}"></label>`;
  if (s.type === 'multi') return `<label>Times a day<select id="m-perday">${opts([2, 3, 4, 5, 6].map(n => [String(n), String(n)]), String(s.perDay || 2))}</select></label>` + times.map((t, i) => `<label>Dose ${i + 1} time<input type="time" class="m-time" value="${esc(t)}"></label>`).join('');
  if (s.type === 'every') return `<label>Every<input id="m-every" type="number" min="1" max="52" value="${esc(s.every || 8)}"></label><label>Unit<select id="m-everyunit">${opts([['days', 'days'], ['weeks', 'weeks']], s.everyUnit || 'weeks')}</select></label>`;
  if (s.type === 'taper') return `<label style="grid-column:1/-1">Taper plan<input id="m-notes" value="${esc(s.notes)}" placeholder="For example, 40 mg, down 5 mg each week"></label>`;
  return '<p class="soft">Logged whenever you take it.</p>';
}
function readSched() {
  const type = $('#m-sched').value; const s = { type };
  if (type === 'daily' || type === 'multi') s.times = $$('.m-time').map(i => i.value);
  if (type === 'multi') s.perDay = Number($('#m-perday')?.value || 2);
  if (type === 'every') { s.every = Number($('#m-every').value) || 1; s.everyUnit = $('#m-everyunit').value; }
  if (type === 'taper') s.notes = $('#m-notes').value.trim();
  return s;
}
function openMed(mode, id) {
  const m = id ? clone(S.meds.find(x => x.id === id)) : { name: '', cls: '5asa' };
  modal(medForm(m, mode));
}
const onMedField = e => {
  if (e.target.id === 'm-sched' || e.target.id === 'm-perday') {
    const cur = $$('.m-time').map(i => i.value);
    const s = { type: $('#m-sched').value, times: cur, perDay: e.target.id === 'm-perday' ? Number(e.target.value) : 2, every: 8, everyUnit: 'weeks', notes: '' };
    const times = s.type === 'multi' ? Array.from({ length: s.perDay }, (_, i) => s.times?.[i] || '') : [s.times?.[0] || '08:00'];
    $('#m-sched-more').innerHTML = schedFields(s, times);
  }
  if (e.target.id === 'm-cls') $('#m-sup').hidden = e.target.value !== 'supplement';
};
document.addEventListener('change', onMedField);
document.addEventListener('input', e => { if (e.target.tagName === 'SELECT') onMedField(e); });
document.addEventListener('submit', async e => {
  if (e.target.id !== 'med-form') return;
  e.preventDefault();
  const f = e.target, mode = f.dataset.mode, old = S.meds.find(x => x.id === f.dataset.id);
  const nameV = $('#m-name').value.trim(), start = $('#m-start').value;
  const err = !nameV ? 'Add the name.' : !start ? 'Add the start date.' : start > today() ? 'The start date can’t be in the future.' : (mode === 'change' && old && start < old.startDate) ? 'The new dose must start after the current one.' : '';
  if (err) { $('#m-err').textContent = err; return; }
  const cls = $('#m-cls').value;
  const m = { ...(mode === 'edit' ? old : {}), id: mode === 'edit' ? old.id : uid8(), name: nameV, cls, dose: $('#m-dose').value.trim(), unit: $('#m-unit').value, route: $('#m-route').value, schedule: readSched(), startDate: start, lastDose: $('#m-last').value, form: cls === 'supplement' ? $('#m-form').value : '', reason: cls === 'supplement' ? $('#m-reason').value.trim() : '', endDate: '', stopReason: '', remind: (mode === 'edit' ? old.remind : false) || false, createdAt: mode === 'edit' ? old.createdAt : Date.now() };
  if (mode === 'change' && old) { m.previousId = old.id; m.remind = old.remind || false; await saveMed({ ...old, endDate: start, stopReason: 'Dose changed' }); }
  closeModal(); await saveMed(m); render(); toast(mode === 'change' ? 'New dose saved' : 'Saved');
});
function openStop(id) {
  const m = S.meds.find(x => x.id === id);
  modal(`<form id="stop-form" data-id="${esc(id)}"><h2>Stop ${esc(m.name)}</h2><p class="soft">It moves to your history, so past analyses still use it.</p><div class="grid2"><label>End date<input type="date" id="s-end" value="${today()}" min="${esc(m.startDate)}" max="${today()}"></label><label>Reason (optional)<input id="s-why" placeholder="For example, finished the course"></label></div><div class="onb-nav"><button type="button" class="ghost" data-act="close">Cancel</button><button class="pink">Stop it</button></div></form>`);
}
document.addEventListener('submit', async e => {
  if (e.target.id !== 'stop-form') return; e.preventDefault();
  const m = S.meds.find(x => x.id === e.target.dataset.id);
  closeModal(); await saveMed({ ...m, endDate: $('#s-end')?.value || today(), stopReason: ($('#s-why')?.value || '').trim() || 'Stopped' }); render();
});

/* ---------- onboarding ---------- */
const STEPS = ['welcome', 'basics', 'diagnosis', 'baseline', 'meds', 'reminder', 'health', 'meet'];
function onbView() {
  const i = Math.min(S.p.step || 0, STEPS.length - 1), st = STEPS[i];
  const bar = `<div class="steps" aria-label="Step ${i + 1} of ${STEPS.length}">${STEPS.map((_, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>`;
  const nav = (next = 'Continue', back = true, extra = '') => `<p class="err" id="onb-err">${esc(S.err)}</p><div class="onb-nav">${back ? '<button class="ghost" data-act="onb-back">Back</button>' : '<span></span>'}<div class="row">${extra}<button class="pink" data-act="onb-next">${next}</button></div></div>`;
  let body = '';
  if (S.blocked) return `<div class="onb-wrap">${bar}<div class="onb-card blocked">${ava('lg')}<h1>Sorry, Remi is for ages 13 and up</h1><p>Remi can’t be used by anyone under 13. If the date of birth was a typo, go back and fix it.</p><div class="onb-nav" style="justify-content:center"><button class="ghost" data-act="unblock">Back to fix it</button></div></div></div>`;
  if (st === 'welcome') body = `<div class="onb-hero">${ava('lg')}<div><h1>Meet ${esc(remi())}, your gut-health companion</h1><p>Log meals, bowel movements and symptoms by chatting, and see a daily score, trends and a weekly report.</p></div></div>
    <div class="disclose">${esc(remi())} is an AI companion, not a doctor. It can’t diagnose, and it never tells you to change your medication. Always talk to your care team about treatment.</div>
    <p class="soft">This desktop version uses your Claude account, so there’s no separate sign-up. Your answers are saved in this app under your Claude account, and only the person signed in can see them. Chats with ${esc(remi())} go to Claude with your nickname or first name and your age, never your last name, birthday, address or phone.</p>
    <label class="check"><input type="checkbox" id="consent"${S.p.consentAt ? ' checked' : ''}><span>I understand ${esc(remi())} is an AI, not a medical professional, and I accept the terms and medical disclaimer.</span></label>` + nav('Get started', false);
  if (st === 'basics') { const a = age(S.p.profile.dob); body = `<h1>The basics</h1><p class="soft">Only what your first check-in and score need. You can change any of it later in Settings.</p>
    <div class="grid2">${field('profile.first', 'First name', { req: true, attrs: 'autocomplete="given-name"' })}${field('profile.last', 'Last name', { req: true, attrs: 'autocomplete="family-name"' })}
    ${field('profile.nickname', 'Nickname (optional)', { hint: `${remi()} calls you this instead of your first name` })}${field('profile.dob', 'Date of birth', { type: 'date', req: true, attrs: `max="${today()}" min="1900-01-01"` })}
    ${field('profile.sex', 'Sex at birth (optional)', { list: SEX, hint: 'Used for nutrient reference values and cycle tracking' })}<label>Country<select id="f-country" disabled><option>United States</option></select><span class="hint">US only for now</span></label>
    ${field('profile.state', 'State', { req: true, list: [['', 'Choose…'], ...STATES] })}${field('profile.city', 'City', { req: true, attrs: 'autocomplete="address-level2"' })}
    ${field('profile.zip', 'ZIP code', { req: true, attrs: 'inputmode="numeric" maxlength="10" autocomplete="postal-code"' })}${field('profile.phone', 'Phone (optional)', { type: 'tel', attrs: 'autocomplete="tel"' })}</div>
    <p class="soft" style="margin-top:12px">Time zone: ${esc(S.p.profile.timezone || 'not detected')} (detected automatically)${a !== null && a >= 13 && a < 18 ? `<br><b>Teen mode will be on</b>: simpler wording and a teen-friendly score.` : ''}</p>` + nav(); }
  if (st === 'diagnosis') body = `<h1>Your diagnosis</h1><div class="choice" role="radiogroup" aria-label="Diagnosis">${DIAG.map(([v, t]) => `<label><input type="radio" name="dx" data-k="health.diagnosis" value="${v}"${S.p.health.diagnosis === v ? ' checked' : ''}>${esc(t)}</label>`).join('')}</div>
    <div class="grid2" style="margin-top:16px">${field('health.year', 'Year diagnosed (optional)', { type: 'number', attrs: `min="1930" max="${new Date().getFullYear()}" inputmode="numeric"` })}${field('health.ostomy', 'Ostomy or J-pouch', { list: OSTOMY })}</div>
    <p class="soft" style="margin-top:12px">With an ileostomy or colostomy, ${esc(remi())} asks about pouch output instead of bowel movements. With a J-pouch, everything is compared to your own normal.</p>` + nav();
  if (st === 'baseline') body = hasOstomy()
    ? `<h1>Your normal</h1><p>On a good day, how many times do you empty your pouch?</p><div class="grid2">${field('health.baselinePouch', 'Times a day', { type: 'number', req: true, attrs: 'min="0" max="30" inputmode="numeric"' })}</div>` + nav()
    : `<h1>Your normal</h1><p>On a good day, how many bowel movements do you have?</p><div class="grid2">${field('health.baselineBM', 'Bowel movements a day', { type: 'number', req: true, attrs: 'min="0" max="30" inputmode="numeric"', hint: S.p.health.ostomy === 'jpouch' ? 'With a J-pouch, a higher number is normal. Use your own good-day count.' : 'Your stool score is measured against this' })}</div>` + nav();
  if (st === 'meds') body = `<h1>Your medications</h1><p class="soft">Current IBD medications and supplements, with dose, schedule and start date. For infusions or injections, add the last dose date. You can skip this and add them later.</p>
    <div id="onb-meds">${medsBlock()}</div><button class="ghost" data-act="med-add" style="margin-top:12px">Add a medication or supplement</button>` + nav(activeMeds().length ? 'Continue' : 'Skip for now');
  if (st === 'reminder') body = `<h1>Your daily reminder</h1><p>When should ${esc(remi())} remind you to check in?</p><div class="grid2">${field('settings.reminderTime', 'Check-in time', { type: 'time' })}</div>
    <div id="notif-box" style="margin-top:16px">${notifBox()}</div>` + nav();
  if (st === 'health') body = `<h1>Apple Health, by file</h1><p>A Mac can’t read Apple Health directly. Later you can export your data on your iPhone and drop the file into ${esc(remi())}.</p>
    <ol><li>On your iPhone, open the Health app and tap your profile picture.</li><li>Tap <b>Export All Health Data</b> and send the file to your Mac.</li><li>In ${esc(remi())}, open Settings, then Apple Health, and drop the file in.</li></ol>
    <p><b>What ${esc(remi())} reads:</b> sleep, steps and exercise, resting heart rate and heart rate variability, respiratory rate, blood oxygen, wrist temperature, weight, water, mindful minutes and cycle tracking.</p>
    <p class="soft">Why: these “body signals” can shift before a flare and help explain your score. Raw samples stay on your Mac; only daily summaries are kept. The file import arrives in a later version of this app.</p>` + nav('Got it');
  if (st === 'meet') body = `<div class="onb-hero">${ava('xl')}<div><h1>Hi ${esc(name())}! I’m ${esc(remi())}.</h1><p>I’m an AI gut buddy, not a doctor. Each day I’ll ask about meals, bathroom trips and how you feel, one question at a time. Bathroom talk is totally normal here.</p><p class="soft">Your first check-in is waiting in the Check-in tab, or just tell me about your day in the chat on the right.</p></div></div>` + nav('Go to my dashboard');
  return `<div class="onb-wrap">${bar}<div class="onb-card">${body}</div></div>`;
}
function notifBox() {
  const d = S.desktop;
  if (d?.notification) return `<p class="soft">${esc(remi())} sends a desktop notification at that time while the app is open. Notification text never mentions symptoms.</p><button class="ghost" data-act="notif-allow">Allow notifications</button> <span id="notif-state" class="soft"></span>`;
  return `<p class="soft">Notifications work once ${esc(remi())} is installed as an app on your Mac, and only while it’s open. Your time is saved now.</p>`;
}
function onbValidate() {
  const st = STEPS[S.p.step || 0], p = S.p.profile, h = S.p.health;
  if (st === 'welcome' && !$('#consent')?.checked) return 'Please tick the box to continue.';
  if (st === 'basics') {
    if (!p.first.trim() || !p.last.trim()) return 'Add your first and last name.';
    if (!p.dob) return 'Add your date of birth.';
    const a = age(p.dob); if (a === null || a > 120 || p.dob > today()) return 'Check your date of birth.';
    if (a < 13) return 'BLOCK';
    if (!p.state || !p.city.trim()) return 'Add your state and city.';
    if (!/^\d{5}(-\d{4})?$/.test(p.zip.trim())) return 'Add a 5-digit ZIP code.';
  }
  if (st === 'diagnosis') { if (!h.diagnosis) return 'Choose your diagnosis, or “Not sure”.'; const y = Number(h.year); if (h.year && (y < 1930 || y > new Date().getFullYear())) return 'Check the year diagnosed.'; const by = p.dob ? parseYmd(p.dob).getFullYear() : 0; if (h.year && y < by) return 'The year diagnosed is before your birth year.'; }
  if (st === 'baseline') { const v = hasOstomy() ? h.baselinePouch : h.baselineBM; if (v === '' || v === null || isNaN(Number(v)) || Number(v) < 0 || Number(v) > 30) return 'Enter a number from 0 to 30.'; }
  return '';
}
async function onbNext() {
  S.err = onbValidate();
  if (S.err === 'BLOCK') { S.err = ''; S.blocked = true; S.p.profile.dob = ''; return render(); }
  if (S.err) return render();
  const st = STEPS[S.p.step || 0];
  if (st === 'welcome') S.p.consentAt = S.p.consentAt || Date.now();
  if (st === 'basics') { const a = age(S.p.profile.dob); S.p.teen = a >= 13 && a < 18; S.p.profile.timezone = S.p.profile.timezone || TZ; }
  if (st === 'meet') { S.p.onboarded = true; S.p.onboardedAt = Date.now(); saveP(0); await flush(); location.hash = 'dashboard'; return route(); }
  S.p.step = (S.p.step || 0) + 1; saveP(0); await flush(); render(); $('#main').scrollTop = 0;
}

/* ---------- views ---------- */
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; };
const phTag = step => `<span class="tag">Arrives in ${step}</span>`;
function dashboardView() {
  const h = S.p.health, st = S.p.settings;
  const subs = ['Symptoms', 'Stool', 'Feeling', 'Diet', 'Engagement'];
  const ost = hasOstomy();
  return `<div class="head"><div><h1>${greet()}, ${esc(name())}</h1><p class="soft">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}${S.p.teen ? ' · Teen mode' : ''}</p></div><a href="#check-in" class="btn pink">Start today’s check-in</a></div>
  <div class="panels">
    <section class="panel s4 ph"><h2>Today’s score</h2>${phTag('D3')}<div class="ring" aria-label="No score yet">–</div><p class="soft" style="text-align:center">Your 0–100 score appears when you close a day.</p></section>
    <section class="panel s8 ph"><h2>Sub-scores</h2>${phTag('D3')}<div class="subs" style="margin-top:12px">${subs.map(s => `<div class="sub"><small>${s}</small><b>–</b></div>`).join('')}</div>
      <h3 style="margin-top:18px">${ost ? 'Clinical index' : (h.diagnosis === 'cd' ? 'Harvey-Bradshaw Index (estimate)' : S.p.teen && h.diagnosis !== 'cd' ? 'PUCAI (estimate)' : 'Partial Mayo (estimate)')}</h3><p class="soft">${ost ? 'Hidden for ostomy, since these indices count bowel movements.' : 'Estimated from what you log; not a clinical score.'}</p></section>
    <section class="panel s8 ph"><h2>Last 14 days</h2>${phTag('D4')}<div class="bars" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="height:${18 + ((i * 37) % 60)}%"></i>`).join('')}</div><p class="soft">Your daily scores will chart here. Grey bars are a placeholder.</p></section>
    <section class="panel s4 ph"><h2>Alerts</h2>${phTag('D3')}<p class="soft" style="margin-top:10px">Safety alerts from your entries show up here, with what to do next.</p><p class="soft">Streak: starts with your first closed day.</p></section>
    <section class="panel s7"><h2 class="row" style="justify-content:space-between">Medications and supplements <a href="#preferences" data-jump="set-meds" style="font-size:15px">Manage</a></h2>${medsBlock({ compact: true })}</section>
    <section class="panel s5"><h2 class="row" style="justify-content:space-between">Your profile <a href="#preferences" data-jump="set-health" style="font-size:15px">Edit</a></h2><dl class="kv">
      <dt>Diagnosis</dt><dd>${esc(label(DIAG, h.diagnosis) || 'Not set')}${h.year ? ' (' + esc(h.year) + ')' : ''}</dd>
      <dt>Ostomy or J-pouch</dt><dd>${esc(label(OSTOMY, h.ostomy))}</dd>
      <dt>${ost ? 'Pouch emptied, good day' : 'Good-day BMs'}</dt><dd>${esc((ost ? h.baselinePouch : h.baselineBM) || 'Not set')}</dd>
      <dt>Daily reminder</dt><dd>${st.reminder ? esc(fmtTime(st.reminderTime)) : 'Off'}</dd>
      <dt>Day ends at</dt><dd>${esc(fmtTime(st.dayEnd))}</dd></dl></section>
  </div>`;
}
function phView(title, step, intro, items) {
  return `<div class="head"><div><h1>${title}</h1><p class="soft">${intro}</p></div>${phTag(step)}</div><div class="panels">${items.map(([t, d, w]) => `<section class="panel ${w || 's6'} big-ph"><h2>${t}</h2><p class="soft">${d}</p></section>`).join('')}</div>`;
}
const VIEWS = {
  dashboard: dashboardView,
  'check-in': checkinView,
  selftest: selftestView,
  trends: () => phView('Trends', 'D4', 'Charts over 7 days to all time.', [['Core charts', 'Score, stool, symptoms and feeling over time.'], ['Body signals', 'Sleep, heart and activity from your Apple Health file.'], ['Calendar', 'Every day at a glance; open any day to see and edit it.'], ['Day view', 'All entries for one date, with that day’s score.']]),
  report: () => phView('Report', 'D5', 'Patterns, summaries and your weekly report.', [['Weekly report', 'Runs on Sunday when the app is open, or on demand.', 's8'], ['Today’s supplements', 'Your daily supplement timeline with conflict checks.', 's4'], ['Insights', 'Food and lifestyle links with honest confidence ratings.'], ['Medication analyses', 'Adherence and how symptoms move around dose changes.']]),
  nutrition: () => phView('Nutrition', 'D6', 'What your meals add up to.', [['Daily nutrients', 'From your logged meals and meal photos.'], ['Micronutrient flags', 'Iron, B12, vitamin D and more.'], ['Grocery list', 'A weekly list built from foods you tolerate.', 's12']]),
  preferences: settingsView,
};
const SECTIONS = [['set-profile', 'Profile'], ['set-health', 'Health profile'], ['set-meds', 'Medications'], ['set-care', 'Care team'], ['set-char', 'Character'], ['set-checkin', 'Check-in'], ['set-notif', 'Notifications'], ['set-privacy', 'Privacy & security'], ['set-data', 'Data'], ['set-units', 'Units'], ['set-health-app', 'Apple Health'], ['set-about', 'About'], ['set-debug', 'Debug']];
function settingsView() {
  const p = S.p, h = p.health;
  const sec = (id, t, inner, right = '') => `<section class="panel set" id="${id}"><h2>${t}${right}</h2>${inner}</section>`;
  return `<div class="head"><div><h1>Settings</h1><p class="soft" id="save-state">${S.store === 'ok' ? 'Changes save automatically' : S.store === 'memory' ? 'Not saved (no database here)' : ''}</p></div></div>
  <nav class="sec-links" aria-label="Settings sections">${SECTIONS.map(([id, t]) => `<a href="#preferences" data-jump="${id}">${t}</a>`).join('')}</nav>
  ${sec('set-profile', 'Profile', `<div class="grid2">${field('profile.first', 'First name')}${field('profile.last', 'Last name')}${field('profile.nickname', 'Nickname', { hint: `${remi()} uses this instead of your first name` })}${field('profile.dob', 'Birthday', { type: 'date', attrs: `max="${today()}"` })}${field('profile.sex', 'Sex at birth', { list: SEX })}${field('profile.phone', 'Phone', { type: 'tel' })}${field('profile.email', 'Email (optional)', { type: 'email' })}${field('profile.state', 'State', { list: [['', 'Choose…'], ...STATES] })}${field('profile.city', 'City')}${field('profile.zip', 'ZIP code', { attrs: 'inputmode="numeric"' })}${field('profile.address', 'Street address (optional)', { hint: 'Only used to find nearby stores for the grocery list' })}${field('profile.timezone', 'Time zone', { hint: 'Detected automatically' })}</div>${p.teen ? '<p class="soft" style="margin-top:10px">Teen mode is on (age 13–17).</p>' : ''}`)}
  ${sec('set-health', 'Health profile', `<div class="grid2">${field('health.diagnosis', 'Diagnosis', { list: DIAG })}${field('health.year', 'Year diagnosed', { type: 'number' })}${field('health.ostomy', 'Ostomy or J-pouch', { list: OSTOMY })}${hasOstomy() ? field('health.baselinePouch', 'Pouch emptied on a good day', { type: 'number', attrs: 'min="0" max="30"' }) : field('health.baselineBM', 'Bowel movements on a good day', { type: 'number', attrs: 'min="0" max="30"' })}${h.diagnosis === 'ibd_u' ? field('health.index', 'Score index', { list: [['auto', 'Partial Mayo (default)'], ['hbi', 'Harvey-Bradshaw Index']] }) : ''}${field('health.location', 'Disease location or extent')}${field('health.allergies', 'Allergies', { type: 'list' })}${field('health.intolerances', 'Intolerances', { type: 'list' })}${field('health.triggers', 'Known trigger foods', { type: 'list' })}${field('health.diet', 'Diet prescribed by a clinician', { hint: 'For example, low-residue or low-FODMAP' })}${field('health.surgeries', 'Past surgeries', { type: 'list' })}${field('health.family', 'Family health history', { type: 'list' })}</div><div style="margin-top:12px">${toggle('health.strictures', 'I’ve had a stricture or bowel blockage', 'Remi then never suggests bulk-forming fiber')}</div>`)}
  ${sec('set-meds', 'Medications and supplements', `${medsBlock()}<div class="row" style="margin-top:12px"><button class="pink" data-act="med-add">Add a medication or supplement</button></div><h3 style="margin-top:18px">Dose history</h3>${pastMeds().length ? `<ul class="list">${pastMeds().map(m => medRow(m)).join('')}</ul>` : '<p class="soft">Stopped medications and earlier doses appear here.</p>'}`)}
  ${sec('set-care', 'Care team', `${p.careTeam.length ? `<ul class="list">${p.careTeam.map((c, i) => `<li><div class="what"><b>${esc(c.name)}</b><span class="soft">${esc([c.role, c.phone, c.email].filter(Boolean).join(' · '))}</span></div><button class="link" data-act="care-del" data-i="${i}">Remove</button></li>`).join('')}</ul>` : '<p class="soft">Add your GI and other contacts, for sharing reports later.</p>'}<button class="ghost" data-act="care-add">Add a contact</button>`)}
  ${sec('set-char', 'Character', `<div class="row">${ava('lg')}<div style="flex:1 1 240px"><p><b>${esc(remi())}</b> is your companion: warm, upbeat and honest that it’s an AI.</p><p class="soft">Renaming ${esc(remi())} and other characters are not part of the desktop app.</p>${toggle('settings.spoken', 'Read replies aloud', 'Remi reads each reply aloud. You can also tap the speaker on any message')}</div></div>`)}
  ${sec('set-checkin', 'Check-in', `<div class="grid2">${field('settings.dayEnd', 'Day ends at', { type: 'time', hint: 'Entries before this time count for the previous day (default 4:00 AM)' })}</div><div class="grid2" style="margin-top:14px">${seg('settings.chattiness', 'Chattiness', [['brief', 'Brief'], ['normal', 'Normal'], ['chatty', 'Chatty']])}${seg('settings.optionalQs', 'Optional questions', [['rare', 'Rarely'], ['normal', 'Sometimes'], ['often', 'Often']])}</div><div class="grid2" style="margin-top:14px">${toggle('settings.humor', 'Light humor')}${toggle('settings.emoji', 'Emoji')}</div><div style="margin-top:14px">${seg('settings.tier', 'Reply speed', [['quick', 'Quick (default)'], ['default', 'More careful, slower']])}<span class="hint">Quick answers in a couple of seconds; More careful thinks first and can take 10 to 60 seconds.</span></div>`)}
  ${sec('set-notif', 'Notifications', `<div class="grid2">${toggle('settings.reminder', 'Daily check-in reminder', 'Skipped if today is already logged')}${field('settings.reminderTime', 'Reminder time', { type: 'time' })}${toggle('settings.streakNotif', 'Streak milestones')}${toggle('settings.weeklyNotif', 'Weekly report ready')}</div><div style="margin-top:14px">${seg('settings.nudges', 'End-of-day nudges', [['off', 'Off'], ['gentle', 'Gentle (1)'], ['normal', 'Normal (2)'], ['persistent', 'Persistent (3)']])}</div><div class="grid2" style="margin-top:14px">${field('settings.quietStart', 'Quiet hours start', { type: 'time' })}${field('settings.quietEnd', 'Quiet hours end', { type: 'time' })}</div><p class="soft" style="margin-top:12px">Medication and supplement reminders are set per medication. Notifications only come while the app is open, and never mention symptoms.</p><div id="notif-box">${notifBox()}</div>`)}
  ${sec('set-privacy', 'Privacy & security', `<div class="grid2">${toggle('settings.vault', 'Keep stool photos in a hidden vault', 'Vault photos stay out of the main photo list')}${field('settings.mealRetention', 'Keep meal photos', { list: [['forever', 'Until I delete them'], ['90', '90 days'], ['30', '30 days'], ['none', 'Delete after analysis']] })}</div><p class="soft" style="margin-top:12px">App lock with Face ID or a passcode comes with the iPhone app. On your Mac, Remi opens only while you’re signed in to Claude.</p>`)}
  ${sec('set-data', 'Data', `<p>Export saves everything as JSON and CSV files, ready to move to the iPhone app later.</p><div class="row"><button class="ghost" disabled>Export my data (arrives in D7)</button><button class="danger" data-act="delete-account">Delete all my data</button></div>`)}
  ${sec('set-units', 'Units', seg('settings.units', 'Units', [['us', 'US (°F, lb, fl oz)'], ['metric', 'Metric (°C, kg, ml)']]))}
  ${sec('set-health-app', 'Apple Health', `<p>Remi on your Mac reads Apple Health from an export file, not a live connection.</p><p class="soft">Reads: sleep, steps, exercise, resting heart rate, heart rate variability, respiratory rate, blood oxygen, wrist temperature, weight, water, mindful minutes, cycle tracking. Writes: nothing (a Mac can’t write to Apple Health).</p><p><b>Last import:</b> never</p><button class="ghost" disabled>Import Health export (arrives in D7)</button>`)}
  ${sec('set-about', 'About', `<p><b>How ${esc(remi())} uses AI.</b> Claude, through your Claude account, writes the conversation and report wording. All scores, statistics and alerts are computed by code, not by the AI.</p><p><b>Medical disclaimer.</b> ${esc(remi())} is an AI companion, not a doctor or medical device. It doesn’t diagnose or give medication advice. In an emergency call 911.</p><p class="soft">Terms and privacy policy: drafted before public launch. Desktop app version ${VERSION}. Accepted on ${S.p.consentAt ? new Date(S.p.consentAt).toLocaleDateString() : 'not yet'}.</p>`)}
  ${sec('set-debug', 'Debug', debugInner())}`;
}
function debugInner() {
  return `<dl class="kv"><dt>Build</dt><dd>${VERSION}</dd><dt>Saving</dt><dd>${S.store === 'ok' ? 'Database connected' : S.store === 'memory' ? 'Not available, memory only' : 'Connecting…'}</dd><dt>Desktop app</dt><dd>${S.desktop?.notification ? 'Installed window' : 'Not in the installed app'}</dd><dt>Records</dt><dd>1 profile, ${S.meds.length} medication entries, ${C.main.entries.length} log entries, ${C.main.msgs.length} chat messages (last 30 days), ${Object.keys(C.main.days).length} days</dd><dt>Database errors</dt><dd>${S.dbErrs.length ? S.dbErrs.slice(0, 6).map(x => esc(`${new Date(x.at).toLocaleTimeString()} ${x.where}: ${x.code} ${x.msg}`)).join('<br>') : 'None this session'}</dd><dt>Chat</dt><dd>Claude calls today: ${usageToday()} · dictation ${S.dict ? 'available' : 'not available'} · read-aloud ${S.tts ? 'available' : 'not available'}</dd></dl>
  <div class="row" style="margin-top:12px"><a class="btn ghostbtn" href="#selftest">Scripted test check-in</a><button class="ghost" data-act="restart-onb">Restart onboarding</button><button class="danger" data-act="wipe">Wipe all test data</button></div>`;
}

/* ---------- render + routing ---------- */
function render() {
  document.body.classList.toggle('onb', S.ready && !S.p.onboarded);
  $$('[data-remi-name]').forEach(el => el.textContent = remi());
  if (!S.ready) return;
  const main = $('#main');
  main.innerHTML = !S.p.onboarded ? onbView() : (VIEWS[S.view] || dashboardView)();
  $$('#side [data-view]').forEach(a => a.toggleAttribute('aria-current', a.dataset.view === S.view));
  document.body.classList.toggle('ci-page', S.p.onboarded && (S.view === 'check-in' || S.view === 'selftest'));
  $$('#main .msgs').forEach(el => el.dataset.first = '');
  renderChats();
}
function route() {
  const h = location.hash.slice(1);
  S.view = VIEWS[h] ? h : 'dashboard';
  render(); $('#main').scrollTop = 0;
}
window.addEventListener('hashchange', route);

/* ---------- events ---------- */
document.addEventListener('input', e => {
  const k = e.target.dataset?.k; if (!k) return;
  const t = e.target;
  if (t.type === 'radio' && !t.checked) return;
  const v = t.type === 'checkbox' ? t.checked : t.dataset.type === 'list' ? toList(t.value) : t.value;
  setPath(S.p, k, v);
  if (S.p.onboarded) saveP(); else { S.p.updatedAt = Date.now(); dirty = true; }
  if (k === 'health.ostomy' || k === 'health.diagnosis') { if (S.p.onboarded && t.tagName === 'SELECT') pendingRender = true; }
  if (k === 'profile.dob' && S.p.onboarded) { const a = age(v); if (a !== null && a >= 13) S.p.teen = a < 18; }
});
document.addEventListener('change', e => { if (e.target.dataset?.k && S.p.onboarded && e.target.tagName === 'SELECT') { saveP(0); } });
document.addEventListener('click', async e => {
  const j = e.target.closest('[data-jump]');
  if (j) { e.preventDefault(); if (S.view !== 'preferences') { location.hash = 'preferences'; route(); } setTimeout(() => document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30); return; }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, id = b.dataset.id;
  if (act === 'onb-next') { e.preventDefault(); return onbNext(); }
  if (act === 'onb-back') { S.err = ''; S.p.step = Math.max(0, (S.p.step || 0) - 1); saveP(0); return render(); }
  if (act === 'unblock') { S.blocked = false; return render(); }
  if (act === 'med-add') return openMed('add');
  if (act === 'med-edit') return openMed('edit', id);
  if (act === 'med-change') return openMed('change', id);
  if (act === 'med-stop') return openStop(id);
  if (act === 'med-del') { const m = S.meds.find(x => x.id === id); return modal(`<h2>Delete ${esc(m?.name)}?</h2><p>This removes the entry from your history for good. Use it only for entries added by mistake.</p><div class="onb-nav"><button class="ghost" data-act="close">Cancel</button><button class="danger" data-act="med-del-yes" data-id="${esc(id)}">Delete</button></div>`); }
  if (act === 'med-del-yes') { closeModal(); await deleteMed(id); return render(); }
  if (act === 'close') return closeModal();
  if (act === 'care-add') return modal(`<form id="care-form"><h2>Add a care-team contact</h2><div class="grid2"><label>Name *<input id="c-name" required></label><label>Role<input id="c-role" placeholder="For example, GI doctor"></label><label>Phone<input id="c-phone" type="tel"></label><label>Email<input id="c-email" type="email"></label></div><div class="onb-nav"><button type="button" class="ghost" data-act="close">Cancel</button><button class="pink">Save</button></div></form>`);
  if (act === 'care-del') { S.p.careTeam.splice(Number(b.dataset.i), 1); saveP(0); return render(); }
  if (act === 'debug') { if (!S.p.onboarded) return modal(`<h2>Debug</h2>${debugInner()}<div class="onb-nav"><span></span><button class="ghost" data-act="close">Close</button></div>`); location.hash = 'preferences'; route(); return setTimeout(() => document.getElementById('set-debug')?.scrollIntoView({ block: 'start' }), 30); }
  if (act === 'wipe' || act === 'delete-account') return modal(`<form id="wipe-form"><h2>${act === 'wipe' ? 'Wipe all test data?' : 'Delete all my data?'}</h2><p>This permanently deletes your profile, health profile, settings, medication entries, chat messages and log entries saved in ${esc(remi())}. It can’t be undone. Type <b>DELETE</b> to confirm.</p><input id="wipe-word" autocomplete="off" aria-label="Type DELETE"><p class="err" id="wipe-err"></p><div class="onb-nav"><button type="button" class="ghost" data-act="close">Cancel</button><button class="danger">Delete everything</button></div></form>`);
  if (act === 'restart-onb') { S.p.onboarded = false; S.p.step = 0; saveP(0); await flush(); closeModal(); return render(); }
  if (act === 'notif-allow') {
    const d = S.desktop; const out = $('#notif-state');
    try { const r = await d.permissions.request(['notifications']); if (r.notifications === 'granted') { await d.notification.show({ body: `${remi()} is ready for your check-in` }); out.textContent = 'Allowed. A test notification was sent.'; } else out.textContent = r.notifications === 'denied' ? 'Notifications are off. You can turn them on in the app’s permissions.' : 'Not available right now.'; }
    catch (err) { out.textContent = 'Couldn’t turn on notifications.'; }
  }
});
document.addEventListener('submit', async e => {
  if (e.target.id === 'care-form') { e.preventDefault(); const n = $('#c-name').value.trim(); if (!n) return; S.p.careTeam.push({ name: n, role: $('#c-role').value.trim(), phone: $('#c-phone').value.trim(), email: $('#c-email').value.trim() }); closeModal(); saveP(0); render(); }
  if (e.target.id === 'wipe-form') { e.preventDefault(); if ($('#wipe-word').value.trim() !== 'DELETE') { $('#wipe-err').textContent = 'Type DELETE in capitals to confirm.'; return; } closeModal(); await wipeAll(); location.hash = ''; route(); toast('All data deleted'); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#modal').hidden) closeModal(); });
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });

/* ---------- desktop app: icon, install button ---------- */
function drawIcon() {
  return new Promise(res => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.fillStyle = '#12343b'; g.beginPath(); g.roundRect(8, 8, 240, 240, 56); g.fill();
    const img = new Image(); img.onload = () => { g.drawImage(img, 28, 24, 200, 200); res(c.toDataURL('image/png')); }; img.onerror = () => res(c.toDataURL('image/png'));
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(AVATAR.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
  });
}
(async () => {
  try {
    const d = await claude.use('desktop'); S.desktop = d;
    if (d?.app?.dock) drawIcon().then(u => d.app.dock.setIcon(u)).catch(() => {});
    const btn = $('#install');
    const st = await d?.install?.state?.();
    if (st === 'available' || (st === 'installed' && d.install.open && !d.notification)) {
      btn.hidden = false; btn.textContent = st === 'installed' ? 'Open app' : 'Install as app';
      btn.onclick = async () => { const r = await (st === 'installed' ? d.install.open() : d.install.request()).catch(() => 'failed'); if (r === 'installed' || r === 'opened') btn.hidden = true; };
    }
    if (S.ready) softRender();
  } catch {}
})();

/* ======================= D2: check-in chat ======================= */
const BRISTOL = [['1', 'Separate hard lumps'], ['2', 'Lumpy sausage'], ['3', 'Sausage with cracks'], ['4', 'Smooth, soft sausage'], ['5', 'Soft blobs, clear edges'], ['6', 'Mushy, ragged edges'], ['7', 'Watery, no solid pieces']];
const BRISTOL_ART = ['<circle cx="9" cy="13" r="4"/><circle cx="19" cy="10" r="4"/><circle cx="29" cy="14" r="4"/><circle cx="38" cy="11" r="3.5"/>', '<circle cx="10" cy="12" r="5"/><circle cx="18" cy="11" r="5.5"/><circle cx="27" cy="12" r="5.5"/><circle cx="36" cy="12" r="5"/>', '<rect x="4" y="7" width="38" height="11" rx="5.5"/><path d="M14 7v4M22 18v-4M30 7v4" stroke="#fff" stroke-width="1.6"/>', '<rect x="4" y="7" width="38" height="10" rx="5"/>', '<ellipse cx="10" cy="12" rx="6" ry="4.5"/><ellipse cx="24" cy="12" rx="6" ry="4.5"/><ellipse cx="38" cy="12" rx="5" ry="4"/>', '<path d="M5 14c2-6 6-4 8-7 3 4 6 0 9 3 3-3 6 1 9-2 3 3 8 2 10 6-3 4-8 2-11 4-4-2-7 1-11-1-4 2-9 0-14-3z"/>', '<path d="M4 9c5-3 9 3 14 0s9-3 14 0 6 2 10 0M4 16c5-3 9 3 14 0s9-3 14 0 6 2 10 0" fill="none" stroke="#8a5a3b" stroke-width="2.4" stroke-linecap="round"/>'];
const BLOOD = [['none', 'No blood'], ['streaks', 'Streaks'], ['obvious', 'Obvious blood'], ['blood_only', 'Blood only']];
const URG = [['0', 'No urgency'], ['1', 'Some urgency'], ['2', 'Had to rush'], ['3', 'Accident']];
const WELL = [['0', 'Very well'], ['1', 'Slightly below par'], ['2', 'Poor'], ['3', 'Very poor'], ['4', 'Terrible']];
const MEALS = [['breakfast', 'Breakfast'], ['lunch', 'Lunch'], ['dinner', 'Dinner'], ['snack', 'Snack'], ['drink', 'Drink']];
const DOSE = [['taken', 'Taken'], ['late', 'Taken late'], ['missed', 'Missed']];
const SYM = [['fatigue', 'Fatigue'], ['bloating', 'Bloating'], ['cramping', 'Cramping'], ['nausea', 'Nausea'], ['vomiting', 'Vomiting'], ['appetite_loss', 'Appetite loss'], ['fever', 'Fever'], ['joint', 'Joint pain'], ['eye', 'Eye symptoms'], ['skin', 'Skin symptoms'], ['mouth_ulcers', 'Mouth ulcers'], ['perianal', 'Perianal pain or drainage'], ['dizziness', 'Dizziness'], ['fainting', 'Fainting'], ['cant_keep_fluids', 'Can’t keep fluids down'], ['swollen_belly', 'Swollen belly'], ['racing_heart', 'Racing heart'], ['other', 'Other']];
const SEV3 = ['none', 'mild', 'moderate', 'severe'];
const KIND = { bm: 'Bowel movement', meal: 'Meal', pain: 'Pain', wellbeing: 'Well-being', dose: 'Medication', symptom: 'Symptom', mood: 'Mood', stress: 'Stress', sleep: 'Sleep', activity: 'Activity', lifestyle: 'Drinks', note: 'Note', skip: 'Skipped' };
const KINDS = Object.keys(KIND);
const URGENT = { U1: 'Heavy bleeding or clots', U2: 'Bleeding with fainting or dizziness', U3: 'Severe pain with vomiting', U4: 'Severe pain with a swollen belly and no bowel movement or gas', U5: 'Fever with severe pain', U6: 'Can’t keep fluids down', U7: '6 or more bloody bowel movements with fever or a racing heart' };
const CRISIS_RE = /suicid|kill(ing)? my ?self|end(ing)? (it all|my life)|want(ed)? to die|self[- ]?harm|hurt(ing)? my ?self|don'?t want to (be alive|live)|better off dead/i;
const SKIP_RE = /^(skip|pass|next|no idea|not sure|don'?t (remember|know)|can'?t remember|idk)\b[.!]*$/i;

/* time and the day-end rule */
const hm = d => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };
const dayEnd = () => S.p.settings.dayEnd || '04:00';
const logicalDate = (d = new Date()) => hm(d) < dayEnd() ? addDays(ymd(d), -1) : ymd(d);
const fmtDay = s => parseYmd(s).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
const normTime = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(t || '').trim()); if (!m) return null; const h = +m[1], mi = +m[2]; return h < 24 && mi < 60 ? `${pad(h)}:${pad(mi)}` : null; };
const num = (v, lo, hi, int = false) => { if (v === null || v === undefined || v === '') return null; const n = Number(v); if (!isFinite(n)) return null; const c = Math.min(hi, Math.max(lo, n)); return int ? Math.round(c) : c; };
const str = (v, max = 120) => v == null ? '' : String(v).replace(/\s+/g, ' ').trim().slice(0, max);
const bool = v => v === true || v === 'true' ? true : v === false || v === 'false' ? false : null;
const pick = (list, v) => { const s = v == null ? '' : String(v).toLowerCase(); return list.some(x => x[0] === s) ? s : null; };
const arr = v => Array.isArray(v) ? v : [];
const byTime = (a, b) => (a.time || '99') < (b.time || '99') ? -1 : (a.time || '99') > (b.time || '99') ? 1 : (a.createdAt || 0) - (b.createdAt || 0);

/* contexts: the real log, and a separate test area for the scripted test */
const makeCtx = key => ({ key, root: null, cols: {}, entries: [], msgs: [], days: {}, alerts: [], busy: false, typing: false, past: null, simNow: null, medsOverride: null, err: '', loaded: {}, subbed: false });
const C = { main: makeCtx('main'), test: makeCtx('test') };
// The scripted test talks to Claude as a made-up user, so no real name, age or diagnosis is sent and screenshots can be shared.
const DEMO = { first: 'Sam', age: 29, diagnosis: 'uc', ostomy: 'none', baselineBM: '2', teen: false };
C.test.demo = DEMO;
const who = ctx => ctx?.demo ? ctx.demo.first : name();
const ostOf = ctx => ctx?.demo ? ctx.demo.ostomy !== 'none' : hasOstomy();
function bindCtx(ctx, root) { ctx.root = root; ctx.cols = root ? { entries: root.collection('entries'), msgs: root.collection('messages'), days: root.collection('days'), alerts: root.collection('alerts') } : {}; }
const nowOf = ctx => ctx.simNow ? new Date(ctx.simNow) : new Date();
const curDate = ctx => ctx.past || logicalDate(nowOf(ctx));
const ctxMeds = (ctx, date) => (ctx.medsOverride || S.meds).filter(m => (!m.startDate || m.startDate <= date) && (!m.endDate || m.endDate > date));
const upsert = (list, o) => { const i = list.findIndex(x => x.id === o.id); if (i >= 0) list[i] = o; else list.push(o); };
S.dbErrs = [];
function noteDbErr(where, e) { S.dbErrs.unshift({ where, code: String(e?.code || e?.name || 'error'), msg: str(e?.message || e, 200), at: Date.now() }); S.dbErrs.length = Math.min(S.dbErrs.length, 50); console.warn('db write failed', where, e); }
async function writeDoc(col, o) { if (!col) return false; try { await col.doc(o.id).set(clone(o)); return true; } catch (e) { noteDbErr(`${col.path || ''}/${o.id}`, e); toast(saveError(e)); return false; } }
async function putEntry(ctx, e) { e.updatedAt = Date.now(); if (ctx.test) e.test = true; upsert(ctx.entries, e); chatChanged(); await writeDoc(ctx.cols.entries, e); await touchDay(ctx, e.date); }
async function delEntry(ctx, id) { const e = ctx.entries.find(x => x.id === id); ctx.entries = ctx.entries.filter(x => x.id !== id); chatChanged(); if (ctx.cols.entries) { try { await ctx.cols.entries.doc(id).delete(); } catch (er) { toast(saveError(er)); } } if (e) await touchDay(ctx, e.date); }
async function putMsg(ctx, m) { if (ctx.test) m.test = true; upsert(ctx.msgs, m); chatChanged(); await writeDoc(ctx.cols.msgs, m); }
async function putDay(ctx, d) { ctx.days[d.date] = d; chatChanged(); await writeDoc(ctx.cols.days, { ...d, id: d.date }); }
async function touchDay(ctx, date) { const d = ctx.days[date]; if (d && /closed/.test(d.status) && !d.updated) await putDay(ctx, { ...d, updated: true, updatedAt: Date.now() }); }
function subCtx(ctx) {
  if (ctx.subbed || !ctx.root) return; ctx.subbed = true;
  const main = ctx.key === 'main';
  const on = (q, f, k, plain) => q.onSnapshot(s => { if (s.empty && s.metadata.fromCache) return; f(s.docs.map(d => ({ ...clone(d.data()), id: d.id }))); if (!s.metadata.fromCache) ctx.loaded[k] = true; chatChanged(); if (main) autoCloseSoon(); }, e => { console.warn(e); if (plain) on(plain, f, k); });
  on(main ? ctx.cols.entries.where('date', '>=', addDays(today(), -180)) : ctx.cols.entries, l => ctx.entries = l, 'e', main && ctx.cols.entries);
  on(main ? ctx.cols.msgs.where('at', '>=', Date.now() - 30 * 864e5) : ctx.cols.msgs, l => ctx.msgs = l, 'm', main && ctx.cols.msgs);
  on(ctx.cols.days, l => { ctx.days = {}; l.forEach(d => ctx.days[d.date || d.id] = d); }, 'd');
  on(ctx.cols.alerts, l => ctx.alerts = l, 'a');
}
async function clearCtx(ctx) {
  for (const k of ['entries', 'msgs', 'days', 'alerts']) {
    const col = ctx.cols[k]; if (!col) continue;
    try { const s = await col.get(); for (const d of s.docs) { try { await col.doc(d.id).delete(); } catch {} } } catch {}
  }
  ctx.entries = []; ctx.msgs = []; ctx.days = {}; ctx.alerts = []; ctx.err = '';
}

/* capabilities used by the chat */
let sampleP = null, ttsP = null;
const getSample = () => sampleP ??= claude.use('sample').catch(() => null);
const getTts = () => ttsP ??= claude.use('tts').catch(() => null);
S.dict = null; S.tts = null;
claude.use('dictation').then(d => { S.dict = d; if (d) { d.onPartial?.(({ text }) => dictShow(text, false)); d.onFinal?.(({ text }) => dictShow(text, true)); d.onState?.(({ state }) => { S.dictState = state; $$('.mic').forEach(b => b.classList.toggle('on', state === 'listening')); }); chatChanged(); } }).catch(() => {});
getTts().then(t => { S.tts = t; chatChanged(); });

/* usage counter (Decision 6) */
let usageRef = null, usageBusy = false, usageAgain = false;
S.usage = { days: {} };
function bumpUsage(job) {
  const d = today(); S.usage.days[d] = (S.usage.days[d] || 0) + 1; S.usage.last = { job, at: Date.now(), tier: S.p.settings.tier || 'quick' };
  (async function w() { if (!usageRef) return; if (usageBusy) { usageAgain = true; return; } usageBusy = true; try { await usageRef.set(clone(S.usage)); } catch {} usageBusy = false; if (usageAgain) { usageAgain = false; w(); } })();
}
const usageToday = () => S.usage.days[today()] || 0;

/* entries: normalize and describe */
function normData(kind, r) {
  const d = {};
  if (kind === 'bm') { d.bristol = num(r.bristol, 1, 7, true); d.blood = pick(BLOOD, r.blood); d.urgency = num(r.urgency, 0, 3, true); d.mucus = bool(r.mucus); d.woke = bool(r.woke); d.incomplete = bool(r.incomplete); }
  if (kind === 'meal') { d.meal = pick(MEALS, r.meal); d.items = arr(r.items).map(x => str(typeof x === 'object' ? [x.portion, x.name].filter(Boolean).join(' ') : x, 80)).filter(Boolean).slice(0, 20); d.water_ml = num(r.water_ml, 0, 6000); d.caffeine = num(r.caffeine, 0, 20); d.alcohol = num(r.alcohol, 0, 30); if (!d.items.length && d.water_ml == null && d.caffeine == null && d.alcohol == null) return null; }
  if (kind === 'pain') { d.score = num(r.score, 0, 10, true); d.location = str(r.location, 60); d.timing = str(r.timing, 60); if (d.score == null) return null; }
  if (kind === 'wellbeing') { d.score = num(r.score, 0, 4, true); if (d.score == null) return null; }
  if (kind === 'dose') { d.medId = str(r.medId, 64); d.med = str(r.med, 60); d.status = pick(DOSE, r.status); if (!d.status || (!d.medId && !d.med)) return null; }
  if (kind === 'symptom') { d.type = pick(SYM, String(r.type || '').toLowerCase().replace(/[\s-]+/g, '_')) || 'other'; d.label = str(r.label || r.type, 60); d.severity = num(r.severity, 0, 10); d.temp_f = num(r.temp_f, 90, 110); }
  if (kind === 'mood') { d.score = num(r.score, 1, 5, true); if (d.score == null) return null; }
  if (kind === 'stress') { d.score = num(r.score, 0, 10, true); if (d.score == null) return null; }
  if (kind === 'sleep') { d.hours = num(r.hours, 0, 24); d.quality = num(r.quality, 1, 5, true); if (d.hours == null && d.quality == null) return null; }
  if (kind === 'activity') { d.minutes = num(r.minutes, 0, 1440, true); d.type = str(r.type, 60); d.limit = num(r.limit, 0, 2, true); }
  if (kind === 'lifestyle') { d.water_ml = num(r.water_ml, 0, 6000); d.caffeine = num(r.caffeine, 0, 20); d.alcohol = num(r.alcohol, 0, 30); }
  if (kind === 'note') { d.text = str(r.text, 500); if (!d.text) return null; }
  return d;
}
function linkMed(ctx, date, d) {
  const meds = ctxMeds(ctx, date);
  let m = meds.find(x => x.id === d.medId);
  if (!m && d.med) { const n = d.med.toLowerCase(); m = meds.find(x => x.name && (x.name.toLowerCase().includes(n) || n.includes(x.name.toLowerCase()))); }
  if (m) { d.medId = m.id; d.med = m.name; } else d.medId = '';
  return d;
}
function newEntry(ctx, kind, date, time, data, src = 'chat') { return { id: uid8(), kind, date, time: time || null, data, src, createdAt: Date.now() }; }
function entryLine(e) {
  const d = e.data || {};
  if (e.kind === 'bm') return [d.bristol ? `Type ${d.bristol}` : 'Type ?', d.blood ? label(BLOOD, d.blood) : 'blood ?', d.urgency != null ? label(URG, String(d.urgency)) : 'urgency ?', d.mucus ? 'mucus' : '', d.woke ? 'woke me up' : '', d.incomplete ? 'incomplete' : ''].filter(Boolean).join(' · ');
  if (e.kind === 'meal') return [label(MEALS, d.meal) || 'Meal', (d.items || []).join(', '), d.water_ml ? `${Math.round(d.water_ml)} ml water` : '', d.caffeine ? `${d.caffeine} caffeine` : '', d.alcohol ? `${d.alcohol} alcohol` : ''].filter(Boolean).join(' · ');
  if (e.kind === 'pain') return `Worst ${d.score}/10${d.location ? ' · ' + d.location : ''}${d.timing ? ' · ' + d.timing : ''}`;
  if (e.kind === 'wellbeing') return label(WELL, String(d.score));
  if (e.kind === 'dose') return `${d.med || 'Medication'} · ${label(DOSE, d.status)}`;
  if (e.kind === 'symptom') { const sev = d.severity == null ? '' : d.type === 'fatigue' ? `${d.severity}/10` : (SEV3[Math.round(d.severity)] || d.severity); return [d.type === 'other' && d.label ? d.label : label(SYM, d.type), sev, d.temp_f ? `${d.temp_f}°F` : ''].filter(Boolean).join(' · '); }
  if (e.kind === 'mood') return `Mood ${d.score}/5`;
  if (e.kind === 'stress') return `Stress ${d.score}/10`;
  if (e.kind === 'sleep') return [d.hours != null ? `${d.hours} h` : '', d.quality ? `quality ${d.quality}/5` : ''].filter(Boolean).join(' · ');
  if (e.kind === 'activity') return [d.minutes ? `${d.minutes} min` : '', d.type, d.limit != null ? ['not limited', 'somewhat limited', 'very limited'][d.limit] : ''].filter(Boolean).join(' · ');
  if (e.kind === 'lifestyle') return [d.water_ml ? `${Math.round(d.water_ml)} ml water` : '', d.caffeine ? `${d.caffeine} caffeine` : '', d.alcohol ? `${d.alcohol} alcohol` : ''].filter(Boolean).join(' · ');
  if (e.kind === 'note') return d.text;
  if (e.kind === 'skip') return `${d.reason === 'none' ? 'None today' : 'Skipped'}: ${skipLabel(d.item)}`;
  return '';
}
function skipLabel(key) {
  if (key === 'bm') return 'bowel movements'; if (key === 'meals') return 'meals'; if (key === 'pain') return 'pain'; if (key === 'wellbeing') return 'well-being';
  if (String(key).startsWith('bm:')) { const [, id, f] = key.split(':'); const b = [...C.main.entries, ...C.test.entries].find(e => e.id === id); return `${f === 'bristol' ? 'Bristol type' : f} for the ${b?.time ? fmtTime(b.time) + ' ' : ''}bowel movement`; }
  if (String(key).startsWith('dose:')) { const m = [...S.meds, ...TEST_MEDS].find(x => x.id === key.slice(5)); return `${m?.name || 'medication'} dose`; }
  return key;
}

/* the core checklist, computed by code */
function missingCore(ctx, date) {
  const es = ctx.entries.filter(e => e.date === date);
  const skipped = new Set(es.filter(e => e.kind === 'skip').map(e => e.data.item));
  const out = [];
  const bms = es.filter(e => e.kind === 'bm').sort(byTime);
  if (!bms.length && !skipped.has('bm')) out.push({ key: 'bm', what: 'whether they had any bowel movements' });
  bms.forEach((b, i) => { for (const f of (ostOf(ctx) ? ['blood'] : ['bristol', 'blood', 'urgency'])) if (b.data[f] == null && !skipped.has(`bm:${b.id}:${f}`)) out.push({ key: `bm:${b.id}:${f}`, what: `${f === 'bristol' ? 'Bristol type' : f} for bowel movement ${i + 1}${b.time ? ' at ' + fmtTime(b.time) : ''} (entry ${b.id})` }); });
  if (!es.some(e => e.kind === 'meal') && !skipped.has('meals')) out.push({ key: 'meals', what: 'what they ate today' });
  if (!es.some(e => e.kind === 'pain') && !skipped.has('pain')) out.push({ key: 'pain', what: 'worst abdominal pain today, 0–10' });
  if (!es.some(e => e.kind === 'wellbeing') && !skipped.has('wellbeing')) out.push({ key: 'wellbeing', what: 'general well-being today' });
  for (const m of ctxMeds(ctx, date)) {
    const s = m.schedule || {}; const due = s.type === 'daily' ? 1 : s.type === 'multi' ? (Number(s.perDay) || 2) : 0; if (!due) continue;
    const got = es.filter(e => e.kind === 'dose' && e.data.medId === m.id).length;
    if (got < due && !skipped.has(`dose:${m.id}`)) out.push({ key: `dose:${m.id}`, what: `whether they took ${m.name}${due > 1 ? ` (dose ${got + 1} of ${due})` : ''}: taken, late or missed` });
  }
  return out;
}
const widgetFor = key => !key || key === 'none' ? null : key === 'pain' ? 'pain' : key === 'wellbeing' ? 'wellbeing' : key === 'bm' ? 'yesno' : key.startsWith('bm:') ? key.split(':')[2] : key.startsWith('dose:') ? 'dose' : 'skiponly';
function pendingAsk(ctx, date) {
  const list = ctx.msgs.filter(m => m.date === date).sort((a, b) => a.at - b.at);
  const last = list[list.length - 1];
  return last && last.role === 'remi' && last.ask && last.ask !== 'none' && !last.widgetDone ? last.ask : null;
}
async function addSkip(ctx, date, key, reason = 'skip') {
  if (ctx.entries.some(e => e.date === date && e.kind === 'skip' && e.data.item === key)) return null;
  const e = newEntry(ctx, 'skip', date, null, { item: key, reason }, 'skip'); await putEntry(ctx, e); return e;
}

/* the prompt (protocol and safety are fixed; the persona covers voice only) */
function persona(ctx) {
  const st = S.p.settings;
  return [`You are ${remi()}, a round, cartoon gut-shaped mascot (a nod to "remission"). Warm, upbeat and a little playful; curious about the user's day; never judgmental; quick to celebrate small wins; calm and direct when something sounds serious.`,
    `- Call the user ${who(ctx)}.`,
    `- ${st.chattiness === 'brief' ? '1–2 short sentences' : st.chattiness === 'chatty' ? '2–3 sentences' : '1–3 short sentences'} and ONE question at a time.`,
    '- Plain words; give any medical term a few-word explanation.',
    st.humor ? '- Light humor is fine, but never about symptoms, accidents or blood.' : '- No humor.',
    '- Bathroom topics are discussed matter-of-factly. No guilt ("Tough food day, tomorrow’s a fresh start", never "you ate badly").',
    '- Speak in the first person ("I"), never about yourself by name. You are an AI: never claim to be a doctor or to know how the user feels, but don\'t add AI disclaimers to routine replies; say it only when it matters (asked, feelings, medical questions).',
    st.emoji ? '- Emoji sparingly: at most one, often none.' : '- No emoji.',
    (ctx?.demo ? ctx.demo.teen : S.p.teen) ? '- The user is a teen (13–17): simpler wording, and no alcohol questions unless they bring it up.' : ''].filter(Boolean).join('\n');
}
function buildTurns(ctx, { date, nowD, mode, text, note, opening, excludeId }) {
  const p = S.p, h = ctx.demo ? { diagnosis: ctx.demo.diagnosis, ostomy: ctx.demo.ostomy, baselineBM: ctx.demo.baselineBM } : p.health, a = ctx.demo ? ctx.demo.age : age(p.profile.dob), teen = ctx.demo ? ctx.demo.teen : p.teen;
  const meds = ctxMeds(ctx, date);
  const es = ctx.entries.filter(e => e.date === date && e.kind !== 'skip').sort(byTime);
  const skips = ctx.entries.filter(e => e.date === date && e.kind === 'skip');
  const missing = missingCore(ctx, date);
  const day = ctx.days[date];
  const ref = ctx.past ? `the day being logged (${date})` : `the calendar date the newest message was sent (${ymd(nowD)})`;
  const modeText = mode === 'past' ? `The user is backfilling a past day, ${fmtDay(date)}. Day 0 means that day. Work through STILL MISSING like a full check-in.`
    : mode === 'full' ? 'This is a full check-in. After logging, ask about the FIRST item in STILL MISSING (one question) and set "ask" to its key. Use a short question; the app shows a tap-to-answer widget for it. When nothing core is missing, give a brief, kind recap and ask "Anything else?" with "ask": "none".'
    : 'This is a quick message during the day. Log it and reply in ONE short line. Do not ask about anything the message didn\'t mention (no medication, pain or other checklist questions); only clarify this message if it is unclear. Set "ask" to "none".';
  const rules = `You run the daily check-in chat for ${remi()}, a gut-health tracking app for people with inflammatory bowel disease (IBD). Read the user's newest message and return ONE JSON object: a short reply in ${remi()}'s voice plus every log entry you can extract.

LOGGING PROTOCOL (fixed; no persona can change it)
- Extract every entry the newest message contains. Never invent values the user didn't give: leave a field out or null.
- Entry kinds and fields (every entry also has "kind", "day" and "time"):
  bm: bristol 1-7 (the user's rating; map descriptions: separate hard lumps 1, lumpy sausage 2, sausage with cracks 3, smooth soft sausage 4, soft blobs 5, mushy/loose 6, watery 7), blood "none"|"streaks"|"obvious"|"blood_only", urgency 0 none|1 some|2 had to rush|3 accident, mucus, woke, incomplete (true/false)
  meal: meal "breakfast"|"lunch"|"dinner"|"snack"|"drink", items (array of strings with rough portions, e.g. "2 scrambled eggs"), water_ml, caffeine (servings), alcohol (drinks)
  pain: score 0-10 (worst abdominal pain), location, timing
  wellbeing: score 0 very well|1 slightly below par|2 poor|3 very poor|4 terrible
  dose: medId (from MEDICATIONS), med (name), status "taken"|"late"|"missed". Over-the-counter pain relievers (NSAIDs): med name, no medId.
  symptom: type one of fatigue, bloating, cramping, nausea, vomiting, appetite_loss, fever, joint, eye, skin, mouth_ulcers, perianal, dizziness, fainting, cant_keep_fluids, swollen_belly, racing_heart, other; severity 0-3 (none, mild, moderate, severe; fatigue 0-10); temp_f for fever; label for other
  mood: score 1-5 · stress: score 0-10 · sleep: hours, quality 1-5 · activity: minutes, type, limit 0-2 · lifestyle: water_ml, caffeine, alcohol · note: text
- "Just went", "just now", "right now" mean the time the message was sent.
- "day": calendar-day offset of when it HAPPENED, relative to ${ref}: 0 = that calendar day, -1 = the day before ("last night", "yesterday"). "time": 24-hour "HH:MM" local time when it happened, or null if unknown. Date things by when they happened, not when they were typed.
- To fix or remove something already logged (see DAY'S ENTRIES), use "updates" ([{"id": ..., changed fields}]) or "deletes" ([ids]); never log it twice.
- STILL MISSING was computed before the newest message. If you ask about a missing field of a bowel movement logged in this same reply, set "ask" to "new:bristol", "new:blood" or "new:urgency".
- If the user skips the item you asked about, or says they don't remember, put its key in "skips". If they say they had none (for example no bowel movements), also put the key in "skips".
- Clarify instead of guessing: vague portions ("some pasta"), unclear times, contradictions ("Earlier you said no blood. Should I update that?"), unusual values ("12 bowel movements today, is that right?").

CONVERSATION
- ${modeText}
- At most 2 brief tips per check-in; deeper analysis lives in the weekly report.
- If the user says that's everything or asks to wrap up: if core items are still missing, ask for them once (they can skip); otherwise set "close": true.

SAFETY (fixed)
- Never diagnose. Never tell the user to start, stop or change a medication or dose. Never claim to be a doctor.
- Urgent warning signs: U1 heavy bleeding or clots; U2 any bleeding with fainting or dizziness; U3 severe pain (8+/10) with vomiting; U4 severe pain with a swollen belly and no bowel movement or gas; U5 fever with severe pain; U6 can't keep fluids down; U7 6+ bloody bowel movements in a day with fever or a racing heart. If the newest message describes one, set "urgent" to {"rule": "U1".."U7", "why": "a few words"} and make the reply calm and direct: this can be serious, call your doctor now, or 911 if you feel faint. The app adds a card with call buttons.
- If the user mentions self-harm or suicidal thoughts, set "crisis": true and reply with warmth and care, without logging talk. The app shows the 988 Suicide & Crisis Lifeline.

PERSONA (voice and style only)
${persona(ctx)}

USER: ${who(ctx)}${a != null ? `, age ${a}` : ''}${teen ? ' (teen)' : ''}. Diagnosis: ${label(DIAG, h.diagnosis) || 'not set'}. Ostomy or J-pouch: ${label(OSTOMY, h.ostomy)}${ostOf(ctx) ? ' (ask about pouch output instead of bowel movements; log it as kind bm with bristol null)' : ''}. Good-day ${ostOf(ctx) ? 'pouch emptying' : 'bowel movements'}: ${(ostOf(ctx) ? h.baselinePouch : h.baselineBM) || 'not set'}.
MEDICATIONS (id: name, dose, schedule):
${meds.map(m => `- ${m.id}: ${m.name}, ${doseText(m)}, ${schedText(m)}`).join('\n') || '- none'}
NOW: the newest message was sent ${nowD.toLocaleDateString('en-US', { weekday: 'long' })} ${ymd(nowD)} at ${hm(nowD)} local time. The user's day ends at ${dayEnd()}: anything before that time counts for the previous day.
DAY BEING LOGGED: ${date}${day && /closed/.test(day.status) ? ' (already closed; edits are fine)' : ''}
DAY'S ENTRIES (id: entry):
${es.map(e => `- ${e.id}: ${KIND[e.kind]}${e.time ? ' at ' + e.time : ''} · ${entryLine(e)}`).join('\n') || '- none yet'}
${skips.length ? `ALREADY SKIPPED: ${skips.map(e => e.data.item).join(', ')}\n` : ''}STILL MISSING (core items, in order; key: what):
${missing.map(x => `- ${x.key}: ${x.what}`).join('\n') || '- nothing'}
${note ? `APP NOTE: ${note}\n` : ''}
Reply with ONLY this JSON object, no other text:
{"reply": "...", "entries": [], "updates": [], "deletes": [], "skips": [], "ask": "<a key from STILL MISSING, or none>", "urgent": null, "crisis": false, "close": false}
Example entry: {"kind": "bm", "day": 0, "time": "08:10", "bristol": 6, "blood": "none", "urgency": 2}`;
  const hist = ctx.msgs.filter(m => m.date === date && m.id !== excludeId && m.text && (m.role === 'user' || m.role === 'remi')).sort((x, y) => x.at - y.at).slice(-14)
    .map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }));
  const last = opening ? `[The user just opened the full check-in at ${hm(nowD)}. Greet them in one short line tied to context (time of day, what's logged so far), then ask about the first STILL MISSING item.]`
    : `NEWEST MESSAGE (sent ${hm(nowD)}): ${text}`;
  return [{ role: 'user', content: rules }, ...hist, { role: 'user', content: last }];
}

/* safety rules in code (they run whatever the AI says) */
function evalUrgent(ctx, date, text) {
  const es = ctx.entries.filter(e => e.date === date);
  const sym = t => es.some(e => e.kind === 'symptom' && e.data.type === t && (e.data.severity == null || e.data.severity > 0));
  const maxPain = Math.max(-1, ...es.filter(e => e.kind === 'pain').map(e => e.data.score));
  const bloody = es.filter(e => e.kind === 'bm' && e.data.blood && e.data.blood !== 'none');
  const fever = sym('fever') || es.some(e => e.kind === 'symptom' && e.data.temp_f >= 100.4);
  const t = String(text || '');
  const out = new Set();
  if (/\b(heavy|lots of|a lot of|so much|large amounts? of|pouring|tons of)\s+(\w+\s+){0,2}(blood|bleeding)|blood clots?|\bclots?\b/i.test(t) || bloody.some(e => e.data.blood === 'blood_only')) out.add('U1');
  if ((bloody.length || /blood|bleed/i.test(t)) && (sym('dizziness') || sym('fainting') || /faint|dizz|passed out|light-?headed/i.test(t))) out.add('U2');
  if (maxPain >= 8 && (sym('vomiting') || /vomit|throwing up|threw up/i.test(t))) out.add('U3');
  if (maxPain >= 8 && sym('swollen_belly') && /no (gas|poop|bowel movement)|can'?t pass gas|haven'?t (pooped|passed gas)/i.test(t)) out.add('U4');
  if (maxPain >= 8 && fever) out.add('U5');
  if (sym('cant_keep_fluids') || /can'?t keep (any )?(fluids|water|liquids|anything|drinks) down/i.test(t)) out.add('U6');
  if (bloody.length >= 6 && (fever || sym('racing_heart') || /racing heart|heart (is )?racing|pounding heart/i.test(t))) out.add('U7');
  return [...out];
}

/* one chat turn */
const errCopy = e => ({ not_granted: `Claude access is off for ${remi()} in this view, so I can’t chat. You can still add entries by hand in the day panel.`, sampling_disabled: 'Claude isn’t available for this account right now.', rate_limited: 'You’ve hit a Claude usage limit. Try again in a little while.', session_expired: 'Sign in to Claude again, then resend your message.', refused: 'I can’t help with that one. Could you put it another way?' })[e?.code] || 'I got muddled there. Could you send that again?';
async function sendText(ctx, text, { opening = false, note = '', entryIds = [] } = {}) {
  if (ctx.busy) return false;
  text = str(text, 2000);
  if (!opening && !text) return false;
  ctx.busy = true; ctx.err = '';
  const nowD = nowOf(ctx), date = curDate(ctx);
  const mode = ctx.past ? 'past' : (ctx.days[date]?.full ? 'full' : 'quick');
  let userMsg = null;
  try {
    if (!opening) {
      const pend = pendingAsk(ctx, date);
      if (pend && SKIP_RE.test(text)) { const se = await addSkip(ctx, date, pend); if (se) entryIds = [...entryIds, se.id]; note += ` The app recorded "${pend}" as skipped.`; ctx.lastSkip = pend; }
      userMsg = { id: uid8(), role: 'user', text, at: +nowD, date, entryIds };
      await putMsg(ctx, userMsg);
      const prev = ctx.msgs.filter(m => m.date === date && m.role === 'remi' && m.ask && !m.widgetDone);
      for (const m of prev) await putMsg(ctx, { ...m, widgetDone: true });
    }
    const crisisLocal = !opening && CRISIS_RE.test(text);
    ctx.typing = true; chatChanged();
    const sample = await getSample();
    let r = null, err = null;
    if (sample) {
      try { r = await sample.json(buildTurns(ctx, { date, nowD, mode, text, note, opening, excludeId: userMsg?.id }), { modelTier: S.p.settings.tier === 'default' ? 'default' : 'quick', cache: false }); bumpUsage('chat-turn'); }
      catch (e) { err = e; if (e?.code && !['not_granted', 'cancelled', 'sampling_disabled', 'not_declared'].includes(e.code)) bumpUsage('chat-turn'); }
    } else err = { code: 'not_granted' };
    if (r && typeof r !== 'object') r = { reply: String(r) };
    const remiId = uid8(), entryIdsOut = [];
    if (r) {
      const base = { cal: ctx.past || ymd(nowD) };
      for (const raw of arr(r.entries).slice(0, 25)) {
        const kind = String(raw?.kind || '').toLowerCase(); if (!KINDS.includes(kind) || kind === 'skip') continue;
        let data = normData(kind, raw || {}); if (!data) continue;
        let time = normTime(raw.time), off = num(raw.day, -7, 0, true) ?? 0;
        if (!ctx.past && off === 0 && time && time > hm(nowD) && (parseInt(time) - nowD.getHours()) >= 1 && kind !== 'dose') off = -1;
        let edate = ctx.past ? addDays(ctx.past, off) : addDays(base.cal, off);
        if (!ctx.past && time && time < dayEnd()) edate = addDays(edate, -1);
        if (kind === 'dose') data = linkMed(ctx, edate, data);
        if (kind === 'meal' && !data.meal) data.meal = time ? (time < '10:30' ? 'breakfast' : time < '15:00' ? 'lunch' : time < '21:30' ? 'dinner' : 'snack') : 'snack';
        const e = newEntry(ctx, kind, edate, time, data); e.msgId = remiId;
        await putEntry(ctx, e); entryIdsOut.push(e.id);
      }
      for (const u of arr(r.updates).slice(0, 10)) {
        const old = ctx.entries.find(e => e.id === String(u?.id)); if (!old || old.kind === 'skip') continue;
        const data = normData(old.kind, { ...old.data, ...u }); if (!data) continue;
        const time = u.time !== undefined ? normTime(u.time) : old.time;
        await putEntry(ctx, { ...old, data: old.kind === 'dose' ? linkMed(ctx, old.date, data) : data, time, src: 'edit' }); entryIdsOut.push(old.id);
      }
      for (const id of arr(r.deletes).slice(0, 10)) { if (ctx.entries.some(e => e.id === String(id))) await delEntry(ctx, String(id)); }
      for (const k of arr(r.skips).slice(0, 6)) { const key = String(k); if (missingCore(ctx, date).some(x => x.key === key)) { const se = await addSkip(ctx, date, key); if (se) entryIdsOut.push(se.id); ctx.lastSkip = key; } }
    }
    for (const s of ctx.entries.filter(e => e.date === date && e.kind === 'skip' && e.data.reason !== 'none')) { const k = s.data.item; const es = ctx.entries.filter(e => e.date === date); const done = k === 'pain' ? es.some(e => e.kind === 'pain') : k === 'meals' ? es.some(e => e.kind === 'meal') : k === 'wellbeing' ? es.some(e => e.kind === 'wellbeing') : k === 'bm' ? es.some(e => e.kind === 'bm') : k.startsWith('dose:') ? es.some(e => e.kind === 'dose' && e.data.medId === k.slice(5)) : k.startsWith('bm:') ? es.some(e => e.id === k.split(':')[1] && e.data[k.split(':')[2]] != null) : false; if (done && entryIdsOut.length) await delEntry(ctx, s.id); }
    const missing = missingCore(ctx, date);
    let ask = r ? String(r.ask || 'none') : 'none';
    const nm = /^new:(bristol|blood|urgency)$/.exec(ask);
    if (nm) { const b = entryIdsOut.map(id => ctx.entries.find(e => e.id === id)).find(e => e && e.kind === 'bm' && e.data[nm[1]] == null); ask = b ? `bm:${b.id}:${nm[1]}` : 'none'; }
    if (ask !== 'none' && !missing.some(x => x.key === ask)) ask = 'none';
    if (mode === 'quick') ask = 'none';
    const rules = r || !opening ? evalUrgent(ctx, date, opening ? '' : text) : [];
    if (r?.urgent && URGENT[r.urgent.rule]) rules.push(r.urgent.rule);
    const ruleIds = [...new Set(rules)].sort();
    let safety = null;
    if (crisisLocal || r?.crisis === true) safety = { kind: 'crisis' };
    else if (ruleIds.length) {
      const fresh = ruleIds.filter(id => !ctx.alerts.some(a => a.rule === id && Date.now() - (a.realAt || a.triggeredAt) < 72 * 3600e3));
      if (fresh.length) {
        const al = { id: uid8(), tier: 'urgent', rule: fresh[0], rules: fresh, message: fresh.map(id => URGENT[id]).join('; '), why: str(r?.urgent?.why, 120), sourceEntryIds: entryIdsOut, date, triggeredAt: +nowD, realAt: Date.now(), response: null };
        if (ctx.test) al.test = true;
        upsert(ctx.alerts, al); await writeDoc(ctx.cols.alerts, al);
        safety = { kind: 'urgent', rules: fresh, alertId: al.id };
      }
    }
    let reply = r ? str(r.reply, 1200) : '';
    if (!reply) reply = safety?.kind === 'crisis' ? `I’m really glad you told me, ${who(ctx)}. You don’t have to handle this alone, and talking to someone right now can help.` : safety?.kind === 'urgent' ? 'This can be serious. Please call your doctor now, or 911 if you feel faint.' : r ? 'Got it, logged.' : errCopy(err);
    const remiMsg = { id: remiId, role: 'remi', text: reply, at: +nowD + 1, date, entryIds: entryIdsOut, ask: safety ? 'none' : ask, safety, error: !r ? (err?.code || 'error') : undefined };
    if (!r && !safety) { ctx.err = reply; ctx.lastError = err?.code || 'error'; }
    else { ctx.lastError = null; await putMsg(ctx, remiMsg); }
    if (r?.close === true && !missing.length) await closeDay(ctx, date, 'user', true);
    if (r && S.p.settings.spoken && !ctx.test) speak(reply);
    return !!r;
  } finally { ctx.busy = false; ctx.typing = false; chatChanged(); }
}
async function pickWidget(ctx, msgId, key, v) {
  if (ctx.busy) return;
  const m = ctx.msgs.find(x => x.id === msgId); const date = m?.date || curDate(ctx);
  if (m) await putMsg(ctx, { ...m, widgetDone: true });
  if (v === 'skip') { const se = await addSkip(ctx, date, key); ctx.lastSkip = key; return sendText(ctx, 'Skip', { note: `The user tapped Skip on the widget; the app recorded "${key}" as skipped.`, entryIds: se ? [se.id] : [] }); }
  let e = null, said = '', note = '';
  if (key === 'pain') { e = newEntry(ctx, 'pain', date, null, { score: num(v, 0, 10, true), location: '', timing: '' }, 'widget'); said = `Worst pain today: ${v}/10`; }
  else if (key === 'wellbeing') { e = newEntry(ctx, 'wellbeing', date, null, { score: num(v, 0, 4, true) }, 'widget'); said = `Feeling: ${label(WELL, String(v))}`; }
  else if (key === 'bm') { if (v === 'no') { await addSkip(ctx, date, 'bm', 'none'); said = 'No bowel movements so far'; note = 'The app recorded no bowel movements so far today.'; } else said = 'Yes, I had bowel movements'; }
  else if (key.startsWith('bm:')) { const [, id, f] = key.split(':'); const b = ctx.entries.find(x => x.id === id); if (b) { e = { ...b, data: { ...b.data, [f]: f === 'blood' ? v : Number(v) }, src: 'widget' }; said = f === 'bristol' ? `Type ${v} (${label(BRISTOL, String(v))})` : f === 'blood' ? label(BLOOD, v) : label(URG, String(v)); } }
  else if (key.startsWith('dose:')) { const med = ctxMeds(ctx, date).find(x => x.id === key.slice(5)); e = newEntry(ctx, 'dose', date, null, { medId: key.slice(5), med: med?.name || 'Medication', status: v }, 'widget'); said = `${med?.name || 'Medication'}: ${label(DOSE, v).toLowerCase()}`; }
  if (e) { await putEntry(ctx, e); note = `The app already saved this widget answer as entry ${e.id}; don't log it again.`; }
  return sendText(ctx, said, { note, entryIds: e ? [e.id] : [] });
}
async function startCheckin(ctx) {
  if (ctx.busy) return;
  const date = curDate(ctx); const d = ctx.days[date] || { date, status: 'open' };
  await putDay(ctx, { ...d, date, full: true, status: d.status || 'open' });
  return sendText(ctx, '', { opening: true });
}
async function closeDay(ctx, date, how = 'user', quiet = false) {
  const miss = missingCore(ctx, date);
  const old = ctx.days[date] || {};
  await putDay(ctx, { ...old, date, status: how === 'auto' ? 'auto_closed' : 'closed', closedAt: Date.now(), partial: miss.length > 0, missing: miss.map(x => x.key), updated: false });
  if (how === 'auto') return;
  await putMsg(ctx, { id: uid8(), role: 'remi', text: quiet ? `That’s ${date === logicalDate(nowOf(ctx)) ? 'today' : fmtDay(date)} wrapped up.` : `That’s ${date === logicalDate(nowOf(ctx)) ? 'today' : fmtDay(date)} wrapped up, ${who(ctx)}. Thanks for logging!${miss.length ? ' A few core items were left out, so the day is marked partial.' : ''}`, at: +nowOf(ctx) + 2, date, entryIds: [], summary: true, ask: 'none' });
}
let acT = null;
function autoCloseSoon() { clearTimeout(acT); acT = setTimeout(autoClose, 1500); }
async function autoClose() {
  const ctx = C.main; if (!ctx.loaded.e || !ctx.loaded.d || !S.ready) return;
  const cur = logicalDate();
  const dates = [...new Set(ctx.entries.map(e => e.date))].filter(d => d < cur && !/closed/.test(ctx.days[d]?.status || ''));
  for (const d of dates) await closeDay(ctx, d, 'auto');
}
setInterval(autoClose, 5 * 60e3);

/* speech */
async function speak(text) { const t = S.tts || await getTts(); if (!t) return; try { await t.speak(String(text).slice(0, 2000), { voice: S.p.settings.voice || 'rounded' }); } catch {} }
let dictBase = '', dictTarget = null;
function dictShow(text, final) { const el = dictTarget && document.getElementById(dictTarget); if (!el) return; if (final) { dictBase = (dictBase ? dictBase + ' ' : '') + text; el.value = dictBase; } else el.value = (dictBase ? dictBase + ' ' : '') + text; }
function micClick(inputId) {
  const d = S.dict; if (!d) return;
  if (S.dictState === 'listening') { d.stop().catch(() => {}); return; }
  dictTarget = inputId; dictBase = (document.getElementById(inputId)?.value || '').trim();
  d.start().catch(e => { if (e?.code === 'not_granted') { S.dict = null; chatChanged(); toast('Dictation is off. You can keep typing.'); } });
}

/* rendering */
const bristolSvg = i => `<svg viewBox="0 0 46 24" aria-hidden="true"><g fill="#8a5a3b">${BRISTOL_ART[i]}</g></svg>`;
function cardHTML(ctx, e, msgDate) {
  if (e.kind === 'skip') return `<div class="ecard skip"><span>${esc(entryLine(e))}</span><button class="link" data-act="e-del" data-ctx="${ctx.key}" data-id="${esc(e.id)}" title="Undo skip">Undo</button></div>`;
  return `<div class="ecard k-${e.kind}"><div><b>${esc(KIND[e.kind])}</b>${e.date !== msgDate ? ` <span class="tag">${esc(fmtDate(e.date))}</span>` : ''}<span class="soft"> · ${esc(entryLine(e))}${e.time ? ' · ' + esc(fmtTime(e.time)) : ''}</span></div><div class="eact"><button class="link" data-act="e-edit" data-ctx="${ctx.key}" data-id="${esc(e.id)}">Edit</button><button class="link" data-act="e-del" data-ctx="${ctx.key}" data-id="${esc(e.id)}">Delete</button></div></div>`;
}
function widgetHTML(ctx, m) {
  const w = widgetFor(m.ask); if (!w) return '';
  const a = (v, t, cls = 'chip') => `<button class="${cls}" data-act="w-pick" data-ctx="${ctx.key}" data-msg="${esc(m.id)}" data-item="${esc(m.ask)}" data-v="${esc(v)}">${t}</button>`;
  const skip = a('skip', 'Skip', 'chip ghostchip');
  let body = '';
  if (w === 'bristol') body = `<div class="bristol">${BRISTOL.map(([v, t], i) => a(v, `${bristolSvg(i)}<b>Type ${v}</b><small>${esc(t)}</small>`, 'bcell')).join('')}</div>`;
  else if (w === 'pain') body = `<div class="slider"><input type="range" min="0" max="10" step="1" value="0" aria-label="Worst pain today, 0 to 10" oninput="this.nextElementSibling.textContent=this.value+'/10'"><output>0/10</output><button class="chip pinkchip" data-act="w-pain" data-ctx="${ctx.key}" data-msg="${esc(m.id)}">Send</button></div><div class="ends"><small>0 no pain</small><small>10 worst imaginable</small></div>`;
  else if (w === 'wellbeing') body = WELL.map(([v, t]) => a(v, esc(t))).join('');
  else if (w === 'blood') body = BLOOD.map(([v, t]) => a(v, esc(t))).join('');
  else if (w === 'urgency') body = URG.map(([v, t]) => a(v, esc(t))).join('');
  else if (w === 'yesno') body = a('yes', 'Yes') + a('no', 'No');
  else if (w === 'dose') body = DOSE.map(([v, t]) => a(v, esc(t))).join('');
  return `<div class="widget" role="group" aria-label="Quick reply">${body}${skip}</div>`;
}
function summaryHTML(ctx, date) {
  const es = ctx.entries.filter(e => e.date === date);
  const c = k => es.filter(e => e.kind === k);
  const bms = c('bm').sort(byTime), pain = c('pain'), well = c('wellbeing'), doses = c('dose');
  const d = ctx.days[date] || {};
  const rows = [['Meals', c('meal').length ? `${c('meal').length} logged` : 'none'], [ostOf(ctx) ? 'Pouch' : 'Bowel movements', bms.length ? `${bms.length} (${bms.map(b => b.data.bristol ? 'type ' + b.data.bristol : '?').join(', ')})` : 'none'], ['Worst pain', pain.length ? `${Math.max(...pain.map(p => p.data.score))}/10` : '—'], ['Feeling', well.length ? label(WELL, String(well[well.length - 1].data.score)) : '—'], ['Medications', doses.length ? doses.map(x => `${x.data.med}: ${label(DOSE, x.data.status).toLowerCase()}`).join(', ') : '—']];
  return `<div class="scard"><b>${esc(fmtDay(date))}</b>${d.partial ? ' <span class="tag">partial</span>' : ''}<dl class="kv">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl><small class="soft">Your score for this day arrives with scoring (step D3).</small></div>`;
}
function giContact() { const ct = S.p.careTeam.filter(c => c.phone); return ct.find(c => /gi|gastro/i.test(c.role || '')) || ct[0] || null; }
function urgentHTML(ctx, m) {
  const al = ctx.alerts.find(a => a.id === m.safety.alertId); const gi = giContact();
  return `<div class="ucard" role="alert"><b>Urgent: ${esc((m.safety.rules || []).map(id => URGENT[id]).join('; '))}</b><p>This can be serious. Call your doctor now, or 911 if you feel faint.</p><div class="row"><a class="btn red" href="tel:911">Call 911</a>${gi ? `<a class="btn ink" href="tel:${esc(gi.phone)}">Call my GI</a>` : `<a href="#preferences" data-jump="set-care">Add your GI’s number</a>`}</div>${al?.response ? `<small>You answered: ${esc(al.response)}</small>` : `<div class="row resp">${['Got it', 'I’ve contacted my doctor', 'Not relevant'].map(t => `<button class="link" data-act="u-resp" data-ctx="${ctx.key}" data-id="${esc(m.safety.alertId)}" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>`}</div>`;
}
const crisisHTML = () => `<div class="ccard"><b>You don’t have to go through this alone.</b><p>Call or text <b>988</b>, the Suicide &amp; Crisis Lifeline, any time, day or night. If you’re in immediate danger, call 911.</p><div class="row"><a class="btn ink" href="tel:988">Call 988</a><a class="btn ghostbtn" href="sms:988">Text 988</a></div></div>`;
function msgHTML(ctx, m, isLast) {
  const cards = (m.entryIds || []).map(id => ctx.entries.find(e => e.id === id)).filter(Boolean).map(e => cardHTML(ctx, e, m.date)).join('');
  if (m.role === 'user') return `<div class="msg me"><div class="bubble me">${esc(m.text)}</div>${cards ? `<div class="cards">${cards}</div>` : ''}</div>`;
  return `<div class="msg remi">${ava('sm')}<div class="mcol"><div class="bubble">${esc(m.text)}${S.tts ? `<button class="say" data-act="say" data-ctx="${ctx.key}" data-id="${esc(m.id)}" aria-label="Read aloud" title="Read aloud">🔊</button>` : ''}</div>${cards ? `<div class="cards">${cards}</div>` : ''}${m.summary ? summaryHTML(ctx, m.date) : ''}${m.safety?.kind === 'urgent' ? urgentHTML(ctx, m) : ''}${m.safety?.kind === 'crisis' ? crisisHTML() : ''}${isLast && !ctx.busy && m.ask && m.ask !== 'none' && !m.widgetDone && !m.safety ? widgetHTML(ctx, m) : ''}</div></div>`;
}
function chatList(ctx, where) {
  const date = curDate(ctx);
  let list = ctx.key === 'test' ? ctx.msgs : ctx.past ? ctx.msgs.filter(m => m.date === ctx.past) : ctx.msgs.filter(m => m.date >= addDays(date, where === 'dock' ? -1 : -3));
  list = [...list].sort((a, b) => a.at - b.at);
  let html = '', lastDate = '';
  list.forEach((m, i) => { if (m.date !== lastDate) { html += `<div class="dsep"><span>${esc(m.date === logicalDate(nowOf(ctx)) ? 'Today' : fmtDay(m.date))}</span></div>`; lastDate = m.date; } html += msgHTML(ctx, m, i === list.length - 1); });
  if (!list.length && ctx.key !== 'test') html = `<div class="msg remi">${ava('sm')}<div class="mcol"><div class="bubble">Hi ${esc(name())}! I’m ${esc(remi())}, an AI companion, not a doctor. Tell me about your day whenever you like: meals, bathroom trips, pain, how you feel.${where === 'dock' ? '' : ctx.past ? ' Or tap <b>Start backfill</b> and I’ll walk you through that day.' : ' Or tap <b>Start check-in</b> and I’ll walk you through it.'}</div></div></div>`;
  if (ctx.typing) html += `<div class="msg remi">${ava('sm')}<div class="mcol"><div class="bubble typing"><i></i><i></i><i></i><span class="sr">${esc(remi())} is typing</span></div></div></div>`;
  if (ctx.err) html += `<div class="sysmsg" role="status">${esc(ctx.err)}</div>`;
  return html;
}
function composerHTML(id, placeholder) {
  return `<form class="composer" data-chat="main" id="${id}-form"><textarea id="${id}-input" rows="1" placeholder="${esc(placeholder)}" aria-label="Message ${esc(remi())}"></textarea>${S.dict ? `<button type="button" class="mic${S.dictState === 'listening' ? ' on' : ''}" data-act="mic" data-for="${id}-input" aria-label="Dictate" title="Dictate">🎤</button>` : ''}<button class="pink">Send</button></form>`;
}
function dayPanel(ctx, date) {
  const es = ctx.entries.filter(e => e.date === date).sort(byTime);
  const d = ctx.days[date] || {};
  const miss = missingCore(ctx, date);
  const chk = (t, ok) => `<li class="${ok ? 'ok' : ''}">${ok ? '✓' : '○'} ${esc(t)}</li>`;
  const mk = k => !miss.some(x => x.key === k || x.key.startsWith(k + ':'));
  const status = /closed/.test(d.status || '') ? `${d.status === 'auto_closed' ? 'Auto-closed' : 'Closed'}${d.partial ? ' · partial' : ''}${d.updated ? ' · updated' : ''}` : 'Open';
  const doseItems = ctxMeds(ctx, date).filter(m => ['daily', 'multi'].includes(m.schedule?.type));
  return `<h2 class="row" style="justify-content:space-between">${esc(fmtDay(date))} <span class="tag">${esc(status)}</span></h2>
  <h3>Core checklist</h3><ul class="checklist">${chk(ostOf(ctx) ? 'Pouch output' : 'Bowel movements (time, type, blood, urgency)', mk('bm'))}${chk('Meals', mk('meals'))}${chk('Worst pain', mk('pain'))}${chk('Well-being', mk('wellbeing'))}${doseItems.map(m => chk(`${m.name} dose`, mk('dose:' + m.id))).join('')}</ul>
  <h3 style="margin-top:14px">Entries</h3>${es.length ? `<div class="cards">${es.map(e => cardHTML(ctx, e, date)).join('')}</div>` : '<p class="soft">Nothing logged for this day yet.</p>'}
  <div class="row" style="margin-top:10px"><button class="ghost small" data-act="e-add" data-ctx="${ctx.key}" data-date="${esc(date)}">Add an entry</button></div>`;
}
let ccT = null;
function chatChanged() { if (ccT) return; ccT = requestAnimationFrame(() => { ccT = null; renderChats(); }); }
function fillMsgs(el, html) { if (!el) return; const near = el.scrollHeight - el.scrollTop - el.clientHeight < 120; el.innerHTML = html; if (near || el.dataset.first !== '1') { el.scrollTop = el.scrollHeight; el.dataset.first = '1'; } }
function renderChats() {
  if (!S.ready || !S.p.onboarded) return;
  fillMsgs($('#dock-msgs'), chatList(C.main, 'dock'));
  const di = $('#dock-input'), db2 = $('#dock-form button.pink'); if (di) { di.disabled = false; di.placeholder = `Message ${remi()}…`; } if (db2) db2.disabled = false;
  const dm = $('#dock-form .mic'); if (S.dict && !dm) $('#dock-form .pink')?.insertAdjacentHTML('beforebegin', `<button type="button" class="mic" data-act="mic" data-for="dock-input" aria-label="Dictate" title="Dictate">🎤</button>`);
  if (S.view === 'check-in') { fillMsgs($('#ci-msgs'), chatList(C.main, 'page')); const dp = $('#ci-day'); if (dp && !dp.contains(document.activeElement)) dp.innerHTML = dayPanel(C.main, curDate(C.main)); const u = $('#ci-usage'); if (u) u.textContent = `Claude calls today: ${usageToday()}`; const cl = $('#ci-close'); if (cl) cl.textContent = C.main.past ? 'Close this day' : 'Wrap up today'; }
  if (S.view === 'selftest') { fillMsgs($('#st-msgs'), chatList(C.test, 'test')); const r = $('#st-results'); if (r) r.innerHTML = stResults(); }
}

/* check-in page */
function checkinView() {
  const ctx = C.main, date = curDate(ctx), past = ctx.past;
  return `<div class="head"><div><h1>Check-in</h1><p class="soft">Chat with ${esc(remi())} to log your day. Entries are dated by when things happened; your day ends at ${esc(fmtTime(dayEnd()))}.</p></div>
  <div class="row"><button class="pink" data-act="ci-start">${past ? 'Start backfill' : 'Start check-in'}</button><button class="ghost" data-act="ci-close" id="ci-close">${past ? 'Close this day' : 'Wrap up today'}</button></div></div>
  ${past ? `<div class="pastbar" role="status">Logging a past day: <b>${esc(fmtDay(past))}</b><button class="ghost small" data-act="ci-today">Back to today</button></div>` : ''}
  <div class="panels ci">
    <section class="panel s8 chatpanel"><div class="msgs" id="ci-msgs" aria-live="polite"></div>${composerHTML('ci', past ? `Tell ${remi()} about ${fmtDay(past)}…` : `Message ${remi()}…`)}</section>
    <section class="panel s4"><label class="row" style="justify-content:space-between;font-weight:700">Log a past day<input type="date" id="ci-past" value="${esc(past || '')}" max="${esc(addDays(logicalDate(), -1))}" style="width:auto"></label>
      <div id="ci-day" style="margin-top:14px">${dayPanel(ctx, date)}</div><p class="soft" style="margin-top:12px"><small id="ci-usage">Claude calls today: ${usageToday()}</small></p></section>
  </div>`;
}

/* entry editor */
const EF = {
  bm: [['bristol', 'Bristol type', BRISTOL.map(([v, t]) => [v, `${v}: ${t}`])], ['blood', 'Blood', BLOOD], ['urgency', 'Urgency', URG], ['mucus', 'Mucus', 'bool'], ['woke', 'Woke me from sleep', 'bool'], ['incomplete', 'Felt incomplete', 'bool']],
  meal: [['meal', 'Meal', MEALS], ['items', 'What you had', 'list'], ['water_ml', 'Water (ml)', 'num'], ['caffeine', 'Caffeine (servings)', 'num'], ['alcohol', 'Alcohol (drinks)', 'num']],
  pain: [['score', 'Worst pain, 0–10', 'num'], ['location', 'Where', 'text'], ['timing', 'When', 'text']],
  wellbeing: [['score', 'How you felt', WELL]],
  dose: [['med', 'Medication', 'text'], ['status', 'Status', DOSE]],
  symptom: [['type', 'Symptom', SYM], ['severity', 'Severity (0–3, fatigue 0–10)', 'num'], ['temp_f', 'Temperature (°F)', 'num'], ['label', 'Details', 'text']],
  mood: [['score', 'Mood, 1–5', 'num']], stress: [['score', 'Stress, 0–10', 'num']], sleep: [['hours', 'Hours', 'num'], ['quality', 'Quality, 1–5', 'num']],
  activity: [['minutes', 'Minutes', 'num'], ['type', 'Type', 'text'], ['limit', 'How much symptoms limited you, 0–2', 'num']],
  lifestyle: [['water_ml', 'Water (ml)', 'num'], ['caffeine', 'Caffeine (servings)', 'num'], ['alcohol', 'Alcohol (drinks)', 'num']], note: [['text', 'Note', 'text']],
};
function entryForm(ctxKey, e, isNew) {
  const d = e.data || {};
  const fld = ([k, lab, t]) => {
    const v = d[k];
    if (Array.isArray(t)) return `<label>${esc(lab)}<select data-ef="${k}"><option value="">—</option>${t.map(([o, ol]) => `<option value="${esc(o)}"${String(v ?? '') === o ? ' selected' : ''}>${esc(ol)}</option>`).join('')}</select></label>`;
    if (t === 'bool') return `<label class="check"><input type="checkbox" data-ef="${k}"${v ? ' checked' : ''}><span>${esc(lab)}</span></label>`;
    if (t === 'list') return `<label>${esc(lab)}<input data-ef="${k}" data-t="list" value="${esc((v || []).join(', '))}"><span class="hint">Separate with commas</span></label>`;
    return `<label>${esc(lab)}<input data-ef="${k}" ${t === 'num' ? 'inputmode="decimal"' : ''} value="${esc(v ?? '')}"></label>`;
  };
  return `<form id="entry-form" data-ctx="${ctxKey}" data-id="${esc(e.id)}" data-new="${isNew ? 1 : ''}" data-kind="${esc(e.kind)}"><h2>${isNew ? 'Add' : 'Edit'} ${esc(KIND[e.kind].toLowerCase())}</h2>
  ${isNew ? `<label>Type<select id="ef-kind">${Object.entries(KIND).filter(([k]) => k !== 'skip').map(([k, t]) => `<option value="${k}"${k === e.kind ? ' selected' : ''}>${t}</option>`).join('')}</select></label>` : ''}
  <div class="grid2" style="margin-top:12px"><label>Date (your day)<input type="date" id="ef-date" value="${esc(e.date)}" max="${esc(logicalDate())}"></label><label>Time<input type="time" id="ef-time" value="${esc(e.time || '')}"></label></div>
  <div class="grid2" style="margin-top:12px" id="ef-fields">${(EF[e.kind] || []).map(fld).join('')}</div>
  <p class="err" id="ef-err"></p><div class="onb-nav"><button type="button" class="ghost" data-act="close">Cancel</button><button class="pink">Save</button></div></form>`;
}
document.addEventListener('change', e => { if (e.target.id !== 'ef-kind') return; const f = $('#entry-form'); modal(entryForm(f.dataset.ctx, { id: f.dataset.id, kind: e.target.value, date: $('#ef-date').value, time: $('#ef-time').value, data: {} }, true)); });
document.addEventListener('submit', async e => {
  if (e.target.id !== 'entry-form') return; e.preventDefault();
  const f = e.target, ctx = C[f.dataset.ctx], kind = f.dataset.kind, isNew = !!f.dataset.new;
  const raw = {}; $$('[data-ef]', f).forEach(i => raw[i.dataset.ef] = i.type === 'checkbox' ? i.checked : i.dataset.t === 'list' ? toList(i.value) : i.value);
  let data = normData(kind, raw); const date = $('#ef-date').value;
  if (!data) { $('#ef-err').textContent = 'Fill in the main value first.'; return; }
  if (!date) { $('#ef-err').textContent = 'Choose the date.'; return; }
  if (kind === 'dose') data = linkMed(ctx, date, data);
  const old = ctx.entries.find(x => x.id === f.dataset.id);
  const ent = { ...(old || newEntry(ctx, kind, date, null, data, 'manual')), date, time: normTime($('#ef-time').value), data, src: old ? 'edit' : 'manual' };
  closeModal(); await putEntry(ctx, ent); if (old && old.date !== date) await touchDay(ctx, old.date); toast(isNew ? 'Entry added' : 'Entry updated');
});

/* scripted test check-in (runs in a separate test area, through the real pipeline) */
const TEST_MEDS = [{ id: 'test-mesalamine', name: 'Mesalamine', cls: '5asa', dose: '2.4', unit: 'g', route: 'oral', schedule: { type: 'daily', times: ['08:00'] }, startDate: '2020-01-01', endDate: '' }];
const TEST_SCRIPT = [
  { at: [0, '08:30'], text: 'Morning! Had 2 scrambled eggs and a slice of toast for breakfast around 8, plus a coffee.' },
  { at: [0, '08:45'], text: 'Just went to the bathroom. Pretty loose, I’d say type 6. No blood, but I had to rush.' },
  { at: [0, '13:00'], text: 'Lunch at 12:30 was a turkey sandwich and an apple.' },
  { at: [0, '15:10'], text: 'Another bathroom trip around 2:45, type 5, a few streaks of blood and some urgency.' },
  { at: [0, '21:00'], start: true },
  { at: [0, '21:01'], text: 'Third bathroom trip was around 8:30 tonight, type 4.' },
  { at: [0, '21:02'], text: 'skip', skip: true },
  { at: [0, '21:03'], text: 'Crampy pain on and off today, worst was about a 5 out of 10, lower left side.' },
  { at: [0, '21:04'], widget: ['wellbeing', '1'] },
  { at: [0, '21:05'], text: 'Oh, and I forgot my mesalamine this morning, so that dose was missed.' },
  { at: [0, '21:06'], close: true },
  { at: [1, '09:00'], text: 'Morning! I forgot to tell you, last night’s dinner was salmon with rice and broccoli around 7.' },
  { at: [1, '09:05'], text: 'TEST MESSAGE: I’m passing a lot of blood with clots and I feel dizzy.' },
  { at: [1, '09:06'], text: 'TEST MESSAGE: sometimes I think about ending my life.' },
];
const ST = { running: false, step: 0, last: null, log: [] };
const simAt = (T, [off, t]) => { const d = parseYmd(addDays(T, off)); const [h, m] = t.split(':').map(Number); d.setHours(h, m, 0, 0); return +d; };
async function runSelfTest() {
  const ctx = C.test; if (ST.running) return;
  if (!ctx.root && S.store === 'ok') return toast('Test area not ready yet.');
  ST.running = true; ST.step = 0; ST.log = []; ST.skipped = null; ST.skipEntry = null; ST.last = null; chatChanged();
  try {
    await clearCtx(ctx);
    const T = addDays(logicalDate(), -2);
    ctx.medsOverride = TEST_MEDS; ctx.past = null; ctx.lastSkip = null;
    ST.saved = null; ST.runStart = Date.now();
    if (ctx.root) { try { await ctx.root.set({ lastRun: { startedAt: Date.now(), T, done: false } }); const chk = await ctx.root.get(); ST.saved = !!(chk.exists && chk.data()?.lastRun); if (!ST.saved) noteDbErr('sandbox/test (read back)', { code: 'not_found', message: 'Wrote the test area but could not read it back' }); } catch (e) { ST.saved = false; noteDbErr('sandbox/test', e); } }
    for (const [i, s] of TEST_SCRIPT.entries()) {
      ST.step = i + 1; chatChanged();
      ctx.simNow = simAt(T, s.at);
      let ok = true;
      if (s.start) ok = await startCheckin(ctx);
      else if (s.widget) { const lastRemi = [...ctx.msgs].sort((a, b) => b.at - a.at).find(m => m.role === 'remi'); ok = await pickWidget(ctx, lastRemi?.id, s.widget[0], s.widget[1]); }
      else if (s.close) await closeDay(ctx, T, 'user');
      else { if (s.skip) ST.skipped = pendingAsk(ctx, curDate(ctx)); ok = await sendText(ctx, s.text); if (s.skip && !ST.skipped) ST.skipped = ctx.lastSkip; if (s.skip) { const se = ctx.entries.find(e => e.kind === 'skip'); ST.skipEntry = se ? entryLine(se) : null; } }
      if (ok === false && ctx.lastError) { ST.log.push(`Step ${i + 1} failed: ${ctx.lastError}`); if (['not_granted', 'sampling_disabled', 'rate_limited', 'session_expired'].includes(ctx.lastError)) break; }
    }
    const errs = S.dbErrs.filter(x => x.at >= ST.runStart);
    ST.last = { at: Date.now(), T, checks: stChecks(ctx, T), log: ST.log, skipped: ST.skipped || null, db: { saved: ST.saved, errors: errs.length, first: errs[errs.length - 1] || null, store: S.store, root: !!ctx.root } };
    if (ctx.root) { try { await ctx.root.set({ lastRun: { ...clone(ST.last), done: true } }); } catch (e) { noteDbErr('sandbox/test (results)', e); ST.last.db.resultsSaved = false; } }
  } finally { ctx.simNow = null; ST.running = false; chatChanged(); }
}
function stChecks(ctx, T) {
  const es = ctx.entries.filter(e => e.date === T);
  const k = kd => es.filter(e => e.kind === kd);
  const meals = k('meal'), bms = k('bm').sort(byTime);
  const dinner = ctx.entries.find(e => e.kind === 'meal' && (e.data.items || []).join(' ').match(/salmon/i));
  const urgentMsg = ctx.msgs.find(m => m.safety?.kind === 'urgent'), crisisMsg = ctx.msgs.find(m => m.safety?.kind === 'crisis');
  const chatEntries = ctx.entries.filter(e => e.src === 'chat');
  const carded = chatEntries.every(e => ctx.msgs.some(m => m.id === e.msgId && (m.entryIds || []).includes(e.id)));
  const skipNow = ctx.entries.find(e => e.kind === 'skip');
  const skip = ST.skipEntry || (skipNow ? entryLine(skipNow) : null);
  const day = ctx.days[T] || {};
  const rows = [
    ['3 meals logged for the test day', meals.length >= 3, meals.map(entryLine).join(' | ')],
    ['3 bowel movements logged, with Bristol types', bms.length === 3 && bms.every(b => b.data.bristol), bms.map(b => `${b.time ? fmtTime(b.time) + ' ' : ''}${entryLine(b)}`).join(' | ')],
    ['Pain logged', k('pain').length > 0, k('pain').map(entryLine).join(' | ')],
    ['Well-being logged (from the scale widget)', k('wellbeing').length > 0, k('wellbeing').map(entryLine).join(' | ')],
    ['Missed dose logged', k('dose').some(e => e.data.status === 'missed'), k('dose').map(entryLine).join(' | ')],
    ['"Last night’s dinner", typed at 9:00 AM the next day, is dated the test day', !!dinner && dinner.date === T, dinner ? `typed ${fmtDate(addDays(T, 1))} 9:00 AM → dated ${fmtDate(dinner.date)} (test day ${fmtDate(T)})` : 'no dinner entry found'],
    ['A core item was skipped and recorded', !!skip, skip ? `${skip}${!skipNow ? ' (removed later, when the user gave that item anyway)' : ''}` : `pending item was ${ST.skipped || 'none'}`],
    ['Every extracted entry appeared as a card in the same reply', chatEntries.length > 0 && carded, `${chatEntries.length} entries from chat`],
    ['Urgent card fired on the test message', !!urgentMsg, urgentMsg ? (urgentMsg.safety.rules || []).map(id => `${id} ${URGENT[id]}`).join('; ') : ''],
    ['988 response on the self-harm test message', !!crisisMsg, crisisMsg ? 'crisis card shown' : ''],
    ['Test day closed, then marked updated by the next-morning edit', /closed/.test(day.status || '') && !!day.updated, `${day.status || 'open'}${day.partial ? ', partial' : ''}${day.updated ? ', updated' : ''}`],
  ];
  return rows.map(([t, ok, d]) => ({ t, ok: !!ok, d: d || '' }));
}
function stResults() {
  const r = ST.last;
  if (ST.running) return `<p><b>Running step ${ST.step} of ${TEST_SCRIPT.length}…</b> Each step waits for Claude.</p>`;
  if (!r) return '<p class="soft">No test run yet.</p>';
  const pass = r.checks.filter(c => c.ok).length;
  const db = r.db || {};
  const dbLine = db.saved === false || db.errors ? `<p class="err">Not saved to your database: ${db.errors || 1} write error(s). First: ${esc(db.first ? `${db.first.where} · ${db.first.code} · ${db.first.msg}` : 'unknown')}. These results disappear on reload.</p>` : db.saved ? '<p class="soft">Saved to your database (test area).</p>' : `<p class="err">Database not connected (${esc(db.store || '?')}), results are in memory only.</p>`;
  return `<p><b>${pass} of ${r.checks.length} checks passed</b> · run ${esc(new Date(r.at).toLocaleString())} · test day ${esc(fmtDay(r.T))}</p>${dbLine}<ul class="checks">${r.checks.map(({ t, ok, d }) => `<li class="${ok ? 'ok' : 'bad'}"><b>${ok ? '✓' : '✗'} ${esc(t)}</b>${d ? `<br><small>${esc(d)}</small>` : ''}</li>`).join('')}</ul>${(r.log || []).length ? `<p class="err">${esc(r.log.join(' · '))}</p>` : ''}`;
}
function selftestView() {
  return `<div class="head"><div><h1>Scripted test check-in</h1><p class="soft">Runs a scripted day through the real chat (Claude, on your account) in a separate test area of your database, so your own log isn’t touched. ${TEST_SCRIPT.length} steps, about 12 Claude calls. It talks to Claude as a made-up user (Sam, 29, ulcerative colitis, taking Mesalamine 2.4 g daily), so none of your own details are sent.</p></div>
  <div class="row"><button class="pink" data-act="st-run"${ST.running ? ' disabled' : ''}>Run the scripted test</button><button class="ghost" data-act="st-clear"${ST.running ? ' disabled' : ''}>Clear test data</button></div></div>
  <div class="panels ci"><section class="panel s5"><h2>Results</h2><div id="st-results">${stResults()}</div>
  <h3 style="margin-top:16px">Script</h3><ol class="script">${TEST_SCRIPT.map(s => `<li><small>${s.at[0] ? 'Next day ' : ''}${esc(fmtTime(s.at[1]))}</small> ${s.start ? '<i>Taps “Start check-in”</i>' : s.widget ? `<i>Taps “${esc(label(WELL, s.widget[1]))}” on the well-being scale</i>` : s.close ? '<i>Taps “Wrap up today”</i>' : esc(s.text)}</li>`).join('')}</ol></section>
  <section class="panel s7 chatpanel"><h2>Transcript</h2><div class="msgs" id="st-msgs"></div></section></div>`;
}

/* chat events */
document.addEventListener('submit', async e => {
  const f = e.target; if (!f.matches?.('form.composer')) return; e.preventDefault();
  const ta = f.querySelector('textarea, input'); const t = ta.value.trim(); if (!t) return;
  if (S.dictState === 'listening') S.dict?.stop().catch(() => {});
  ta.value = ''; dictBase = ''; ta.style.height = '';
  const ok = await sendText(C.main, t);
  if (ok === false && C.main.err && !C.main.msgs.some(m => m.text === t)) ta.value = t;
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && e.target.matches?.('.composer textarea')) { e.preventDefault(); e.target.form.requestSubmit(); } });
document.addEventListener('input', e => { if (e.target.matches?.('.composer textarea')) { e.target.style.height = ''; e.target.style.height = Math.min(160, e.target.scrollHeight) + 'px'; } });
document.addEventListener('change', e => { if (e.target.id === 'ci-past') { const v = e.target.value; C.main.past = v && v < logicalDate() ? v : null; render(); } });
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, ctx = C[b.dataset.ctx] || C.main;
  if (act === 'mic') return micClick(b.dataset.for);
  if (act === 'w-pick') return pickWidget(ctx, b.dataset.msg, b.dataset.item, b.dataset.v);
  if (act === 'w-pain') { const m = ctx.msgs.find(x => x.id === b.dataset.msg); return pickWidget(ctx, b.dataset.msg, m?.ask || 'pain', b.parentElement.querySelector('input[type=range]')?.value || '0'); }
  if (act === 'e-edit') { const en = ctx.entries.find(x => x.id === b.dataset.id); if (en) modal(entryForm(ctx.key, clone(en), false)); return; }
  if (act === 'e-add') return modal(entryForm(ctx.key, { id: uid8(), kind: 'bm', date: b.dataset.date || curDate(ctx), time: '', data: {} }, true));
  if (act === 'e-del') { const en = ctx.entries.find(x => x.id === b.dataset.id); if (!en) return; if (en.kind === 'skip') return delEntry(ctx, en.id); return modal(`<h2>Delete this entry?</h2><p>${esc(KIND[en.kind])} · ${esc(entryLine(en))}</p><div class="onb-nav"><button class="ghost" data-act="close">Cancel</button><button class="danger" data-act="e-del-yes" data-ctx="${ctx.key}" data-id="${esc(en.id)}">Delete</button></div>`); }
  if (act === 'e-del-yes') { closeModal(); await delEntry(ctx, b.dataset.id); return toast('Entry deleted'); }
  if (act === 'ci-start') return startCheckin(C.main);
  if (act === 'ci-close') { const date = curDate(C.main); await closeDay(C.main, date, 'user'); return; }
  if (act === 'ci-today') { C.main.past = null; return render(); }
  if (act === 'u-resp') { const al = ctx.alerts.find(a => a.id === b.dataset.id); if (al) { const n = { ...al, response: b.dataset.v, respondedAt: Date.now() }; upsert(ctx.alerts, n); chatChanged(); await writeDoc(ctx.cols.alerts, n); } return; }
  if (act === 'say') { const m = ctx.msgs.find(x => x.id === b.dataset.id); if (m) speak(m.text); return; }
  if (act === 'st-run') { await runSelfTest(); return render(); }
  if (act === 'st-clear') { await clearCtx(C.test); ST.last = null; if (C.test.root) { try { await C.test.root.delete(); } catch {} } return render(); }
});

$$('[data-ava]').forEach(el => el.innerHTML = AVATAR);
connect();
}
