import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Check, CheckCircle2, ChevronDown, Circle, Clock, Code, Lock, Megaphone, MessagesSquare, PlayCircle, Printer, Star, Table, Users,
} from 'lucide-react';
import { COURSES, totalLessons, totalMins, type Course, type Institute } from './institutes';
import { SectionHead } from './Extras';
import { useStored } from './shared';

const ICON = { table: Table, code: Code, chat: MessagesSquare, megaphone: Megaphone } as const;

export function CourseThumb({ c, className = '' }: { c: Course; className?: string }) {
  const Icon = ICON[c.icon as keyof typeof ICON] ?? BookOpen;
  return (
    <div className={`relative overflow-hidden grid place-items-center ${className}`} style={{ background: `linear-gradient(135deg, ${c.colors[0]}, ${c.colors[1]})` }} role="img" aria-label={`${c.title} course cover`}>
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/15" />
      <div className="absolute -left-10 -bottom-10 w-36 h-36 rounded-full bg-black/10" />
      <Icon className="relative w-14 h-14 text-white drop-shadow" strokeWidth={1.6} />
    </div>
  );
}

const fmtLearners = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));

/** Progress per course, saved in the browser: set of completed lesson keys "m-l". */
export function useProgress(c: Course) {
  const [done, setDone] = useStored<string[]>(`progress:${c.id}`, []);
  const [passed, setPassed] = useStored<boolean>(`quiz:${c.id}`, false);
  const total = totalLessons(c);
  return { done, setDone, pct: Math.round((done.length / total) * 100), total, passed, setPassed };
}

export function Catalog({ inst }: { inst: Institute }) {
  const [cat, setCat] = useState('All');
  const cats = ['All', ...Array.from(new Set(COURSES.map(c => c.category)))];
  return (
    <section id="courses" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHead eyebrow="Courses" title="Start learning today" text={`Free in this prototype. Open any course, start the first lesson and your progress is saved.`} />
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Course categories">
            {cats.map(c => <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`h-9 px-4 rounded-full text-sm font-medium border ${cat === c ? 'bg-accent text-on-accent border-transparent' : 'border-line bg-card hover:bg-soft'}`}>{c}</button>)}
          </div>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COURSES.filter(c => cat === 'All' || c.category === cat).map(c => <CourseCard key={c.id} inst={inst} c={c} />)}
        </div>
      </div>
    </section>
  );
}

function CourseCard({ inst, c }: { inst: Institute; c: Course }) {
  const { pct } = useProgress(c);
  return (
    <a href={`#/${inst.slug}/course/${c.id}`} className="group h-full rounded-3xl border border-line bg-card overflow-hidden flex flex-col hover:-translate-y-1 transition-transform">
      <CourseThumb c={c} className="h-40" />
      <div className="p-5 flex-1 flex flex-col">
        <div className="text-xs font-semibold text-accent uppercase tracking-wider">{c.category} · {c.level}</div>
        <div className="mt-1.5 font-display text-xl font-bold leading-snug group-hover:text-accent">{c.title}</div>
        <p className="mt-1.5 text-sm text-muted flex-1">{c.summary}</p>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /><b className="text-fg">{c.rating}</b></span>
          <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" />{fmtLearners(c.learners)}</span>
          <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{totalMins(c)} min</span>
        </div>
        {pct > 0 && (
          <div className="mt-3">
            <div className="h-1.5 rounded-full bg-soft overflow-hidden"><div className="h-full bg-accent" style={{ width: `${pct}%` }} /></div>
            <div className="mt-1 text-xs text-muted">{pct}% complete</div>
          </div>
        )}
      </div>
    </a>
  );
}

/* ================================================================ course page */

