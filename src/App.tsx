import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GRADES, Grade, Unit, Word } from './data';

type Ch =
  | { t: 'mc'; q: string; big?: string; speak?: string; a: string; w: string[]; ws: string[] }
  | { t: 'match'; q: string; pairs: [string, string][]; ws: string[] }
  | { t: 'spell'; q: string; big: string; word: string; speak: string; ws: string[] }
  | { t: 'order'; q: string; words: string[]; sentence: string; ws: string[] }
  | { t: 'memory'; q: string; pairs: [string, string][]; ws: string[] }
  | { t: 'catch'; q: string; rounds: { say: string; a: string; opts: string[] }[]; ws: string[] };

const GUIDES: Record<string, { n: string; e: string; world: string; wa: string; color: string }> = {
  p1: { n: 'Leo', e: '🦁', world: 'The Magic Garden', wa: 'الحديقة السحرية', color: '#ffb020' },
  p2: { n: 'Mimi', e: '🐰', world: 'Rainbow Village', wa: 'قرية قوس قزح', color: '#ff7ab6' },
  p3: { n: 'Zizi', e: '🦊', world: 'The Sky Train', wa: 'قطار السماء', color: '#ff8a3d' },
  p4: { n: 'Kiko', e: '🐵', world: 'The Treasure Island', wa: 'جزيرة الكنز', color: '#27b36a' },
  p5: { n: 'Captain Sara', e: '🧭', world: 'Explorer Camp', wa: 'معسكر المستكشفين', color: '#2a9df4' },
  p6: { n: 'Pharaoh Pip', e: '🐪', world: 'Mission Egypt', wa: 'مهمة مصر', color: '#d9902f' },
  r1: { n: 'Professor Owl', e: '🦉', world: 'Space Academy', wa: 'أكاديمية الفضاء', color: '#6a5cff' },
  r2: { n: 'Professor Owl', e: '🦉', world: 'Space Academy', wa: 'أكاديمية الفضاء', color: '#6a5cff' },
  r3: { n: 'Professor Owl', e: '🦉', world: 'Space Academy', wa: 'أكاديمية الفضاء', color: '#6a5cff' },
};
const GOOD = ['Great job!', 'Excellent!', 'Well done!', 'Super!', 'Amazing!', 'You are a star!', 'Perfect!'];
const TRY = ['Almost! Try again.', 'You can do it!', 'Think again.', 'Listen carefully.', 'Nearly there!'];

function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function shuffle<T>(a: T[], seed: string): T[] { const r = a.slice(); let h = hash(seed) || 1; for (let i = r.length - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const j = h % (i + 1); [r[i], r[j]] = [r[j], r[i]]; } return r; }
function say(t: string) { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch {} }
let actx: AudioContext | null = null;
function tone(freqs: number[], dur = 0.12, type: OscillatorType = 'sine') {
  try { actx = actx || new AudioContext(); freqs.forEach((f, i) => { const o = actx!.createOscillator(), g = actx!.createGain(); o.type = type; o.connect(g); g.connect(actx!.destination); o.frequency.value = f; const t0 = actx!.currentTime + i * dur; g.gain.setValueAtTime(0.09, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + dur * 1.6); o.start(t0); o.stop(t0 + dur * 1.7); }); } catch {}
}
const sfx = { ok: () => tone([660, 880], 0.09), no: () => tone([220, 180], 0.12, 'triangle'), tap: () => tone([520], 0.05), win: () => tone([523, 659, 784, 1047], 0.12), flip: () => tone([400], 0.04) };
const W2 = (w: Word) => w.w;

