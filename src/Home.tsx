import { useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, Bell, BookOpen, CalendarCheck, Check, ClipboardList, GraduationCap, Images, MessageCircle, Newspaper, Search, Smartphone, Users, X,
} from 'lucide-react';
import { INSTITUTES, photoUrl, type Institute, type Theme } from './institutes';
import { Reveal, START_PROJECT_URL, TrinityCredit, scrollToId, trinityWhatsapp, useTheme } from './shared';

const TRINITY_THEME: Theme = {
  bg: '#120E0A', text: '#FFFFFF', muted: '#A69C8C', accent: '#E8A33D', accentText: '#1B1407', card: '#1C1712', line: '#2E281F', soft: '#241D16',
  display: '"Playfair Display", Georgia, serif', dark: true,
};

export function Home() {
  useTheme(TRINITY_THEME);
  useEffect(() => { document.title = 'Trinity Educational (Prototype) — school, coaching and course websites by Trinity Tech'; }, []);

  return (
    <div>
      <div role="note" className="bg-gradient-to-r from-[#b8741a] via-[#e8a33d] to-[#f6d28a] text-[#1b1407] text-[12.5px]">
        <div className="wrap py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="rounded-full bg-[#1b1407] text-gold-light px-2 py-0.5 text-[10.5px] font-bold tracking-[0.14em]">PROTOTYPE</span>
          <span>Sample education websites by Trinity Tech. The institutes, people and results are made up.</span>
        </div>
      </div>
      <header className="wrap h-16 flex items-center justify-between gap-4">
        <a href="#/" className="flex items-center gap-2.5">
          <img src="/mark.png" alt="" className="w-10 h-8 object-contain drop-shadow-[0_0_10px_rgba(232,163,61,0.45)]" />
          <span className="leading-none">
            <span className="block font-brand font-bold tracking-[0.12em] text-[15px]">TRINITY EDUCATIONAL <span className="font-sans tracking-normal text-gold text-[13px]">(Prototype)</span></span>
            <span className="block text-[11px] text-white/50 mt-1">by Trinity Tech</span>
          </span>
        </a>
        <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold h-10 hidden sm:inline-flex">Get your website <ArrowUpRight className="w-4 h-4" /></a>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_20%,rgba(232,163,61,0.16),transparent_70%)]" />
        <div className="wrap relative pt-10 sm:pt-16 pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          <div>
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">What is an educational website?</span>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-5 font-serif text-[42px] sm:text-[60px] leading-[1.05] font-bold">
              Parents and students<br />
              <span className="bg-gradient-to-r from-[#e8a33d] to-[#f6d28a] bg-clip-text text-transparent">check you online first.</span>
            </motion.h1>
            <p className="mt-6 text-lg text-white/70 max-w-xl">
              An educational website is <b className="text-white">your school, coaching centre or academy online</b>: courses, fees, faculty,
              results, notices and an admission or enquiry form. Families compare you on their phones long before they visit the campus.
            </p>
            <p className="mt-3 text-white/60 max-w-xl">Explore <b className="text-white">{INSTITUTES.length} sample websites</b>: a school, a coaching centre, an online course platform and a music & dance academy.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollToId('models')} className="btn-gold">See the {INSTITUTES.length} websites <ArrowDown className="w-4 h-4" /></button>
              <a href={trinityWhatsapp('the education websites')} target="_blank" rel="noreferrer" className="btn bg-white/10 text-white hover:bg-white/15"><MessageCircle className="w-4 h-4" /> Ask Trinity Tech</a>
            </div>
          </div>
          <PhoneCard />
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20 sm:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold">Pamphlets get thrown away. A website keeps working.</h2>
            <p className="mt-4 text-lg text-[#3B362E]">Notices lost in WhatsApp groups, admission queues at the office, the same fee questions on every call. A website fixes all of that.</p>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <Reveal>
              <div className="h-full rounded-3xl bg-white border border-[#E7E0D3] p-7">
                <span className="w-11 h-11 rounded-2xl bg-[#F1ECE2] text-[#6F685C] grid place-items-center"><Newspaper className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Pamphlets & WhatsApp groups</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['Notices buried under forwards', 'Parents queue up for admission forms', 'Fees and timings asked again and again', 'Results and achievements forgotten'].map(x => <li key={x} className="flex gap-2.5"><X className="w-4 h-4 mt-1 text-[#C0897E] shrink-0" />{x}</li>)}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl bg-[#17140F] text-white p-7 shadow-[0_20px_60px_-15px_rgba(232,163,61,0.45)]">
                <span className="w-11 h-11 rounded-2xl bg-[#E8A33D] text-[#1b1407] grid place-items-center"><GraduationCap className="w-5 h-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold">Your educational website</h3>
                <ul className="mt-5 space-y-2.5 text-[15px]">
                  {['A notice board everyone can check', 'Online admission and enquiry forms', 'Courses, fees and timetables in one place', 'Results, faculty and gallery that build trust', 'Online lessons with progress and certificates'].map(x => <li key={x} className="flex gap-2.5"><Check className="w-4 h-4 mt-1 text-[#E8A33D] shrink-0" />{x}</li>)}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="models" className="py-20 sm:py-28">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-12">
            <span className="inline-flex rounded-full bg-white/10 text-gold-light px-3 py-1 text-xs font-semibold">Education models</span>
            <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-4">Four ways to teach, four websites.</h2>
            <p className="mt-4 text-white/60 text-lg">Open each one and try it: apply for admission, find a course, finish a lesson, or book a trial class.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">{INSTITUTES.map((x, i) => <ModelCard key={x.slug} inst={x} index={i} />)}</div>
          <Reveal className="mt-6">
            <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="group flex flex-col sm:flex-row items-center justify-between gap-4 rounded-3xl border-2 border-dashed border-white/20 p-6 hover:border-gold transition-colors">
              <div>
                <div className="font-serif text-xl font-bold">A different kind of institute?</div>
                <p className="text-sm text-white/60 mt-1">College, pre-school, tuition teacher, language institute, yoga or sports academy… we build what fits.</p>
              </div>
              <span className="text-sm font-semibold text-gold-light group-hover:underline inline-flex items-center gap-1">Start a project <ArrowUpRight className="w-4 h-4" /></span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F4EE] text-[#17140F] py-20">
        <div className="wrap">
          <Reveal className="max-w-2xl mx-auto text-center mb-10"><h2 className="font-serif text-3xl sm:text-[40px] leading-tight font-bold">Every educational website includes</h2></Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { icon: BookOpen, t: 'Courses & classes', d: 'Who it is for, duration and fees.' },
              { icon: ClipboardList, t: 'Admission / enquiry form', d: 'Applications land in your inbox.' },
              { icon: Bell, t: 'Notice board', d: 'Exams, events and holidays.' },
              { icon: CalendarCheck, t: 'Timetables & demo booking', d: 'Students pick a slot themselves.' },
              { icon: Users, t: 'Faculty profiles', d: 'Show who will teach.' },
              { icon: Award, t: 'Results & certificates', d: 'Toppers and completion certificates.' },
              { icon: Images, t: 'Gallery', d: 'Campus, labs, events and performances.' },
              { icon: Search, t: 'Found on Google', d: '"Best school near me" searches.' },
            ].map(x => (
              <div key={x.t} className="rounded-3xl bg-white border border-[#E7E0D3] p-5"><x.icon className="w-5 h-5 text-[#B9771E]" /><h3 className="mt-3 font-semibold">{x.t}</h3><p className="mt-1 text-sm text-[#3B362E]">{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <Reveal>
            <div className="rounded-[36px] bg-gradient-to-br from-[#26211A] to-[#120E0A] border border-white/10 px-6 py-14 sm:p-16 text-center">
              <GraduationCap className="w-10 h-10 mx-auto text-gold" />
              <h2 className="font-serif text-3xl sm:text-[44px] leading-tight font-bold mt-5">Ready to bring your institute online?</h2>
              <p className="mt-4 text-white/60 text-lg max-w-xl mx-auto">Share your brochure, fee list and photos. Trinity Tech builds a website that brings admissions and enquiries.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={START_PROJECT_URL} target="_blank" rel="noreferrer" className="btn-gold">Start a project <ArrowRight className="w-4 h-4" /></a>
                <a href={trinityWhatsapp('the education websites')} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-[#062b14]"><MessageCircle className="w-4 h-4" /> WhatsApp us</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="wrap py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p><b className="text-white">Trinity Educational (Prototype)</b> is a prototype by Trinity Tech. Photos from Unsplash.</p>
          <TrinityCredit />
        </div>
      </footer>
    </div>
  );
}

function ModelCard({ inst, index }: { inst: Institute; index: number }) {
  const t = inst.theme;
  return (
    <Reveal delay={(index % 2) * 0.06} className="h-full">
      <a href={`#/${inst.slug}`} className="group h-full rounded-3xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]" style={{ background: t.bg, color: t.text }}>
        <div className="relative h-52 overflow-hidden">
          <img src={photoUrl(inst.hero.photo.id, 800)} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute left-6 right-6 bottom-5 text-white">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">Model {index + 1} · {inst.kind}</div>
            <div className="mt-1 text-2xl sm:text-3xl font-bold leading-tight" style={{ fontFamily: t.display }}>{inst.name}</div>
          </div>
        </div>
        <div className="p-6 flex-1 flex flex-col">
          <p className="text-sm" style={{ color: t.muted }}>{inst.tagline}</p>
          <div className="mt-4 rounded-2xl p-4 text-sm" style={{ background: t.soft }}><b>Special:</b> {inst.special}</div>
          <p className="mt-3 text-sm flex-1" style={{ color: t.muted }}><b style={{ color: t.text }}>For:</b> {inst.usedBy}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: t.accent }}>Open this website <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
        </div>
      </a>
    </Reveal>
  );
}

/** A parent's phone: notices and an admission confirmation. */
function PhoneCard() {
  const items = [
    { icon: Bell, t: 'New notice', d: 'Sports Day on 13 December', c: '#1D4ED8' },
    { icon: ClipboardList, t: 'Application received', d: 'GPS27-K4Q2 · Class 1', c: '#16A34A' },
    { icon: CalendarCheck, t: 'Demo class booked', d: 'JEE Two-Year · Sat, 5 pm', c: '#F97316' },
    { icon: Award, t: 'Certificate earned', d: 'Excel for Beginners', c: '#6D28D9' },
  ];
  return (
    <div className="relative mx-auto w-[300px] sm:w-[320px]" aria-label="A parent's phone showing a school notice, an admission confirmation, a demo booking and a course certificate">
      <div className="rounded-[44px] bg-[#0b0b0b] p-3 shadow-[0_30px_80px_-20px_rgba(232,163,61,0.5)]">
        <div className="rounded-[34px] bg-[#F7F4EE] text-[#17140F] p-4 min-h-[460px]">
          <div className="flex items-center justify-between text-[11px] font-semibold"><span>9:41</span><Smartphone className="w-3.5 h-3.5" /></div>
          <div className="mt-6 text-center"><div className="text-4xl font-bold">9:41</div><div className="text-xs text-[#6F685C]">Friday</div></div>
          <div className="mt-6 space-y-2.5">
            {items.map((x, i) => (
              <motion.div key={x.t} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 + i * 0.35 }} className="rounded-2xl bg-white p-3 flex gap-3 shadow-sm">
                <span className="w-9 h-9 rounded-xl grid place-items-center text-white shrink-0" style={{ background: x.c }}><x.icon className="w-4 h-4" /></span>
                <div className="min-w-0"><div className="text-[13px] font-semibold">{x.t}</div><div className="text-xs text-[#6F685C] truncate">{x.d}</div></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