export function CourseDetail({ inst, c }: { inst: Institute; c: Course }) {
  const { done, pct } = useProgress(c);
  const [open, setOpen] = useState(0);
  const teacher = inst.faculty[COURSES.indexOf(c) % inst.faculty.length];
  return (
    <main>
      <section className="bg-soft">
        <div className="wrap py-10 sm:py-14 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-center">
          <div>
            <a href={`#/${inst.slug}`} className="inline-flex items-center gap-1 text-sm text-muted hover:text-fg"><ArrowLeft className="w-4 h-4" /> All courses</a>
            <div className="mt-4 text-xs font-semibold text-accent uppercase tracking-wider">{c.category} · {c.level}</div>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold leading-tight">{c.title}</h1>
            <p className="mt-4 text-lg text-muted">{c.summary}</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-1"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /><b>{c.rating}</b></span>
              <span className="inline-flex items-center gap-1"><Users className="w-4 h-4" />{c.learners.toLocaleString('en-IN')} learners</span>
              <span className="inline-flex items-center gap-1"><PlayCircle className="w-4 h-4" />{totalLessons(c)} lessons · {totalMins(c)} min</span>
              <span className="inline-flex items-center gap-1"><Award className="w-4 h-4" />Certificate</span>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={`#/${inst.slug}/learn/${c.id}`} className="btn-accent h-12 px-6">{pct > 0 ? `Continue (${pct}%)` : 'Start learning, free'} <ArrowRight className="w-4 h-4" /></a>
              <span className="text-sm text-muted">Taught by <b className="text-fg">{teacher.name}</b>, {teacher.role.toLowerCase()}</span>
            </div>
          </div>
          <CourseThumb c={c} className="h-56 sm:h-72 rounded-[28px]" />
        </div>
      </section>
      <section className="wrap py-14 grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
        <div>
          <h2 className="font-display text-3xl font-bold">Course content</h2>
          <div className="mt-5 space-y-3">
            {c.modules.map((m, mi) => {
              const on = open === mi;
              return (
                <div key={m.title} className="rounded-2xl border border-line bg-card">
                  <button onClick={() => setOpen(on ? -1 : mi)} aria-expanded={on} className="w-full flex items-center justify-between gap-3 p-4 text-left">
                    <span><span className="text-xs text-muted">Module {mi + 1}</span><span className="block font-semibold">{m.title}</span></span>
                    <span className="flex items-center gap-3 text-sm text-muted">{m.lessons.length} lessons<ChevronDown className={`w-5 h-5 transition-transform ${on ? 'rotate-180' : ''}`} /></span>
                  </button>
                  {on && (
                    <ul className="border-t border-line divide-y divide-line">
                      {m.lessons.map((l, li) => (
                        <li key={l.title} className="px-4 py-3 flex items-center gap-3 text-sm">
                          {done.includes(`${mi}-${li}`) ? <CheckCircle2 className="w-4 h-4 text-accent shrink-0" /> : <PlayCircle className="w-4 h-4 text-muted shrink-0" />}
                          <span className="flex-1">{l.title}</span><span className="text-muted tabular-nums">{l.mins} min</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
            <div className="rounded-2xl border border-dashed border-line p-4 text-sm flex items-center gap-3"><Award className="w-4 h-4 text-accent" /> Final quiz ({c.quiz.length} questions) and certificate</div>
          </div>
        </div>
        <aside className="rounded-3xl border border-line bg-card p-6 lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-bold">What you'll learn</h2>
          <ul className="mt-4 space-y-2.5">{c.outcomes.map(o => <li key={o} className="flex gap-2.5"><Check className="w-5 h-5 text-accent shrink-0" />{o}</li>)}</ul>
        </aside>
      </section>
    </main>
  );
}

/* ================================================================ lesson player */

export function Learn({ inst, c }: { inst: Institute; c: Course }) {
  const { done, setDone, pct, total, passed, setPassed } = useProgress(c);
  const flat = useMemo(() => c.modules.flatMap((m, mi) => m.lessons.map((l, li) => ({ key: `${mi}-${li}`, mi, l }))), [c]);
  const firstOpen = Math.max(0, flat.findIndex(x => !done.includes(x.key)));
  const [idx, setIdx] = useState(done.length === total ? -1 : firstOpen);
  const [revealed, setRevealed] = useState(0);
  const cur = idx >= 0 ? flat[idx] : null;

  useEffect(() => {
    setRevealed(0);
    if (idx < 0) return;
    const t = setInterval(() => setRevealed(r => (r >= 3 ? r : r + 1)), 900);
    return () => clearInterval(t);
  }, [idx]);

  const complete = () => {
    if (!cur) return;
    const next = done.includes(cur.key) ? done : [...done, cur.key];
    setDone(next);
    const after = flat.findIndex((x, i) => i > idx && !next.includes(x.key));
    const anyLeft = flat.findIndex(x => !next.includes(x.key));
    setIdx(after >= 0 ? after : anyLeft >= 0 ? anyLeft : -1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const allDone = done.length === total;

  return (
    <main className="wrap py-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a href={`#/${inst.slug}/course/${c.id}`} className="inline-flex items-center gap-1 text-sm text-muted hover:text-fg"><ArrowLeft className="w-4 h-4" /> {c.title}</a>
        <div className="flex items-center gap-3 text-sm min-w-[220px]">
          <div className="flex-1 h-2 rounded-full bg-soft overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Course progress"><div className="h-full bg-accent transition-[width] duration-500" style={{ width: `${pct}%` }} /></div>
          <span className="font-semibold tabular-nums">{pct}%</span>
        </div>
      </div>

      <div className="mt-5 grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        <div className="min-w-0">
          {cur ? (
            <>
              <div className="relative aspect-video rounded-[24px] overflow-hidden text-white" style={{ background: `linear-gradient(135deg, ${c.colors[0]}, ${c.colors[1]})` }}>
                <div className="absolute inset-0 p-6 sm:p-10 flex flex-col">
                  <div className="text-xs sm:text-sm opacity-80">Module {cur.mi + 1} · Lesson {idx + 1} of {total}<span className="sm:hidden"> · {cur.l.mins} min</span></div>
                  <div className="mt-2 font-display text-2xl sm:text-4xl font-bold leading-tight">{cur.l.title}</div>
                  <ul className="mt-auto space-y-3 text-lg hidden sm:block">
                    {cur.l.points.map((p, i) => (
                      <motion.li key={p} initial={false} animate={{ opacity: i < revealed ? 1 : 0, x: i < revealed ? 0 : -12 }} transition={{ duration: 0.4 }} className="flex gap-2.5">
                        <span className="mt-1.5 sm:mt-2.5 w-2 h-2 rounded-full bg-white shrink-0" />{p}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div className="hidden sm:block absolute right-4 top-4 rounded-full bg-black/30 px-3 py-1 text-xs">{cur.l.mins} min lesson</div>
                <PlayCircle className="sm:hidden absolute right-5 bottom-5 w-12 h-12 text-white/85" strokeWidth={1.5} />
              </div>
              <p className="mt-2 text-xs text-muted">In a real course this is your lesson video. Here the slide shows the key points.</p>
              <div className="mt-5 rounded-3xl border border-line bg-card p-6">
                <h1 className="font-display text-2xl font-bold">{cur.l.title}</h1>
                <h2 className="mt-4 font-semibold">Key points</h2>
                <ul className="mt-2 space-y-2">{cur.l.points.map(p => <li key={p} className="flex gap-2.5"><Check className="w-5 h-5 text-accent shrink-0" />{p}</li>)}</ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  {idx > 0 && <button onClick={() => setIdx(idx - 1)} className="btn-line h-12"><ArrowLeft className="w-4 h-4" /> Previous</button>}
                  <button onClick={complete} className="btn-accent h-12 flex-1 sm:flex-none">{done.includes(cur.key) ? 'Next lesson' : 'Mark complete & continue'} <ArrowRight className="w-4 h-4" /></button>
                </div>
              </div>
            </>
          ) : (
            <Finish c={c} passed={passed} setPassed={setPassed} allDone={allDone} />
          )}
        </div>

        <aside className="rounded-3xl border border-line bg-card overflow-hidden lg:sticky lg:top-24" aria-label="Lessons">
          {c.modules.map((m, mi) => (
            <div key={m.title} className="border-b border-line last:border-0">
              <div className="px-4 pt-4 pb-2 text-xs font-bold uppercase tracking-wider text-muted">Module {mi + 1}: {m.title}</div>
              <ul>
                {m.lessons.map((l, li) => {
                  const key = `${mi}-${li}`;
                  const i = flat.findIndex(x => x.key === key);
                  const on = i === idx;
                  return (
                    <li key={key}>
                      <button onClick={() => setIdx(i)} aria-current={on ? 'step' : undefined} className={`w-full px-4 py-2.5 flex items-center gap-3 text-left text-sm ${on ? 'bg-soft font-semibold' : 'hover:bg-soft'}`}>
                        {done.includes(key) ? <CheckCircle2 className="w-4 h-4 text-accent shrink-0" /> : <Circle className="w-4 h-4 text-muted shrink-0" />}
                        <span className="flex-1">{l.title}</span><span className="text-xs text-muted">{l.mins}m</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <button onClick={() => setIdx(-1)} className={`w-full px-4 py-3.5 flex items-center gap-3 text-left text-sm border-t border-line ${idx === -1 ? 'bg-soft font-semibold' : 'hover:bg-soft'}`}>
            {passed ? <Award className="w-4 h-4 text-accent" /> : allDone ? <Award className="w-4 h-4" /> : <Lock className="w-4 h-4 text-muted" />} Quiz & certificate
          </button>
          {done.length > 0 && <button onClick={() => { setDone([]); setPassed(false); setIdx(0); }} className="w-full px-4 py-3 text-xs text-muted underline underline-offset-2 border-t border-line">Reset my progress</button>}
        </aside>
      </div>
    </main>
  );
}

function Finish({ c, passed, setPassed, allDone }: { c: Course; passed: boolean; setPassed: (b: boolean) => void; allDone: boolean }) {
  const [answers, setAnswers] = useState<(number | null)[]>(c.quiz.map(() => null));
  const [checked, setChecked] = useState(false);
  const [name, setName] = useStored<string>(`certname:${c.id}`, '');
  const [draft, setDraft] = useState(name);
  const score = answers.filter((a, i) => a === c.quiz[i].answer).length;
  const need = Math.ceil(c.quiz.length * 0.66);

  if (!allDone) {
    return (
      <div className="rounded-3xl border border-line bg-card p-8 text-center">
        <Lock className="w-10 h-10 mx-auto text-muted" />
        <h1 className="mt-3 font-display text-3xl font-bold">Finish all lessons first</h1>
        <p className="mt-2 text-muted">The quiz unlocks when every lesson is complete.</p>
      </div>
    );
  }
  if (!passed) {
    const submit = () => { setChecked(true); if (score >= need) setPassed(true); };
    return (
      <div className="rounded-3xl border border-line bg-card p-6 sm:p-8">
        <h1 className="font-display text-3xl font-bold">Final quiz</h1>
        <p className="text-muted mt-1">Get {need} of {c.quiz.length} right to earn your certificate.</p>
        <ol className="mt-6 space-y-6">
          {c.quiz.map((q, qi) => (
            <li key={q.q}>
              <div className="font-semibold">{qi + 1}. {q.q}</div>
              <div className="mt-2 grid gap-2" role="radiogroup" aria-label={`Question ${qi + 1}`}>
                {q.options.map((o, oi) => {
                  const on = answers[qi] === oi;
                  const right = checked && oi === q.answer;
                  const wrong = checked && on && oi !== q.answer;
                  return (
                    <button key={o} role="radio" aria-checked={on} onClick={() => { setChecked(false); setAnswers(answers.map((a, i) => (i === qi ? oi : a))); }}
                      className={`text-left rounded-xl border px-4 py-3 text-sm ${right ? 'border-green-600 bg-green-50 text-green-900' : wrong ? 'border-red-500 bg-red-50 text-red-900' : on ? 'border-accent ring-1 ring-accent' : 'border-line hover:bg-soft'}`}>{o}</button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
        {checked && score < need && <p className="mt-5 text-sm text-red-600" role="alert">You got {score} of {c.quiz.length}. Check the highlighted answers and try again.</p>}
        <button onClick={submit} disabled={answers.some(a => a === null)} className="btn-accent mt-6 h-12 px-6">Submit answers</button>
      </div>
    );
  }

  const save = (e: FormEvent) => { e.preventDefault(); if (draft.trim().length >= 2) setName(draft.trim()); };
  const print = () => {
    document.body.classList.add('print-cert');
    const off = () => { document.body.classList.remove('print-cert'); window.removeEventListener('afterprint', off); };
    window.addEventListener('afterprint', off);
    window.print();
  };
  return (
    <div>
      {!name ? (
        <form onSubmit={save} className="rounded-3xl border border-line bg-card p-6 sm:p-8">
          <Award className="w-10 h-10 text-accent" />
          <h1 className="mt-3 font-display text-3xl font-bold">You passed! 🎉</h1>
          <p className="text-muted mt-1">Enter your name as it should appear on the certificate.</p>
          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <label className="sr-only" htmlFor="cert-name">Your name</label>
            <input id="cert-name" value={draft} onChange={e => setDraft(e.target.value)} placeholder="Your full name" className="field" maxLength={40} />
            <button className="btn-accent h-12 shrink-0">Create certificate</button>
          </div>
        </form>
      ) : (
        <AnimatePresence>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="certificate relative rounded-[24px] bg-white text-[#1E1B3A] p-8 sm:p-12 text-center border-[10px]" style={{ borderColor: c.colors[0] }}>
              <div className="absolute inset-3 border border-dashed rounded-xl pointer-events-none" style={{ borderColor: c.colors[0] }} />
              <div className="text-xs tracking-[0.3em] font-semibold" style={{ color: c.colors[0] }}>SKILLNEST · CERTIFICATE OF COMPLETION</div>
              <div className="mt-6 text-sm text-[#55537A]">This certifies that</div>
              <div className="mt-2 font-display text-4xl sm:text-5xl font-bold">{name}</div>
              <div className="mt-3 text-sm text-[#55537A]">has completed the course</div>
              <div className="mt-1 font-display text-2xl font-bold" style={{ color: c.colors[1] }}>{c.title}</div>
              <div className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-2 text-sm text-[#55537A]">
                <span>{totalLessons(c)} lessons · {totalMins(c)} minutes</span>
                <span>{new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="mt-6 text-[11px] text-[#8A88A8]">Sample certificate from Trinity Educational (Prototype). Not a real qualification.</div>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button onClick={print} className="btn-accent h-12"><Printer className="w-4 h-4" /> Print / save as PDF</button>
              <button onClick={() => { setDraft(name); setName(''); }} className="btn-line h-12">Change name</button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