function makeUnit(u: Unit, key: string): Ch[] {
  const ws = u.words; const out: Ch[] = [];
  const pool = (w: string, n = 3) => shuffle(ws.filter((x) => x.w !== w), key + w).slice(0, n);
  const o = shuffle(ws, key);
  const sp = o.filter((x) => !x.w.includes(' ') && x.w.length <= 9); const s1 = sp[0] || o[3], s2 = sp[1] || o[4];
  out.push({ t: 'mc', q: 'What is this?', big: o[0].e, a: o[0].w, w: pool(o[0].w).map(W2), ws: [o[0].w] });
  out.push({ t: 'mc', q: 'Listen and choose', speak: o[1].w, a: o[1].w, w: pool(o[1].w).map(W2), ws: [o[1].w] });
  out.push({ t: 'memory', q: 'Memory cards: find the pairs', pairs: o.slice(0, 4).map((x) => [x.w, x.e]), ws: o.slice(0, 4).map(W2) });
  out.push({ t: 'match', q: 'Match the words with the pictures', pairs: o.slice(2, 6).map((x) => [x.w, x.e]), ws: o.slice(2, 6).map(W2) });
  out.push({ t: 'mc', q: 'What does this word mean?', big: o[2].w, speak: o[2].w, a: o[2].ar, w: pool(o[2].w, 2).map((x) => x.ar), ws: [o[2].w] });
  out.push({ t: 'spell', q: 'Spell the word', big: s1.e, word: s1.w, speak: s1.w, ws: [s1.w] });
  const s = u.sents;
  out.push({ t: 'mc', q: s[0].s.replace(s[0].k, '_____'), a: s[0].k, w: s[0].x.slice(0, 2), ws: [] });
  out.push({ t: 'catch', q: 'Speed round: listen and tap the picture!', rounds: shuffle(ws, key + 'c').slice(0, 5).map((x) => ({ say: x.w, a: x.e, opts: shuffle([x.e, ...pool(x.w, 3).map((y) => y.e)], key + x.w + 'o') })), ws: [] });
  out.push({ t: 'order', q: 'Build the sentence', words: s[2].s.split(' '), sentence: s[2].s, ws: [] });
  out.push({ t: 'spell', q: 'Spell the word', big: s2.e, word: s2.w, speak: s2.w, ws: [s2.w] });
  out.push({ t: 'mc', q: s[1].s.replace(s[1].k, '_____'), a: s[1].k, w: s[1].x.slice(0, 2), ws: [] });
  out.push({ t: 'mc', q: 'BOSS: Listen and choose', speak: o[5].w, a: o[5].w, w: pool(o[5].w).map(W2), ws: [o[5].w] });
  return out;
}
function makeReview(missed: Word[], key: string): Ch[] {
  const out: Ch[] = []; const all = missed.length >= 4 ? missed : missed;
  shuffle(all, key).slice(0, 8).forEach((w, i) => {
    const others = shuffle(all.filter((x) => x.w !== w.w), key + w.w).slice(0, 3);
    const fall = ['cat', 'sun', 'book', 'tree', 'ball'].filter((x) => x !== w.w);
    const opts = others.map(W2).concat(fall).slice(0, 3);
    if (i % 2 === 0) out.push({ t: 'mc', q: 'Review: what is this?', big: w.e, a: w.w, w: opts, ws: [w.w] });
    else if (!w.w.includes(' ') && w.w.length <= 9) out.push({ t: 'spell', q: 'Review: spell the word', big: w.e, word: w.w, speak: w.w, ws: [w.w] });
    else out.push({ t: 'mc', q: 'Review: listen and choose', speak: w.w, a: w.w, w: opts, ws: [w.w] });
  });
  return out;
}

function Confetti() { const bits = useMemo(() => Array.from({ length: 36 }, (_, i) => ({ l: (i * 29) % 100, d: (i % 9) * 0.15, e: ['🎉', '⭐', '✨', '🎈', '🌟'][i % 5] })), []); return <div className="confetti" aria-hidden="true">{bits.map((b, i) => <span key={i} style={{ left: b.l + '%', animationDelay: b.d + 's' }}>{b.e}</span>)}</div>; }
function Guide({ g, msg, mood }: { g: { n: string; e: string }; msg: string; mood: string }) { return <div className={'guide ' + mood}><span className="gem">{g.e}</span><span className="bub"><b>{g.n}:</b> {msg}</span></div>; }

