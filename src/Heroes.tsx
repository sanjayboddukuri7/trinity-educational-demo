import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Award, Clock, Music, PlayCircle, Star } from 'lucide-react';
import { COURSES, NOTICES, TOPPERS, photoUrl, type Institute } from './institutes';
import { reducedMotion, scrollToId } from './trinity/kit';

/* Each institute gets its own hero. */

const ease = [0.16, 1, 0.3, 1] as const;
function Words({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.06em]" aria-hidden>
          <motion.span className="inline-block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.05 * i, ease }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}

export function InstituteHero({ inst, onCta }: { inst: Institute; onCta: () => void }) {
  if (inst.extra === 'coaching') return <CoachingHero inst={inst} onCta={onCta} />;
  if (inst.extra === 'online') return <OnlineHero inst={inst} onCta={onCta} />;
  if (inst.extra === 'academy') return <AcademyHero inst={inst} onCta={onCta} />;
  return <SchoolHero inst={inst} onCta={onCta} />;
}

/** School: warm split with an arched photo, an admissions ribbon and a scrolling notice ticker. */
function SchoolHero({ inst, onCta }: { inst: Institute; onCta: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion() ? '0%' : '12%']);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="bg-accent text-on-accent text-sm overflow-hidden whitespace-nowrap py-2">
        <div className="flex w-max marquee gap-12">{[0, 1].map(k => <span key={k} className="flex gap-12">{NOTICES.map(n => <span key={n.title}>📌 {n.title}</span>)}</span>)}</div>
      </div>
      <div className="wrap pt-12 sm:pt-16 pb-16 grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
        <div>
          <span className="inline-flex rounded-full bg-soft px-3 py-1 text-sm font-semibold text-accent">{inst.tagline}</span>
          <h1 className="mt-5 font-display text-[50px] sm:text-[84px] leading-[0.95] font-bold"><Words text={inst.hero.title} /></h1>
          <p className="mt-5 text-lg text-muted max-w-md">{inst.hero.text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onCta} className="btn-accent h-12 px-6">{inst.hero.cta} <ArrowRight className="w-4 h-4" /></button>
            <button onClick={() => scrollToId('notices')} className="btn-line h-12 px-6">Notice board</button>
          </div>
        </div>
        <div className="relative h-[420px] sm:h-[540px]">
          <motion.div initial={{ clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0 round 999px 999px 0 0)' }} transition={{ duration: 1.3, ease }} className="absolute inset-x-[6%] inset-y-0 overflow-hidden rounded-t-full">
            <motion.img style={{ y }} src={photoUrl(inst.hero.photo.id, 1100)} alt="" className="w-full h-[115%] object-cover" fetchPriority="high" />
          </motion.div>
          <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: -8 }} transition={{ delay: 0.9, type: 'spring' }} className="absolute -left-2 bottom-10 rounded-2xl bg-card border border-line shadow-xl px-5 py-4">
            <div className="text-xs text-muted">Admissions</div><div className="font-display text-2xl font-bold text-accent">2027 – 28 open</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Coaching: dark and results-first, toppers scroll past like a scoreboard. */
