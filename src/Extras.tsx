import { useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Bell, CalendarCheck, Check, ClipboardList, GraduationCap, Sparkles, Trophy } from 'lucide-react';
import { CLASSES, DAYS, FEES, NOTICES, SLOTS, TIMETABLE, TOPPERS, type Institute } from './institutes';
import { useStored } from './shared';

const PHONE = /^[6-9]\d{9}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const okPhone = (p: string) => PHONE.test(p.replace(/\D/g, '').slice(-10));
const code = (p: string) => `${p}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
const inr = (n: number) => '₹' + n.toLocaleString('en-IN');
const isoLocal = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nice = (s: string) => new Date(s + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export function SectionHead({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">{title}</h2>
      {text && <p className="mt-3 text-lg text-muted">{text}</p>}
    </div>
  );
}

function Done({ title, children, onReset, reset }: { title: string; children: ReactNode; onReset: () => void; reset: string }) {
  return (
    <div className="rounded-3xl bg-card border border-line p-7" role="status">
      <span className="w-12 h-12 rounded-full bg-accent text-on-accent grid place-items-center"><Check className="w-6 h-6" /></span>
      <h3 className="mt-4 font-display text-3xl font-bold">{title}</h3>
      <div className="mt-2 text-muted">{children}</div>
      <p className="mt-3 text-xs text-muted">Prototype: saved only in this browser, nothing is sent.</p>
      <button onClick={onReset} className="btn-line mt-5">{reset}</button>
    </div>
  );
}

/* ================================================================ SCHOOL */

export function NoticeBoard() {
  const [cat, setCat] = useState('All');
  const cats = ['All', ...Array.from(new Set(NOTICES.map(n => n.cat)))];
  const list = NOTICES.filter(n => cat === 'All' || n.cat === cat);
  const now = Date.now();
  return (
    <section id="notices" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
        <div>
          <SectionHead eyebrow="Notice board" title="What's happening" text="Exam timetables, events, holidays and admission updates, all in one place. Parents never miss a circular." />
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Notice categories">
            {cats.map(c => <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`h-9 px-4 rounded-full text-sm font-medium border ${cat === c ? 'bg-accent text-on-accent border-transparent' : 'border-line bg-card hover:bg-soft'}`}>{c}</button>)}
          </div>
        </div>
        <ul className="space-y-3">
          {list.map(n => {
            const d = new Date(n.date + 'T00:00:00');
            const fresh = now - d.getTime() < 7 * 86400000 && now >= d.getTime();
            return (
              <motion.li key={n.title} layout="position" className="rounded-2xl bg-card border border-line p-4 flex gap-4">
                <div className="w-14 shrink-0 rounded-xl bg-soft text-center py-2">
                  <div className="text-xl font-bold leading-none">{d.getDate()}</div>
                  <div className="text-[11px] uppercase tracking-wider text-muted mt-1">{d.toLocaleDateString('en-IN', { month: 'short' })}</div>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full border border-line px-2 py-0.5 font-semibold">{n.cat}</span>
                    {fresh && <span className="rounded-full bg-accent text-on-accent px-2 py-0.5 font-bold inline-flex items-center gap-1"><Bell className="w-3 h-3" /> New</span>}
                  </div>
                  <div className="mt-1.5 font-semibold leading-snug">{n.title}</div>
                  <p className="text-sm text-muted mt-0.5">{n.text}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const SCHOOL_CLASSES = ['Nursery', 'LKG', 'UKG', ...Array.from({ length: 9 }, (_, i) => `Class ${i + 1}`)];

export function Admissions() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ child: '', dob: '', cls: 'Class 1', prev: '', parent: '', phone: '', email: '', area: '', agree: false });
  const [error, setError] = useState('');
  const [done, setDone] = useStored<string>('admission', '');
  const set = (k: keyof typeof f, v: string | boolean) => setF({ ...f, [k]: v });

  const next = () => {
    if (step === 0) {
      if (f.child.trim().length < 2) return setError("Please enter the child's name.");
      if (!f.dob) return setError('Please enter the date of birth.');
    }
    if (step === 1) {
      if (f.parent.trim().length < 2) return setError("Please enter the parent's name.");
      if (!okPhone(f.phone)) return setError('Please enter a 10-digit mobile number.');
      if (!EMAIL.test(f.email.trim())) return setError('Please enter a valid email address.');
    }
    setError('');
    setStep(step + 1);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (step < 2) return next();
    if (!f.agree) return setError('Please confirm the details are correct.');
    setError('');
    setDone(`${code('GPS27')} · ${f.child.trim()} · ${f.cls}`);
  };

  const steps = ['Student', 'Parent', 'Review'];
  return (
    <section id="admissions" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <SectionHead eyebrow="Admissions 2027 – 28" title="Apply online in 3 steps" text="No queues at the office. Fill the form, and the admissions team will call you to schedule a campus visit." />
          <div className="mt-8 rounded-3xl border border-line bg-card overflow-hidden">
            <div className="px-5 py-3 font-semibold border-b border-line">Fee structure (per term)</div>
            <table className="w-full text-sm">
              <thead><tr className="bg-soft text-left"><th className="px-5 py-2.5 font-semibold">Class</th><th className="px-5 py-2.5 font-semibold">Admission fee</th><th className="px-5 py-2.5 font-semibold">Term fee</th></tr></thead>
              <tbody>{FEES.map(x => <tr key={x.cls} className="border-t border-line"><td className="px-5 py-2.5">{x.cls}</td><td className="px-5 py-2.5 tabular-nums">{inr(x.admission)}</td><td className="px-5 py-2.5 tabular-nums">{inr(x.term)}</td></tr>)}</tbody>
            </table>
            <p className="px-5 py-3 text-xs text-muted border-t border-line">Three terms a year. Transport and books extra. Sample fees.</p>
          </div>
        </div>

        {done ? (
          <Done title="Application received" onReset={() => { setDone(''); setStep(0); }} reset="Submit another application">
            Application <b className="text-fg">{done}</b>. The admissions office will call you within two working days.
          </Done>
        ) : (
          <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-card p-6 sm:p-8">
            <ol className="flex items-center gap-2 mb-6" aria-label="Form steps">
              {steps.map((s, i) => (
                <li key={s} className="flex-1 flex items-center gap-2">
                  <span className={`w-8 h-8 rounded-full grid place-items-center text-sm font-bold shrink-0 ${i < step ? 'bg-accent text-on-accent' : i === step ? 'border-2 border-accent text-accent' : 'border border-line text-muted'}`} aria-current={i === step ? 'step' : undefined}>{i < step ? <Check className="w-4 h-4" /> : i + 1}</span>
                  <span className={`text-sm ${i === step ? 'font-semibold' : 'text-muted'}`}>{s}</span>
                  {i < steps.length - 1 && <span className="flex-1 h-px bg-line" />}
                </li>
              ))}
            </ol>
            {step === 0 && (
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="sm:col-span-2 text-sm font-medium">Child's full name<input value={f.child} onChange={e => set('child', e.target.value)} className="field mt-1.5" /></label>
                <label className="text-sm font-medium">Date of birth<input type="date" value={f.dob} max={isoLocal(new Date())} onChange={e => set('dob', e.target.value)} className="field mt-1.5" /></label>
                <label className="text-sm font-medium">Applying for<select value={f.cls} onChange={e => set('cls', e.target.value)} className="field mt-1.5">{SCHOOL_CLASSES.map(c => <option key={c}>{c}</option>)}</select></label>
                <label className="sm:col-span-2 text-sm font-medium">Current school <span className="text-muted font-normal">(optional)</span><input value={f.prev} onChange={e => set('prev', e.target.value)} className="field mt-1.5" /></label>
              </div>
            )}
            {step === 1 && (
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="sm:col-span-2 text-sm font-medium">Parent / guardian name<input value={f.parent} onChange={e => set('parent', e.target.value)} className="field mt-1.5" autoComplete="name" /></label>
                <label className="text-sm font-medium">Mobile<input inputMode="tel" value={f.phone} onChange={e => set('phone', e.target.value)} className="field mt-1.5" autoComplete="tel" /></label>
                <label className="text-sm font-medium">Email<input type="email" value={f.email} onChange={e => set('email', e.target.value)} className="field mt-1.5" autoComplete="email" /></label>
                <label className="sm:col-span-2 text-sm font-medium">Area of residence <span className="text-muted font-normal">(for transport)</span><input value={f.area} onChange={e => set('area', e.target.value)} className="field mt-1.5" /></label>
              </div>
            )}
            {step === 2 && (
              <div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm rounded-2xl bg-soft p-4">
                  {[['Student', f.child], ['Date of birth', f.dob ? nice(f.dob) : ''], ['Applying for', f.cls], ['Current school', f.prev || '—'], ['Parent', f.parent], ['Mobile', f.phone], ['Email', f.email], ['Area', f.area || '—']].map(([k, v]) => (
                    <div key={k}><dt className="text-muted text-xs">{k}</dt><dd className="font-medium break-words">{v}</dd></div>
                  ))}
                </dl>
                <label className="mt-4 flex items-start gap-3 text-sm cursor-pointer">
                  <input type="checkbox" checked={f.agree} onChange={e => set('agree', e.target.checked)} className="w-5 h-5 mt-0.5 accent-[var(--accent)]" />
                  I confirm these details are correct and the school may contact me about this application.
                </label>
              </div>
            )}
            {error && <p className="mt-4 text-sm text-red-600" role="alert">{error}</p>}
            <div className="mt-6 flex gap-3">
              {step > 0 && <button type="button" onClick={() => { setError(''); setStep(step - 1); }} className="btn-line h-12"><ArrowLeft className="w-4 h-4" /> Back</button>}
              <button className="btn-accent h-12 flex-1">{step < 2 ? <>Next <ArrowRight className="w-4 h-4" /></> : <><ClipboardList className="w-4 h-4" /> Submit application</>}</button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

/* ================================================================ COACHING */

export function Results() {
  return (
    <section id="results" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap">
        <SectionHead eyebrow="Results 2026" title="Our toppers" text="Real results are the best advertisement for a coaching centre. (Names and ranks here are made up.)" />
        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4">
          {TOPPERS.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="rounded-3xl border border-line bg-card p-5 sm:p-6 text-center">
              <div className="relative mx-auto w-20 h-20 rounded-full grid place-items-center font-display text-2xl font-bold text-on-accent" style={{ background: 'linear-gradient(135deg, var(--accent), #7C2D12)' }} role="img" aria-label={`${t.name} (illustrated avatar)`}>
                {t.initials}<Trophy className="absolute -bottom-1 -right-1 w-7 h-7 p-1.5 rounded-full bg-[#FACC15] text-[#422006]" />
              </div>
              <div className="mt-4 font-display text-2xl sm:text-3xl font-bold text-accent">{t.rank}</div>
              <div className="mt-1 font-semibold">{t.name}</div>
              <div className="text-sm text-muted">{t.exam}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const GOALS = ['JEE (Engineering)', 'NEET (Medical)', 'Foundation / Olympiad'];
const STAGES = ['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Finished Class 12'];

export function CourseFinder({ inst, onPick }: { inst: Institute; onPick: (title: string) => void }) {
  const [stage, setStage] = useState('Class 11');
  const [goal, setGoal] = useState(GOALS[0]);
  const ids = useMemo(() => {
    if (['Class 8', 'Class 9', 'Class 10'].includes(stage) || goal.startsWith('Foundation')) return ['foundation'];
    if (goal.startsWith('JEE')) return stage === 'Class 11' ? ['jee-2y'] : ['jee-1y'];
    return stage === 'Class 11' ? ['neet-2y'] : stage === 'Finished Class 12' ? ['neet-rep'] : ['neet-2y', 'neet-rep'];
  }, [stage, goal]);
  const recs = inst.programs.filter(p => ids.includes(p.id));
  return (
    <section id="finder" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
        <div>
          <SectionHead eyebrow="Course finder" title="Which course is right for you?" text="Answer two questions and we will show the best batch." />
          <div className="mt-8 space-y-6">
            <div>
              <div className="font-semibold mb-2">1. Where are you now?</div>
              <div className="flex flex-wrap gap-2">{STAGES.map(s => <button key={s} aria-pressed={stage === s} onClick={() => setStage(s)} className={`h-10 px-4 rounded-full border text-sm font-medium ${stage === s ? 'bg-accent text-on-accent border-transparent' : 'border-line bg-card hover:bg-soft'}`}>{s}</button>)}</div>
            </div>
            <div>
              <div className="font-semibold mb-2">2. What is your goal?</div>
              <div className="flex flex-wrap gap-2">{GOALS.map(g => <button key={g} aria-pressed={goal === g} onClick={() => setGoal(g)} className={`h-10 px-4 rounded-full border text-sm font-medium ${goal === g ? 'bg-accent text-on-accent border-transparent' : 'border-line bg-card hover:bg-soft'}`}>{g}</button>)}</div>
            </div>
          </div>
        </div>
        <div className="space-y-4" aria-live="polite">
          <div className="text-sm text-muted flex items-center gap-2"><Sparkles className="w-4 h-4 text-accent" /> Recommended for you</div>
          {recs.map(p => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border-2 border-accent bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div><div className="font-display text-2xl font-bold">{p.title}</div><div className="text-sm text-muted">{p.for} · {p.duration}</div></div>
                <div className="font-bold text-accent">{p.fee}</div>
              </div>
              <p className="mt-3 text-[15px]">{p.desc}</p>
              <ul className="mt-3 grid sm:grid-cols-3 gap-2 text-sm">{p.points.map(x => <li key={x} className="flex gap-1.5"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0" />{x}</li>)}</ul>
              <button onClick={() => onPick(p.title)} className="btn-accent mt-5"><CalendarCheck className="w-4 h-4" /> Book a free demo for this course</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Timetable() {
  return (
    <section id="timetable" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap">
        <SectionHead eyebrow="Batch timings" title="Class timetable" />
        <div className="mt-8 rounded-3xl border border-line bg-card overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead><tr className="bg-soft text-left">{['Batch', 'Days', 'Time', 'Mode'].map(h => <th key={h} className="px-5 py-3 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{TIMETABLE.map(t => <tr key={t.batch} className="border-t border-line"><td className="px-5 py-3 font-medium">{t.batch}</td><td className="px-5 py-3">{t.days}</td><td className="px-5 py-3 tabular-nums">{t.time}</td><td className="px-5 py-3 text-muted">{t.mode}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function DemoBooking({ inst, course, setCourse }: { inst: Institute; course: string; setCourse: (c: string) => void }) {
  const days = useMemo(() => Array.from({ length: 8 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; }).filter(d => d.getDay() !== 0).slice(0, 6), []);
  const [f, setF] = useState({ name: '', phone: '', date: isoLocal(days[0]), time: '5:00 pm' });
  const [error, setError] = useState('');
  const [done, setDone] = useStored<string>(`demo:${inst.slug}`, '');
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setError("Please enter the student's name.");
    if (!okPhone(f.phone)) return setError('Please enter a 10-digit mobile number.');
    setError('');
    setDone(`${f.name.trim()} · ${course} · ${nice(f.date)}, ${f.time}`);
  };
  return (
    <section id="demo" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap grid lg:grid-cols-2 gap-10 items-center">
        <SectionHead eyebrow="Free demo class" title="Sit in a real class before you join." text="Meet the faculty, experience a live class and get a free study plan. No payment, no pressure." />
        {done ? (
          <Done title="Demo class booked" onReset={() => setDone('')} reset="Book another demo">
            <b className="text-fg">{done}</b>. Please come 10 minutes early with a notebook.
          </Done>
        ) : (
          <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-card p-6 sm:p-8 space-y-4">
            <label className="block text-sm font-medium">Course<select value={course} onChange={e => setCourse(e.target.value)} className="field mt-1.5">{inst.programs.map(p => <option key={p.id}>{p.title}</option>)}</select></label>
            <div>
              <div className="text-sm font-medium mb-1.5">Date</div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {days.map(d => { const v = isoLocal(d); return <button type="button" key={v} aria-pressed={f.date === v} onClick={() => setF({ ...f, date: v })} className={`py-2 rounded-xl border text-center ${f.date === v ? 'bg-accent text-on-accent border-transparent' : 'border-line hover:bg-soft'}`}><div className="text-[11px] opacity-80">{d.toLocaleDateString('en-IN', { weekday: 'short' })}</div><div className="font-bold">{d.getDate()}</div></button>; })}
              </div>
            </div>
            <label className="block text-sm font-medium">Time<select value={f.time} onChange={e => setF({ ...f, time: e.target.value })} className="field mt-1.5">{['10:00 am', '2:00 pm', '5:00 pm', '6:30 pm'].map(t => <option key={t}>{t}</option>)}</select></label>
            <div className="grid sm:grid-cols-2 gap-3">
              <input aria-label="Student name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Student name" className="field" />
              <input aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="Mobile number" className="field" />
            </div>
            {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
            <button className="btn-accent w-full h-12"><GraduationCap className="w-4 h-4" /> Book free demo</button>
          </form>
        )}
      </div>
    </section>
  );
}

/* ================================================================ ACADEMY */

export function WeeklyTimetable({ onPick }: { onPick: (slotKey: string) => void }) {
  const [filter, setFilter] = useState('all');
  const slots = SLOTS.filter(s => filter === 'all' || s.cls === filter);
  const cls = (id: string) => CLASSES.find(c => c.id === id)!;
  return (
    <section id="timetable" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap">
        <SectionHead eyebrow="Weekly timetable" title="Pick a class that fits your week" text="Tap any class to book a free trial in that slot." />
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter classes">
          {[{ id: 'all', name: 'All classes', color: '' }, ...CLASSES].map(c => (
            <button key={c.id} role="tab" aria-selected={filter === c.id} onClick={() => setFilter(c.id)}
              className={`h-9 px-4 rounded-full text-sm font-medium border inline-flex items-center gap-2 ${filter === c.id ? 'bg-accent text-on-accent border-transparent' : 'border-line bg-card hover:bg-soft'}`}>
              {c.color && <span className="w-2.5 h-2.5 rounded-full" style={{ background: c.color }} />}{c.name}
            </button>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {DAYS.map(d => {
            const daySlots = slots.filter(s => s.day === d);
            return (
              <div key={d} className="rounded-2xl bg-card border border-line p-3 min-h-[120px]">
                <div className="text-xs font-bold uppercase tracking-wider text-muted mb-2">{d}</div>
                <div className="space-y-2">
                  {daySlots.map(s => {
                    const c = cls(s.cls);
                    return (
                      <button key={s.cls + s.day + s.time} onClick={() => onPick(`${s.cls}|${s.day}|${s.time}`)}
                        className="w-full text-left rounded-xl p-2.5 text-xs hover:scale-[1.02] transition-transform" style={{ background: `color-mix(in srgb, ${c.color} 12%, white)`, borderLeft: `4px solid ${c.color}` }}>
                        <div className="font-bold" style={{ color: c.color }}>{s.time}</div>
                        <div className="font-semibold text-[#2A1708]">{c.name}</div>
                        <div className="text-[#6E5644]">{s.level}</div>
                      </button>
                    );
                  })}
                  {!daySlots.length && <div className="text-xs text-muted">No class</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TrialBooking({ slot, setSlot }: { slot: string; setSlot: (s: string) => void }) {
  const [f, setF] = useState({ name: '', age: 'Child (6 – 12)', phone: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useStored<string>('trial', '');
  const label = (k: string) => { const [c, d, t] = k.split('|'); return `${CLASSES.find(x => x.id === c)?.name} · ${d} ${t}`; };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!slot) return setError('Please pick a class slot.');
    if (f.name.trim().length < 2) return setError('Please enter the student name.');
    if (!okPhone(f.phone)) return setError('Please enter a 10-digit mobile number.');
    setError('');
    setDone(`${f.name.trim()} · ${label(slot)}`);
  };
  return (
    <section id="trial" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap grid lg:grid-cols-2 gap-10 items-center">
        <SectionHead eyebrow="Free trial" title="Your first class is on us." text="Come for one class, meet the teacher and see if you enjoy it. Instruments are provided." />
        {done ? (
          <Done title="Trial class booked" onReset={() => setDone('')} reset="Book another trial"><b className="text-fg">{done}</b>. We will send a reminder the day before.</Done>
        ) : (
          <form onSubmit={submit} noValidate className="rounded-3xl border border-line bg-card p-6 sm:p-8 space-y-4">
            <label className="block text-sm font-medium">Class & time
              <select value={slot} onChange={e => setSlot(e.target.value)} className="field mt-1.5">
                <option value="">Choose a slot…</option>
                {SLOTS.map(s => { const k = `${s.cls}|${s.day}|${s.time}`; return <option key={k} value={k}>{label(k)} ({s.level})</option>; })}
              </select>
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              <input aria-label="Student name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} placeholder="Student name" className="field" />
              <select aria-label="Age group" value={f.age} onChange={e => setF({ ...f, age: e.target.value })} className="field">{['Child (6 – 12)', 'Teen (13 – 18)', 'Adult'].map(a => <option key={a}>{a}</option>)}</select>
            </div>
            <input aria-label="Mobile number" inputMode="tel" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} placeholder="Mobile number" className="field" />
            {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
            <button className="btn-accent w-full h-12"><CalendarCheck className="w-4 h-4" /> Book free trial</button>
          </form>
        )}
      </div>
    </section>
  );
}