interface CP { ch: Ch; id: string; g: any; onDone: (clean: boolean) => void; onMiss: (ws: string[]) => void; onStreak: (ok: boolean) => void }
function Challenge({ ch, id, g, onDone, onMiss, onStreak }: CP) {
  const [wrong, setWrong] = useState(0); const [done, setDone] = useState(false); const [msg, setMsg] = useState('Ready? Let\'s go!'); const [mood, setMood] = useState('');
  const good = () => { sfx.ok(); setDone(true); setMood('cheer'); setMsg(GOOD[hash(id) % GOOD.length]); if (wrong === 0) onStreak(true); };
  const bad = () => { sfx.no(); setWrong((w) => w + 1); setMood('think'); setMsg(TRY[(hash(id) + wrong) % TRY.length]); onStreak(false); if (wrong === 0) onMiss(ch.ws); };
  useEffect(() => { if ('speak' in ch && ch.speak) say(ch.speak); }, [id]);
  const props = { ch: ch as any, id, good, bad, done };
  let body: React.ReactNode;
  if (ch.t === 'mc') { const opts = shuffle([ch.a, ...ch.w], id); body = <>
    {ch.big && <div className="big pop">{ch.big}</div>}
    {ch.speak && <button className="btn ghost" onClick={() => say(ch.speak!)}>🔊 Listen again</button>}
    <div className="opts">{opts.map((o) => <button key={o} disabled={done} className="opt" data-ok={o === ch.a ? '1' : '0'} onClick={() => (o === ch.a ? good() : bad())}>{o}</button>)}</div></>; }
  else if (ch.t === 'match') body = <Match {...props} />;
  else if (ch.t === 'spell') body = <Spell {...props} />;
  else if (ch.t === 'memory') body = <Memory {...props} />;
  else if (ch.t === 'catch') body = <Catch {...props} />;
  else body = <Order {...props} />;
  return <div className="chal"><h3 className="q">{ch.q}</h3>{body}<Guide g={g} msg={msg} mood={mood} />
    {done && <button className="btn next" onClick={() => onDone(wrong === 0)}>Next ➜</button>}</div>;
}
function Match({ ch, id, good, bad, done }: any) {
  const L = useMemo(() => shuffle(ch.pairs.map((p: any) => p[0]), id + 'l'), [id]);
  const R = useMemo(() => shuffle(ch.pairs.map((p: any) => p[1]), id + 'r'), [id]);
  const [sel, setSel] = useState<string | null>(null); const [ok, setOk] = useState<string[]>([]);
  const pick = (r: string) => { if (!sel) return; const p = ch.pairs.find((x: any) => x[0] === sel); if (p[1] === r) { const n = [...ok, sel]; setOk(n); setSel(null); sfx.ok(); if (n.length === ch.pairs.length) good(); } else { bad(); setSel(null); } };
  return <div className="match"><div>{L.map((l: string) => <button key={l} disabled={ok.includes(l)} className={'opt' + (sel === l ? ' sel' : '') + (ok.includes(l) ? ' ok' : '')} onClick={() => { setSel(l); say(l); }}>{l}</button>)}</div>
    <div>{R.map((r: string) => { const used = ok.some((l) => ch.pairs.find((x: any) => x[0] === l)[1] === r); return <button key={r} disabled={used || done} className={'opt emo' + (used ? ' ok' : '')} onClick={() => pick(r)}>{r}</button>; })}</div></div>;
}
function Spell({ ch, id, good, bad, done }: any) {
  const letters = useMemo(() => shuffle(ch.word.split('').map((c: string, i: number) => c + '|' + i), id), [id]);
  const [got, setGot] = useState<string[]>([]);
  const tap = (x: string) => { if (done || got.includes(x)) return; const n = [...got, x]; const s = n.map((y) => y.split('|')[0]).join('');
    if (!ch.word.toLowerCase().startsWith(s.toLowerCase())) { bad(); return; } sfx.tap(); setGot(n); if (s.length === ch.word.length) { good(); say(ch.speak); } };
  return <><div className="big pop">{ch.big}</div><button className="btn ghost" onClick={() => say(ch.speak)}>🔊 Listen</button>
    <div className="slots">{ch.word.split('').map((_: string, i: number) => <span key={i} className="slot">{got[i]?.split('|')[0] || ''}</span>)}</div>
    <div className="opts row">{letters.map((x: string) => <button key={x} disabled={got.includes(x) || done} className="opt letter" onClick={() => tap(x)}>{x.split('|')[0]}</button>)}</div>
    {!done && got.length > 0 && <button className="btn ghost" onClick={() => setGot([])}>↺ Reset</button>}</>;
}
function Order({ ch, id, good, bad, done }: any) {
  const items = useMemo(() => shuffle(ch.words.map((w: string, i: number) => w + '|' + i), id), [id]);
  const [got, setGot] = useState<string[]>([]);
  const tap = (x: string) => { if (done || got.includes(x)) return; const n = [...got, x]; const s = n.map((y) => y.split('|')[0]).join(' ');
    if (!ch.sentence.startsWith(s)) { bad(); return; } sfx.tap(); setGot(n); if (n.length === ch.words.length) { good(); say(ch.sentence); } };
  return <><div className="slots sent">{got.map((x) => <span key={x} className="slot w">{x.split('|')[0]}</span>)}{!got.length && <span className="ph">Tap the words in order…</span>}</div>
    <div className="opts row">{items.map((x: string) => <button key={x} disabled={got.includes(x) || done} className="opt" onClick={() => tap(x)}>{x.split('|')[0]}</button>)}</div>
    {!done && got.length > 0 && <button className="btn ghost" onClick={() => setGot([])}>↺ Reset</button>}</>;
}
function Memory({ ch, id, good, bad, done }: any) {
  const cards = useMemo(() => shuffle(ch.pairs.flatMap((p: any) => [{ k: p[0], v: p[0], t: 'w' }, { k: p[0], v: p[1], t: 'e' }]).map((c: any, i: number) => ({ ...c, i })), id), [id]);
  const [open, setOpen] = useState<number[]>([]); const [found, setFound] = useState<string[]>([]); const lock = useRef(false);
  const flip = (c: any) => { if (lock.current || found.includes(c.k) || open.includes(c.i) || done) return; sfx.flip(); if (c.t === 'w') say(c.v); const n = [...open, c.i]; setOpen(n);
    if (n.length === 2) { const [a, b] = n.map((i) => cards.find((x: any) => x.i === i)); if (a.k === b.k && a.t !== b.t) { sfx.ok(); const f = [...found, a.k]; setFound(f); setOpen([]); if (f.length === ch.pairs.length) good(); } else { lock.current = true; bad(); setTimeout(() => { setOpen([]); lock.current = false; }, 800); } } };
  return <div className="mem">{cards.map((c: any) => { const up = open.includes(c.i) || found.includes(c.k); return <button key={c.i} data-k={c.k} data-t={c.t} className={'mcard' + (up ? ' up' : '') + (found.includes(c.k) ? ' ok' : '')} onClick={() => flip(c)}>{up ? <span className={c.t === 'e' ? 'me' : 'mw'}>{c.v}</span> : <span className="mq">❓</span>}</button>; })}</div>;
}
function Catch({ ch, id, good, bad, done }: any) {
  const [r, setR] = useState(0); const [t, setT] = useState(100); const [score, setScore] = useState(0);
  const cur = ch.rounds[r];
  useEffect(() => { if (done || !cur) return; say(cur.say); setT(100); const iv = setInterval(() => setT((x) => Math.max(0, x - 2.5)), 150); return () => clearInterval(iv); }, [r]);
  useEffect(() => { if (t === 0 && cur && !done) { bad(); setR((x) => x); setT(100); } }, [t]);
  const tap = (o: string) => { if (done) return; if (o === cur.a) { sfx.ok(); setScore(score + 1); if (r + 1 >= ch.rounds.length) good(); else setR(r + 1); } else bad(); };
  if (!cur) return null;
  return <><div className="timer"><i style={{ width: t + '%' }} /></div><p className="sub center">{r + 1} / {ch.rounds.length} · ⭐ {score}</p>
    <button className="btn ghost" onClick={() => say(cur.say)}>🔊 Listen again</button>
    <div className="opts three">{cur.opts.map((o: string) => <button key={o} disabled={done} data-ok={o === cur.a ? '1' : '0'} className="opt emo" onClick={() => tap(o)}>{o}</button>)}</div></>;
}

