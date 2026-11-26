import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, ChevronDown, Clock, Mail, MapPin, Menu, Phone, Quote, X } from 'lucide-react';
import { INSTITUTES, creditUrl, photoUrl, type Institute } from './institutes';
import { Admissions, CourseFinder, DemoBooking, NoticeBoard, Results, SectionHead, Timetable, TrialBooking, WeeklyTimetable } from './Extras';
import { Catalog } from './Online';
import { PrototypeBar, Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, useTheme } from './shared';

const neighbours = (i: Institute) => {
  const k = INSTITUTES.findIndex(x => x.slug === i.slug);
  return { index: k, prev: INSTITUTES[k - 1], next: INSTITUTES[k + 1] };
};
const CTA: Record<Institute['extra'], string> = { school: 'admissions', coaching: 'demo', online: 'courses', academy: 'trial' };
const NAV: Record<Institute['extra'], [string, string][]> = {
  school: [['Notices', 'notices'], ['About', 'about'], ['Classes', 'programs'], ['Admissions', 'admissions'], ['Contact', 'contact']],
  coaching: [['Results', 'results'], ['Courses', 'programs'], ['Timetable', 'timetable'], ['Faculty', 'faculty'], ['Contact', 'contact']],
  online: [['Courses', 'courses'], ['About', 'about'], ['Instructors', 'faculty'], ['FAQ', 'faq']],
  academy: [['Classes', 'programs'], ['Timetable', 'timetable'], ['Teachers', 'faculty'], ['Gallery', 'gallery'], ['Contact', 'contact']],
};

function go(inst: Institute, id: string) {
  if (document.getElementById(id)) return scrollToId(id);
  window.location.hash = `#/${inst.slug}`;
  setTimeout(() => scrollToId(id), 150);
}

function Header({ inst }: { inst: Institute }) {
  const [open, setOpen] = useState(false);
  const nav = NAV[inst.extra];
  const click = (id: string) => { setOpen(false); go(inst, id); };
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line" style={{ background: inst.theme.bg }}>
      <div className="wrap h-16 flex items-center justify-between gap-4">
        <a href={`#/${inst.slug}`} className="flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-accent text-on-accent grid place-items-center font-display font-bold shrink-0">{inst.short[0]}</span>
          <span className="font-display text-lg sm:text-xl font-bold leading-tight truncate">{inst.name}</span>
        </a>
        <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
          {nav.map(([l, id]) => <button key={id} onClick={() => click(id)} className="px-3 h-9 rounded-full hover:bg-soft">{l}</button>)}
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={() => click(CTA[inst.extra])} className="btn-accent h-10 px-4 hidden sm:inline-flex">{inst.hero.cta}</button>
          <button onClick={() => setOpen(o => !o)} className="lg:hidden w-10 h-10 rounded-full border border-line grid place-items-center" aria-label="Menu" aria-expanded={open}>{open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}</button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-line wrap py-3 grid grid-cols-2 gap-2">
          {nav.map(([l, id]) => <button key={id} onClick={() => click(id)} className="h-11 rounded-xl border border-line text-sm font-medium">{l}</button>)}
          <button onClick={() => click(CTA[inst.extra])} className="col-span-2 h-11 rounded-xl bg-accent text-on-accent text-sm font-semibold">{inst.hero.cta}</button>
        </nav>
      )}
    </header>
  );
}

