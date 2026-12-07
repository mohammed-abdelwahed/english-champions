import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GRADES, Grade, Unit } from './data';

type Ch =
  | { t: 'mc'; q: string; big?: string; speak?: string; a: string; w: string[] }
  | { t: 'match'; q: string; pairs: [string, string][] }
  | { t: 'spell'; q: string; big: string; word: string; speak: string }
  | { t: 'order'; q: string; words: string[]; sentence: string };

const ar = (s: string | number) => String(s).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function shuffle<T>(a: T[], seed: string): T[] { const r = a.slice(); let h = hash(seed) || 1; for (let i = r.length - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const j = h % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; }
function say(t: string) { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch {} }
let actx: AudioContext | null = null;
function beep(ok: boolean) { try { actx = actx || new AudioContext(); const o = actx.createOscillator(), g = actx.createGain(); o.connect(g); g.connect(actx.destination); o.frequency.value = ok ? 660 : 200; g.gain.value = 0.08; o.start(); o.stop(actx.currentTime + (ok ? 0.15 : 0.25)); } catch {} }

function makeUnit(u: Unit, key: string): Ch[] {
  const ws = u.words; const out: Ch[] = [];
  const pool = (w: string, n = 3) => shuffle(ws.filter((x) => x.w !== w), key + w).slice(0, n);
  const o = shuffle(ws, key);
  out.push({ t: 'mc', q: 'What is this?', big: o[0].e, a: o[0].w, w: pool(o[0].w).map((x) => x.w) });
  out.push({ t: 'mc', q: 'Listen and choose', speak: o[1].w, a: o[1].w, w: pool(o[1].w).map((x) => x.w) });
  out.push({ t: 'match', q: 'Match the words with the pictures', pairs: o.slice(0, 4).map((x) => [x.w, x.e]) });
  out.push({ t: 'mc', q: 'What does this word mean?', big: o[2].w, speak: o[2].w, a: o[2].ar, w: pool(o[2].w, 2).map((x) => x.ar) });
  out.push({ t: 'spell', q: 'Spell the word', big: o[3].e, word: o[3].w.replace(/ /g, ''), speak: o[3].w });
  u.sents.slice(0, 2).forEach((s, i) => out.push({ t: 'mc', q: s.s.replace(s.k, '_____'), a: s.k, w: s.x.slice(0, 2) }));
  out.push({ t: 'order', q: 'Put the words in order', words: u.sents[2].s.split(' '), sentence: u.sents[2].s });
  out.push({ t: 'spell', q: 'Spell the word', big: o[4].e, word: o[4].w.replace(/ /g, ''), speak: o[4].w });
  out.push({ t: 'mc', q: 'Listen and choose', speak: o[5].w, a: o[5].w, w: pool(o[5].w).map((x) => x.w) });
  out.push({ t: 'mc', q: u.sents[2].s.replace(u.sents[2].k, '_____'), a: u.sents[2].k, w: u.sents[2].x.slice(0, 2) });
  return out;
}

function Challenge({ ch, id, onDone }: { ch: Ch; id: string; onDone: (clean: boolean) => void }) {
  const [wrong, setWrong] = useState(0); const [done, setDone] = useState(false); const [msg, setMsg] = useState('');
  const good = () => { beep(true); setDone(true); setMsg(['Great job! 🌟', 'Excellent! 🎉', 'Well done! 👏', 'Super! 🚀'][hash(id) % 4]); };
  const bad = () => { beep(false); setWrong((w) => w + 1); setMsg('Try again 💪'); };
  useEffect(() => { if ('speak' in ch && ch.speak) say(ch.speak); }, [id]);
  let body: React.ReactNode = null;
  if (ch.t === 'mc') {
    const opts = shuffle([ch.a, ...ch.w], id);
    body = <>
      {ch.big && <div className="big">{ch.big}</div>}
      {ch.speak && <button className="btn ghost" onClick={() => say(ch.speak!)}>🔊 Listen</button>}
      <div className="opts">{opts.map((o) => <button key={o} disabled={done} className="opt" onClick={() => (o === ch.a ? good() : bad())}>{o}</button>)}</div></>;
  } else if (ch.t === 'match') body = <Match ch={ch} id={id} good={good} bad={bad} done={done} />;
  else if (ch.t === 'spell') body = <Spell ch={ch} id={id} good={good} bad={bad} done={done} />;
  else body = <Order ch={ch} id={id} good={good} bad={bad} done={done} />;
  return <div className="chal"><h3 className="q">{ch.q}</h3>{body}<p className="msg" role="status">{msg}</p>
    {done && <button className="btn" onClick={() => onDone(wrong === 0)}>Next ➜</button>}</div>;
}
function Match({ ch, id, good, bad, done }: any) {
  const L = useMemo(() => shuffle(ch.pairs.map((p: any) => p[0]), id + 'l'), [id]);
  const R = useMemo(() => shuffle(ch.pairs.map((p: any) => p[1]), id + 'r'), [id]);
  const [sel, setSel] = useState<string | null>(null); const [ok, setOk] = useState<string[]>([]);
  const pick = (r: string) => { if (!sel) return; const p = ch.pairs.find((x: any) => x[0] === sel); if (p[1] === r) { const n = [...ok, sel]; setOk(n); setSel(null); beep(true); if (n.length === ch.pairs.length) good(); } else { bad(); setSel(null); } };
  return <div className="match"><div>{L.map((l: string) => <button key={l} disabled={ok.includes(l)} className={'opt' + (sel === l ? ' sel' : '') + (ok.includes(l) ? ' ok' : '')} onClick={() => { setSel(l); say(l); }}>{l}</button>)}</div>
    <div>{R.map((r: string) => { const used = ok.some((l) => ch.pairs.find((x: any) => x[0] === l)[1] === r); return <button key={r} disabled={used || done} className={'opt emo' + (used ? ' ok' : '')} onClick={() => pick(r)}>{r}</button>; })}</div></div>;
}
function Spell({ ch, id, good, bad, done }: any) {
  const letters = useMemo(() => shuffle(ch.word.split('').map((c: string, i: number) => c + '|' + i), id), [id]);
  const [got, setGot] = useState<string[]>([]);
  const tap = (x: string) => { if (done || got.includes(x)) return; const n = [...got, x]; const s = n.map((y) => y.split('|')[0]).join('');
    if (!ch.word.toLowerCase().startsWith(s.toLowerCase())) { bad(); return; } setGot(n); beep(true); if (s.length === ch.word.length) good(); };
  return <><div className="big">{ch.big}</div><button className="btn ghost" onClick={() => say(ch.speak)}>🔊 Listen</button>
    <div className="slots">{ch.word.split('').map((_: string, i: number) => <span key={i} className="slot">{got[i]?.split('|')[0] || ''}</span>)}</div>
    <div className="opts row">{letters.map((x: string) => <button key={x} disabled={got.includes(x) || done} className="opt letter" onClick={() => tap(x)}>{x.split('|')[0]}</button>)}</div>
    {!done && got.length > 0 && <button className="btn ghost" onClick={() => setGot([])}>↺ Reset</button>}</>;
}
function Order({ ch, id, good, bad, done }: any) {
  const items = useMemo(() => shuffle(ch.words.map((w: string, i: number) => w + '|' + i), id), [id]);
  const [got, setGot] = useState<string[]>([]);
  const tap = (x: string) => { if (done || got.includes(x)) return; const n = [...got, x]; const s = n.map((y) => y.split('|')[0]).join(' ');
    if (!ch.sentence.startsWith(s)) { bad(); return; } setGot(n); beep(true); if (n.length === ch.words.length) { good(); say(ch.sentence); } };
  return <><div className="slots sent">{got.map((x) => <span key={x} className="slot w">{x.split('|')[0]}</span>)}{!got.length && <span className="ph">Tap the words…</span>}</div>
    <div className="opts row">{items.map((x: string) => <button key={x} disabled={got.includes(x) || done} className="opt" onClick={() => tap(x)}>{x.split('|')[0]}</button>)}</div>
    {!done && got.length > 0 && <button className="btn ghost" onClick={() => setGot([])}>↺ Reset</button>}</>;
}

interface Student { name: string; klass: string; school: string; grade: string }
interface Prog { [gradeUnit: string]: number } // stars 1-3
const KEY = 'yasmin-english-v1';
const stars = (n: number, max = 3) => '★'.repeat(n) + '☆'.repeat(max - n);

export function App() {
  const [st, setSt] = useState<Student | null>(null); const [prog, setProg] = useState<Prog>({});
  const [unit, setUnit] = useState<number | null>(null); const [view, setView] = useState<'home' | 'cert'>('home');
  const [form, setForm] = useState({ name: '', klass: '', school: '', grade: '' });
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) { setSt(s.st); setProg(s.prog || {}); } } catch {} }, []);
  const save = (s: Student | null, p: Prog) => { try { localStorage.setItem(KEY, JSON.stringify({ st: s, prog: p })); } catch {} };
  const grade = st ? GRADES.find((g) => g.id === st.grade)! : null;
  return <div className="shell"><header className="top"><div className="brand">🎓 English Champions</div><div className="by">with Miss Yasmin Gomaa · ميس ياسمين جمعة</div></header>
    <main>
      {!st && <Start form={form} setForm={setForm} onGo={() => { const s = { ...form }; setSt(s); save(s, prog); }} />}
      {st && grade && unit === null && view === 'home' && <Map st={st} grade={grade} prog={prog} onUnit={setUnit} onCert={() => setView('cert')}
        onSwitch={() => { setSt(null); setUnit(null); save(null, prog); }} />}
      {st && grade && unit === null && view === 'cert' && <Cert st={st} grade={grade} prog={prog} onBack={() => setView('home')} />}
      {st && grade && unit !== null && <Play grade={grade} idx={unit} onExit={() => setUnit(null)} onFinish={(s) => { const k = grade.id + ':' + unit; const p = { ...prog, [k]: Math.max(prog[k] || 0, s) }; setProg(p); save(st, p); setUnit(null); }} />}
    </main>
    <footer className="foot">Made for students with love · Miss Yasmin Gomaa · ميس ياسمين جمعة</footer></div>;
}
function Start({ form, setForm, onGo }: any) {
  const ready = form.name.trim() && form.grade;
  return <section className="card"><h1>Welcome, little champion! 👋</h1><p className="sub">أهلًا بك! اختر صفك وأدخل بياناتك لتبدأ الرحلة.</p>
    <label>Student name · اسم الطالب<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
    <label>Class · الفصل<input value={form.klass} onChange={(e) => setForm({ ...form, klass: e.target.value })} placeholder="e.g. 4/A" /></label>
    <label>School · المدرسة<input value={form.school} onChange={(e) => setForm({ ...form, school: e.target.value })} placeholder="School name" /></label>
    <h2>Choose your grade · اختر الصف</h2>
    {['Primary', 'Preparatory'].map((stg) => <div key={stg}><h4 className="stg">{stg === 'Primary' ? 'Primary · المرحلة الابتدائية' : 'Preparatory · المرحلة الإعدادية'}</h4>
      <div className="grades">{GRADES.filter((g) => g.stage === stg).map((g) => <button key={g.id} className={'grade' + (form.grade === g.id ? ' on' : '') + (g.ready ? '' : ' soon')} onClick={() => setForm({ ...form, grade: g.id })}>
        <b>{g.name}</b><small>{g.ar}</small>{!g.ready && <em>Coming soon · قريبًا</em>}</button>)}</div></div>)}
    <button className="btn big-btn" disabled={!ready} onClick={onGo}>Start the adventure 🚀</button></section>;
}
function Map({ st, grade, prog, onUnit, onCert, onSwitch }: any) {
  const total = grade.units.length; const done = grade.units.filter((_: any, i: number) => prog[grade.id + ':' + i]).length;
  const sum = grade.units.reduce((a: number, _: any, i: number) => a + (prog[grade.id + ':' + i] || 0), 0);
  return <section><div className="card hello"><div><h2>Hi {st.name}! 🌟</h2><p>{grade.name} · {grade.ar}{st.klass ? ' · ' + st.klass : ''}</p></div>
    <div className="score"><b>{sum}</b> ★<br /><small>{done}/{total} units</small></div></div>
    {!grade.ready ? <div className="card"><h3>This grade is coming soon ⏳</h3><p>هذا الصف قيد الإعداد وسيُضاف قريبًا. اختر صفًا آخر الآن.</p></div> :
      <div className="units">{grade.units.map((u: Unit, i: number) => { const s = prog[grade.id + ':' + i] || 0; const open = i === 0 || prog[grade.id + ':' + (i - 1)] || new URLSearchParams(location.search).has('preview');
        return <button key={i} disabled={!open} className={'unit' + (s ? ' done' : '') + (open ? '' : ' lock')} onClick={() => onUnit(i)}>
          <span className="ue">{open ? u.emoji : '🔒'}</span><span className="un">Unit {i + 1}</span><b>{u.title}</b><small>{u.ar}</small><span className="st">{stars(s)}</span></button>; })}</div>}
    <div className="actions">{grade.ready && done === total && <button className="btn" onClick={onCert}>🏆 Get my certificate</button>}
      <button className="btn ghost" onClick={onSwitch}>Change student / grade · تغيير</button></div></section>;
}
function Play({ grade, idx, onExit, onFinish }: any) {
  const u: Unit = grade.units[idx]; const chs = useMemo(() => makeUnit(u, grade.id + idx), [grade, idx]);
  const [i, setI] = useState(-1); const [clean, setClean] = useState(0);
  if (i === -1) return <section className="card"><h2>{u.emoji} Unit {idx + 1}: {u.title}</h2><p className="sub">{u.ar}</p>
    <h3>New words · كلمات جديدة</h3><div className="vocab">{u.words.map((w) => <button key={w.w} className="vw" onClick={() => say(w.w)}><span>{w.e}</span><b>{w.w}</b><small>{w.ar}</small></button>)}</div>
    <p className="sub">Tap a word to hear it 🔊</p><button className="btn big-btn" onClick={() => setI(0)}>Let's play! ▶</button><button className="btn ghost" onClick={onExit}>Back</button></section>;
  if (i >= chs.length) { const s = clean >= chs.length - 1 ? 3 : clean >= chs.length * 0.7 ? 2 : 1; return <section className="card center"><div className="trophy">🏆</div><h2>Unit complete!</h2><div className="bigstars">{stars(s)}</div><p>{clean} / {chs.length} perfect answers</p>
    <button className="btn big-btn" onClick={() => onFinish(s)}>Continue ➜</button></section>; }
  return <section className="card"><div className="bar"><i style={{ width: (i / chs.length) * 100 + '%' }} /></div><p className="sub">{i + 1} / {chs.length}</p>
    <Challenge key={grade.id + idx + i} id={grade.id + idx + i} ch={chs[i]} onDone={(c) => { if (c) setClean((x) => x + 1); setI(i + 1); }} /></section>;
}
function Cert({ st, grade, prog, onBack }: any) {
  const sum = grade.units.reduce((a: number, _: any, i: number) => a + (prog[grade.id + ':' + i] || 0), 0);
  return <section><div className="cert"><div className="cb">🏅</div><h1>Certificate of Achievement</h1><p>شهادة تقدير</p><p>This certificate is proudly awarded to</p><h2>{st.name}</h2>
    <p>{grade.name} · {grade.ar}{st.klass ? ' · ' + st.klass : ''}{st.school ? ' · ' + st.school : ''}</p><p>for completing all {grade.units.length} units with <b>{sum}</b> stars ⭐</p>
    <p className="sig">Miss Yasmin Gomaa · ميس ياسمين جمعة</p></div>
    <div className="actions"><button className="btn" onClick={() => window.print()}>🖨 Print</button><button className="btn ghost" onClick={onBack}>Back</button></div></section>;
}