function CoachingHero({ inst, onCta }: { inst: Institute; onCta: () => void }) {
  return (
    <section className="relative overflow-hidden bg-[#0B1220] text-white">
      <div className="absolute inset-0 opacity-30"><img src={photoUrl(inst.hero.photo.id, 1800)} alt="" className="w-full h-full object-cover" fetchPriority="high" /></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-[#0B1220]/90 to-[#0B1220]/50" />
      <div className="relative wrap pt-14 sm:pt-20 pb-12">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-sm"><Award className="w-4 h-4 text-accent" /> {inst.tagline}</span>
        <h1 className="mt-6 font-display text-[48px] sm:text-[86px] leading-[0.95] font-bold max-w-4xl"><Words text={inst.hero.title} /></h1>
        <p className="mt-5 text-lg text-white/75 max-w-xl">{inst.hero.text}</p>
        <div className="mt-8 flex flex-wrap gap-3"><button onClick={onCta} className="btn-accent h-12 px-6">{inst.hero.cta} <ArrowRight className="w-4 h-4" /></button><button onClick={() => scrollToId('finder')} className="h-12 px-6 rounded-full border border-white/25">Find my course</button></div>
      </div>
      <div className="relative border-t border-white/10 py-5 overflow-hidden">
        <div className="flex w-max gap-4 marquee" style={{ animationDuration: '36s' }}>
          {[...TOPPERS, ...TOPPERS].map((t, i) => (
            <div key={i} className="flex items-center gap-3 rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-3" aria-hidden={i >= TOPPERS.length}>
              <span className="w-10 h-10 rounded-full bg-accent text-on-accent grid place-items-center font-bold text-sm">{t.initials}</span>
              <span><span className="block font-display text-xl font-bold text-accent leading-none">{t.rank}</span><span className="text-xs text-white/70">{t.name} · {t.exam}</span></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Online courses: centred product hero with a fan of course cards. */
function OnlineHero({ inst, onCta }: { inst: Institute; onCta: () => void }) {
  const cards = COURSES.slice(0, 4);
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(70%_60%_at_50%_0%,var(--soft),transparent_70%)]">
      <div className="wrap pt-14 sm:pt-20 text-center">
        <span className="inline-flex rounded-full border border-line bg-card px-3 py-1.5 text-sm">{inst.tagline}</span>
        <h1 className="mt-6 font-display text-[48px] sm:text-[88px] leading-[0.95] font-bold tracking-tight max-w-4xl mx-auto"><Words text={inst.hero.title} /></h1>
        <p className="mt-5 text-lg text-muted max-w-xl mx-auto">{inst.hero.text}</p>
        <button onClick={onCta} className="mt-8 btn-accent h-12 px-7">{inst.hero.cta} <ArrowRight className="w-4 h-4" /></button>
      </div>
      <div className="relative h-[300px] sm:h-[360px] mt-12 max-w-4xl mx-auto">
        {cards.map((c, i) => (
          <motion.a key={c.id} href={`#/${inst.slug}/course/${c.id}`} initial={{ opacity: 0, y: 120, rotate: 0 }} animate={{ opacity: 1, y: [20, 0, 10, 30][i], rotate: [-10, -3, 4, 11][i] }} transition={{ delay: 0.4 + i * 0.1, duration: 1, ease }}
            whileHover={{ y: -20, rotate: 0, zIndex: 10 }} className="absolute top-0 w-48 sm:w-60 rounded-3xl overflow-hidden shadow-2xl bg-card border border-line text-left" style={{ left: `${8 + i * 22}%`, zIndex: i }}>
            <div className="h-28 sm:h-36 grid place-items-center text-white" style={{ background: `linear-gradient(135deg, ${c.colors[0]}, ${c.colors[1]})` }}><PlayCircle className="w-12 h-12 opacity-90" /></div>
            <div className="p-4"><div className="font-semibold leading-tight">{c.title}</div><div className="mt-2 flex items-center gap-3 text-xs text-muted"><span className="inline-flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />{c.rating}</span><span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{c.hours} hrs</span></div></div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

/** Academy: big rhythmic type over the photo, with a beating sound-wave. */
function AcademyHero({ inst, onCta }: { inst: Institute; onCta: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', reducedMotion() ? '0%' : '-20%']);
  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="wrap pt-12 sm:pt-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-end">
        <div className="pb-10">
          <span className="inline-flex items-center gap-2 text-sm text-accent font-semibold"><Music className="w-4 h-4" /> {inst.tagline}</span>
          <h1 className="mt-5 font-display text-[56px] sm:text-[110px] leading-[0.9] italic"><Words text={inst.hero.title} /></h1>
          <div className="mt-6 flex items-end gap-1 h-12" aria-hidden>
            {Array.from({ length: 32 }).map((_, i) => (
              <motion.span key={i} className="w-1.5 rounded-full bg-accent" animate={reducedMotion() ? { height: 16 } : { height: [8, 12 + ((i * 7) % 30), 8] }} transition={{ duration: 0.8 + (i % 5) * 0.15, repeat: Infinity, ease: 'easeInOut' }} />
            ))}
          </div>
          <p className="mt-6 text-lg text-muted max-w-md">{inst.hero.text}</p>
          <button onClick={onCta} className="mt-8 btn-accent h-12 px-6">{inst.hero.cta} <ArrowRight className="w-4 h-4" /></button>
        </div>
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="h-[420px] sm:h-[560px] rounded-t-[200px] overflow-hidden">
          <img src={photoUrl(inst.hero.photo.id, 1100)} alt="" className="w-full h-full object-cover" fetchPriority="high" />
        </motion.div>
      </div>
      <motion.div style={{ x }} className="whitespace-nowrap font-display italic text-[16vw] leading-none text-accent/10 -mt-6 select-none" aria-hidden>
        Carnatic · Keyboard · Guitar · Tabla · Bharatanatyam ·
      </motion.div>
    </section>
  );
}