interface Student { name: string; grade: string }
interface Save { st: Student | null; prog: Record<string, number>; missed: Record<string, Word[]>; best: number; reviews: number }
const KEY = 'yasmin-english-v2';
const stars = (n: number, max = 3) => '★'.repeat(n) + '☆'.repeat(max - n);

export function App() {
  const [sv, setSv] = useState<Save>({ st: null, prog: {}, missed: {}, best: 0, reviews: 0 });
  const [screen, setScreen] = useState<{ k: 'home' } | { k: 'cert' } | { k: 'play'; idx: number } | { k: 'review' } | { k: 'badges' }>({ k: 'home' });
  const [form, setForm] = useState({ name: '', grade: '' });
  useEffect(() => { try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) setSv({ st: null, prog: {}, missed: {}, best: 0, reviews: 0, ...s }); } catch {} }, []);
  const update = (n: Save) => { setSv(n); try { localStorage.setItem(KEY, JSON.stringify(n)); } catch {} };
  const st = sv.st; const grade = st ? GRADES.find((g) => g.id === st.grade)! : null;
  const g = grade ? GUIDES[grade.id] : null;
  return <div className="shell" style={g ? ({ '--c': g.color } as any) : undefined}><header className="top"><div className="brand">🎓 English Champions</div><div className="by">with Miss Yasmin Gomaa · ميس ياسمين جمعة</div></header>
    <main>
      {!st && <Start form={form} setForm={setForm} onGo={() => update({ ...sv, st: { ...form } })} />}
      {st && grade && g && screen.k === 'home' && <Map sv={sv} grade={grade} g={g} onUnit={(i: number) => setScreen({ k: 'play', idx: i })} onCert={() => setScreen({ k: 'cert' })} onReview={() => setScreen({ k: 'review' })} onBadges={() => setScreen({ k: 'badges' })} onSwitch={() => update({ ...sv, st: null })} />}
      {st && grade && screen.k === 'cert' && <Cert st={st} grade={grade} prog={sv.prog} onBack={() => setScreen({ k: 'home' })} />}
      {st && grade && screen.k === 'badges' && <Badges sv={sv} grade={grade} onBack={() => setScreen({ k: 'home' })} />}
      {st && grade && g && screen.k === 'play' && <Play key={'u' + screen.idx} sv={sv} grade={grade} g={g} idx={screen.idx} update={update} onExit={() => setScreen({ k: 'home' })} />}
      {st && grade && g && screen.k === 'review' && <Play key="rev" sv={sv} grade={grade} g={g} idx={-1} update={update} onExit={() => setScreen({ k: 'home' })} />}
    </main>
    <footer className="foot">Made for students with love · Miss Yasmin Gomaa · ميس ياسمين جمعة</footer></div>;
}
function Start({ form, setForm, onGo }: any) {
  const ready = form.name.trim() && form.grade;
  return <section className="card"><div className="hero"><span className="h1">🦁</span><span className="h2">🐰</span><span className="h3">🦉</span></div><h1>Welcome, little champion! 👋</h1><p className="sub">أهلًا بك! اكتب اسمك واختر صفك لتبدأ الرحلة.</p>
    <label>Your name · اسمك<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
    <h2>Choose your grade · اختر صفك</h2>
    {['Primary', 'Preparatory'].map((stg) => <div key={stg}><h4 className="stg">{stg === 'Primary' ? 'Primary · المرحلة الابتدائية' : 'Preparatory · المرحلة الإعدادية'}</h4>
      <div className="grades">{GRADES.filter((x) => x.stage === stg).map((x) => <button key={x.id} className={'grade' + (form.grade === x.id ? ' on' : '')} onClick={() => setForm({ ...form, grade: x.id })}>
        <span className="ge">{GUIDES[x.id].e}</span><b>{x.name}</b><small>{x.ar}</small></button>)}</div></div>)}
    <button className="btn big-btn" disabled={!ready} onClick={onGo}>Start the adventure 🚀</button></section>;
}
function Map({ sv, grade, g, onUnit, onCert, onReview, onBadges, onSwitch }: any) {
  const { st, prog, missed } = sv; const total = grade.units.length; const done = grade.units.filter((_: any, i: number) => prog[grade.id + ':' + i]).length;
  const sum = grade.units.reduce((a: number, _: any, i: number) => a + (prog[grade.id + ':' + i] || 0), 0); const miss = (missed[grade.id] || []).length;
  const preview = new URLSearchParams(location.search).has('preview');
  return <section><div className="card hello"><div className="gbig">{g.e}</div><div><h2>Hi {st.name}! 🌟</h2><p><b>{g.world}</b> · {g.wa}<br />{grade.name} · {grade.ar}</p><p className="sub">{g.n} is your guide. Follow the path, learn new words, then play!</p></div>
    <div className="score"><b>{sum}</b> ★<br /><small>{done}/{total}</small></div></div>
    <div className="path">{grade.units.map((u: Unit, i: number) => { const s = prog[grade.id + ':' + i] || 0; const open = i === 0 || prog[grade.id + ':' + (i - 1)] || preview;
      return <button key={i} disabled={!open} className={'unit' + (s ? ' done' : '') + (open ? '' : ' lock') + (open && !s ? ' now' : '')} onClick={() => onUnit(i)}>
        <span className="ue">{open ? u.emoji : '🔒'}</span><span className="un">Station {i + 1}</span><b>{u.title}</b><small>{u.ar}</small><span className="st">{stars(s)}</span></button>; })}</div>
    <div className="actions">
      <button className="btn" disabled={miss < 1} onClick={onReview}>🧠 Review my tricky words {miss ? '(' + miss + ')' : ''}</button>
      <button className="btn" onClick={onBadges}>🏅 My badges</button>
      {done === total && <button className="btn gold" onClick={onCert}>🏆 My certificate</button>}
      <button className="btn ghost" onClick={onSwitch}>Change student / grade · تغيير</button></div></section>;
}
function Lesson({ u, g, grade, onDone }: any) {
  const [i, setI] = useState(0); const n = u.words.length;
  const w: Word | undefined = u.words[i]; const sent = w ? u.sents.find((s: any) => s.s.toLowerCase().includes(w.w.toLowerCase())) : null;
  useEffect(() => { if (w) say(w.w); else say(u.sents[0].s); }, [i]);
  const intro = i === 0 ? `Hi! I am ${g.n}. Today we learn ${u.title}. Tap each card!` : i < n ? 'Listen, repeat and remember the picture!' : 'Now look at the pattern. Can you spot the missing word?';
  return <section className="card lesson"><div className="dots">{Array.from({ length: n + 1 }, (_, k) => <i key={k} className={k <= i ? 'on' : ''} />)}</div>
    <Guide g={g} msg={intro} mood="" />
    {w ? <div className="lcard" key={i}><div className="big bounce">{w.e}</div><h2 className="lw">{w.w}</h2><p className="la">{w.ar}</p>
      <button className="btn ghost" onClick={() => say(w.w)}>🔊 Say it</button>
      {sent && <p className="ex">“{sent.s.split(new RegExp('(' + sent.k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')')).map((p: string, k: number) => p === sent.k ? <mark key={k}>{p}</mark> : p)}”</p>}</div>
      : <div className="lcard"><h3>Pattern time! ✨</h3>{u.sents.map((s: any, k: number) => <p key={k} className="ex" onClick={() => say(s.s)}>🔊 {s.s.split(new RegExp('(' + s.k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')')).map((p: string, j: number) => p === s.k ? <mark key={j}>{p}</mark> : p)}</p>)}
        <p className="sub">The coloured word is the one you will practise. Tap a sentence to hear it.</p></div>}
    <div className="nav">{i > 0 && <button className="btn ghost" onClick={() => setI(i - 1)}>⬅ Back</button>}
      {i < n ? <button className="btn" onClick={() => setI(i + 1)}>Next ➜</button> : <button className="btn big-btn" onClick={onDone}>Let's play! ▶</button>}
      {i < n && <button className="btn ghost" onClick={onDone}>Skip to game</button>}</div></section>;
}
function Play({ sv, grade, g, idx, update, onExit }: any) {
  const review = idx < 0; const u: Unit | null = review ? null : grade.units[idx];
  const miss: Word[] = sv.missed[grade.id] || [];
  const chs: Ch[] = useMemo(() => (review ? makeReview(miss, 'rev' + miss.length) : makeUnit(u!, grade.id + idx)), []);
  const [phase, setPhase] = useState<'lesson' | 'play' | 'end'>(review ? 'play' : 'lesson'); const [i, setI] = useState(0); const [clean, setClean] = useState(0);
  const missedNow = useRef<string[]>([]); const streak = useRef(0); const best = useRef(sv.best);
  const allWords: Word[] = grade.units.flatMap((x: Unit) => x.words);
  const onMiss = (ws: string[]) => ws.forEach((w) => { if (!missedNow.current.includes(w)) missedNow.current.push(w); });
  const onStreak = (ok: boolean) => { streak.current = ok ? streak.current + 1 : 0; if (streak.current > best.current) best.current = streak.current; };
  const ended = phase === 'end' || i >= chs.length;
  useEffect(() => { if (ended) sfx.win(); }, [ended]);
  if (review && !chs.length) return <section className="card center"><h2>No tricky words right now 🎉</h2><button className="btn" onClick={onExit}>Back</button></section>;
  if (phase === 'lesson') return <><Lesson u={u} g={g} grade={grade} onDone={() => setPhase('play')} /><button className="btn ghost" onClick={onExit}>Back to map</button></>;
  if (phase === 'end' || i >= chs.length) {
    const s = clean >= chs.length - 1 ? 3 : clean >= chs.length * 0.7 ? 2 : 1;
    const finish = () => {
      let missed = { ...sv.missed }; let cur = (missed[grade.id] || []).slice();
      if (review) { cur = cur.filter((w) => missedNow.current.includes(w.w)); }
      else missedNow.current.forEach((w) => { const f = allWords.find((x) => x.w === w); if (f && !cur.find((x) => x.w === w)) cur.push(f); });
      missed[grade.id] = cur;
      const prog = { ...sv.prog }; if (!review) { const k = grade.id + ':' + idx; prog[k] = Math.max(prog[k] || 0, s); }
      update({ ...sv, prog, missed, best: best.current, reviews: sv.reviews + (review ? 1 : 0) }); onExit();
    };
    return <section className="card center"><Confetti /><div className="trophy">🏆</div><h2>{review ? 'Review complete!' : 'Station complete!'}</h2><div className="bigstars">{stars(s)}</div>
      <Guide g={g} msg={s === 3 ? 'Perfect! You are a champion!' : s === 2 ? 'Great work! Try again for 3 stars.' : 'Good try! Practise again to get more stars.'} mood="cheer" />
      <p>{clean} / {chs.length} perfect answers</p>
      {missedNow.current.length > 0 && <p className="sub">Tricky words saved for review: {missedNow.current.join(', ')}</p>}
      <button className="btn big-btn" onClick={finish}>Continue ➜</button></section>;
  }
  return <section className="card"><div className="bar"><i style={{ width: (i / chs.length) * 100 + '%' }} /></div><p className="sub">{review ? 'Review' : u!.emoji + ' ' + u!.title} · {i + 1} / {chs.length}</p>
    <Challenge key={grade.id + idx + i} id={grade.id + idx + i} ch={chs[i]} g={g} onMiss={onMiss} onStreak={onStreak} onDone={(c) => { if (c) setClean((x) => x + 1); setI(i + 1); }} /></section>;
}
function Badges({ sv, grade, onBack }: any) {
  const progAll = Object.values(sv.prog) as number[]; const mine = grade.units.map((_: any, i: number) => sv.prog[grade.id + ':' + i] || 0);
  const list = [
    { e: '🌱', n: 'First Step', d: 'Finish your first station', ok: progAll.length > 0 },
    { e: '⭐', n: 'Star Collector', d: 'Win 3 stars in a station', ok: progAll.includes(3) },
    { e: '🔥', n: 'On Fire', d: '5 correct answers in a row', ok: sv.best >= 5 },
    { e: '🧠', n: 'Memory Hero', d: 'Finish a review round', ok: sv.reviews > 0 },
    { e: '🗺️', n: 'Explorer', d: 'Finish half of the stations', ok: mine.filter(Boolean).length >= Math.ceil(grade.units.length / 2) },
    { e: '🏆', n: 'Grade Champion', d: 'Finish every station in this grade', ok: mine.every(Boolean) },
  ];
  return <section className="card"><h2>My badges 🏅</h2><div className="badges">{list.map((b) => <div key={b.n} className={'badge' + (b.ok ? ' on' : '')}><span>{b.ok ? b.e : '🔒'}</span><b>{b.n}</b><small>{b.d}</small></div>)}</div><button className="btn" onClick={onBack}>Back</button></section>;
}
function Cert({ st, grade, prog, onBack }: any) {
  const sum = grade.units.reduce((a: number, _: any, i: number) => a + (prog[grade.id + ':' + i] || 0), 0);
  return <section><div className="cert"><div className="cb">🏅</div><h1>Certificate of Achievement</h1><p>شهادة تقدير</p><p>This certificate is proudly awarded to</p><h2>{st.name}</h2>
    <p>{grade.name} · {grade.ar}</p><p>for completing all {grade.units.length} stations with <b>{sum}</b> stars ⭐</p>
    <p className="sig">Miss Yasmin Gomaa · ميس ياسمين جمعة</p></div>
    <div className="actions"><button className="btn" onClick={() => window.print()}>🖨 Print</button><button className="btn ghost" onClick={onBack}>Back</button></div></section>;
}