function Footer({ inst }: { inst: Institute }) {
  const photos = [...new Map([inst.hero.photo, inst.about.photo, ...inst.gallery.map(g => g.photo)].map(p => [p.by, p])).values()];
  return (
    <footer className="no-print border-t border-line">
      <div className="wrap py-10 grid md:grid-cols-[1fr_1.2fr] gap-8">
        <div>
          <div className="font-display text-2xl font-bold">{inst.name}</div>
          <p className="mt-2 text-sm text-muted">{inst.tagline}</p>
          <p className="mt-4 text-xs text-muted">A sample {inst.kind.toLowerCase()} website by Trinity Tech. The institute, people, fees and results are made up.</p>
        </div>
        <div className="text-xs text-muted">
          <div className="font-semibold text-fg mb-2">Photos from Unsplash</div>
          <p className="leading-relaxed">{photos.map((p, i) => <span key={p.by}>{i > 0 && ', '}<a href={creditUrl(p.by)} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-fg">@{p.by}</a></span>)}</p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="font-semibold text-fg hover:underline underline-offset-2">Want a website like this? Start a project →</a>
          <TrinityCredit dark={!!inst.theme.dark} />
        </div>
      </div>
    </footer>
  );
}

export function Shell({ inst, children }: { inst: Institute; children: ReactNode }) {
  useTheme(inst.theme);
  const { index, prev, next } = neighbours(inst);
  return (
    <div className="min-h-screen">
      <PrototypeBar inst={inst} index={index} total={INSTITUTES.length} prev={prev} next={next} />
      <Header inst={inst} />
      {children}
      <Footer inst={inst} />
    </div>
  );
}

/* ================================================================ common sections */

function Hero({ inst }: { inst: Institute }) {
  return (
    <section className="relative min-h-[540px] sm:min-h-[600px] flex items-end overflow-hidden">
      <img src={photoUrl(inst.hero.photo.id, 1800)} alt="" className="absolute inset-0 w-full h-full object-cover" fetchPriority="high" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/15" />
      <div className="wrap relative pb-14 sm:pb-20 pt-24 text-white">
        <span className="inline-flex rounded-full bg-white/15 backdrop-blur px-3 py-1 text-sm">{inst.tagline}</span>
        <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-5 font-display text-[44px] sm:text-[72px] leading-[1.02] font-bold max-w-3xl">{inst.hero.title}</motion.h1>
        <p className="mt-5 text-lg text-white/85 max-w-xl">{inst.hero.text}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => scrollToId(CTA[inst.extra])} className="btn-accent h-12 px-6">{inst.hero.cta} <ArrowRight className="w-4 h-4" /></button>
          {inst.extra === 'school' && <button onClick={() => scrollToId('notices')} className="btn h-12 px-6 bg-white/15 text-white hover:bg-white/25 backdrop-blur">Notice board</button>}
        </div>
      </div>
    </section>
  );
}

function Stats({ inst }: { inst: Institute }) {
  return (
    <section className="border-b border-line">
      <div className="wrap py-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {inst.stats.map(s => <div key={s.l}><div className="font-display text-3xl sm:text-4xl font-bold text-accent">{s.v}</div><div className="text-sm text-muted">{s.l}</div></div>)}
      </div>
    </section>
  );
}

function About({ inst }: { inst: Institute }) {
  return (
    <section id="about" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap grid lg:grid-cols-2 gap-12 items-center">
        <Reveal><img src={photoUrl(inst.about.photo.id, 1000)} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover rounded-[32px] bg-soft" /></Reveal>
        <Reveal delay={0.08}>
          <span className="eyebrow">About us</span>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-tight">{inst.about.title}</h2>
          <p className="mt-5 text-lg text-muted">{inst.about.text}</p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-3">{inst.about.points.map(p => <li key={p} className="flex gap-2.5"><Check className="w-5 h-5 text-accent shrink-0" />{p}</li>)}</ul>
        </Reveal>
      </div>
    </section>
  );
}

function Programs({ inst, onPick }: { inst: Institute; onPick?: (title: string) => void }) {
  return (
    <section id="programs" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap">
        <SectionHead eyebrow={inst.programsTitle} title={inst.extra === 'academy' ? 'Learn what you love' : inst.extra === 'school' ? 'From first steps to board exams' : 'Courses built for results'} />
        <div className={`mt-10 grid sm:grid-cols-2 ${inst.programs.length % 4 === 0 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-4`}>
          {inst.programs.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.05} className="h-full">
              <div className="h-full rounded-3xl border border-line bg-card p-6 flex flex-col">
                <div className="text-xs font-semibold text-accent uppercase tracking-wider">{p.for}</div>
                <h3 className="mt-2 font-display text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 text-[15px] text-muted">{p.desc}</p>
                <ul className="mt-4 space-y-1.5 text-sm flex-1">{p.points.map(x => <li key={x} className="flex gap-2"><Check className="w-4 h-4 mt-0.5 text-accent shrink-0" />{x}</li>)}</ul>
                <div className="mt-5 pt-4 border-t border-line flex items-center justify-between gap-2 text-sm">
                  <span className="text-muted">{p.duration}</span><b>{p.fee}</b>
                </div>
                {onPick && <button onClick={() => onPick(p.title)} className="btn-line mt-4 h-10">Book a free demo</button>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faculty({ inst }: { inst: Institute }) {
  return (
    <section id="faculty" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap">
        <SectionHead eyebrow={inst.extra === 'online' ? 'Instructors' : inst.extra === 'academy' ? 'Teachers' : 'Faculty'} title="Learn from the best" />
        <div className={`mt-10 grid grid-cols-2 ${inst.faculty.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-4`}>
          {inst.faculty.map(f => (
            <div key={f.name} className="rounded-3xl bg-card border border-line p-6 text-center">
              <div className="mx-auto w-20 h-20 rounded-full grid place-items-center font-display text-2xl font-bold text-on-accent" style={{ background: 'linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 45%, #000))' }} role="img" aria-label={`${f.name} (illustrated avatar)`}>{f.initials}</div>
              <div className="mt-4 font-semibold">{f.name}</div>
              <div className="text-sm text-accent font-medium">{f.role}</div>
              <div className="text-sm text-muted mt-1">{f.note}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery({ inst }: { inst: Institute }) {
  if (!inst.gallery.length) return null;
  return (
    <section id="gallery" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap">
        <SectionHead eyebrow={inst.extra === 'school' ? 'Campus & facilities' : 'Gallery'} title={inst.extra === 'school' ? 'A campus made for learning' : 'Life at ' + inst.short} />
        <div className={`mt-10 grid grid-cols-2 ${inst.gallery.length > 4 ? 'md:grid-cols-3' : 'md:grid-cols-4'} gap-3 sm:gap-4`}>
          {inst.gallery.map(g => (
            <figure key={g.photo.id} className="relative rounded-3xl overflow-hidden group">
              <img src={photoUrl(g.photo.id, 700)} alt={g.caption} loading="lazy" className="w-full aspect-[4/3] object-cover bg-soft group-hover:scale-105 transition-transform duration-500" />
              <figcaption className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent text-white font-semibold text-sm">{g.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials({ inst }: { inst: Institute }) {
  return (
    <section className="py-20 sm:py-24">
      <div className="wrap">
        <SectionHead eyebrow="Testimonials" title={inst.extra === 'school' ? 'What parents say' : 'What students say'} />
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          {inst.testimonials.map(t => (
            <figure key={t.name} className="rounded-3xl border border-line bg-card p-7 flex flex-col">
              <Quote className="w-7 h-7 text-accent" />
              <blockquote className="mt-4 text-lg flex-1">“{t.text}”</blockquote>
              <figcaption className="mt-5 text-sm"><b>{t.name}</b><div className="text-muted">{t.role}</div></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq({ inst }: { inst: Institute }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 sm:py-24 bg-soft scroll-mt-16">
      <div className="wrap grid lg:grid-cols-[0.8fr_1.2fr] gap-10">
        <SectionHead eyebrow="FAQ" title="Questions we get asked" />
        <div className="space-y-3">
          {inst.faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="rounded-2xl border border-line bg-card">
                <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold">{f.q}<ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${on ? 'rotate-180' : ''}`} /></button>
                {on && <p className="px-5 pb-5 -mt-1 text-muted">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact({ inst }: { inst: Institute }) {
  if (inst.extra === 'online') return null;
  return (
    <section id="contact" className="py-20 sm:py-24 scroll-mt-16">
      <div className="wrap">
        <div className="rounded-[32px] bg-accent text-on-accent p-6 sm:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold leading-tight">Visit {inst.short}</h2>
            <p className="mt-3 opacity-85 text-lg">{inst.contact.area}, {inst.contact.city}</p>
            <a href={`https://www.google.com/maps/search/${encodeURIComponent(`${inst.contact.area}, ${inst.contact.city}`)}`} target="_blank" rel="noreferrer" className="btn mt-6 h-12 px-6 bg-bg text-fg hover:opacity-90"><MapPin className="w-4 h-4" /> Get directions</a>
          </div>
          <ul className="space-y-4 text-[17px]">
            <li className="flex gap-3"><Phone className="w-5 h-5 mt-1 shrink-0" />{inst.contact.phone} <span className="opacity-70">(sample)</span></li>
            <li className="flex gap-3"><Mail className="w-5 h-5 mt-1 shrink-0" />{inst.contact.email}</li>
            <li className="flex gap-3"><Clock className="w-5 h-5 mt-1 shrink-0" />{inst.contact.hours}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ page */

export function InstitutePage({ inst }: { inst: Institute }) {
  const [demoCourse, setDemoCourse] = useState(inst.programs[0]?.title ?? '');
  const [slot, setSlot] = useState('');
  useEffect(() => { document.title = `${inst.name} · Trinity Educational (Prototype)`; }, [inst]);
  const pickDemo = (title: string) => { setDemoCourse(title); setTimeout(() => scrollToId('demo'), 30); };
  const pickSlot = (k: string) => { setSlot(k); setTimeout(() => scrollToId('trial'), 30); };

  return (
    <Shell inst={inst}>
      <main>
        <Hero inst={inst} />
        <Stats inst={inst} />
        {inst.extra === 'school' && (<><NoticeBoard /><About inst={inst} /><Programs inst={inst} /><Gallery inst={inst} /><Admissions /><Faculty inst={inst} /></>)}
        {inst.extra === 'coaching' && (<><Results /><CourseFinder inst={inst} onPick={pickDemo} /><Programs inst={inst} onPick={pickDemo} /><Timetable /><About inst={inst} /><Faculty inst={inst} /><Gallery inst={inst} /><DemoBooking inst={inst} course={demoCourse} setCourse={setDemoCourse} /></>)}
        {inst.extra === 'online' && (<><Catalog inst={inst} /><About inst={inst} /><Faculty inst={inst} /></>)}
        {inst.extra === 'academy' && (<><Programs inst={inst} /><WeeklyTimetable onPick={pickSlot} /><TrialBooking slot={slot} setSlot={setSlot} /><About inst={inst} /><Faculty inst={inst} /><Gallery inst={inst} /></>)}
        <Testimonials inst={inst} />
        <Faq inst={inst} />
        <Contact inst={inst} />
      </main>
    </Shell>
  );
}
