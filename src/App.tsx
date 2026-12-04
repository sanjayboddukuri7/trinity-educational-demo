import { PrototypeEnding, landOnModel, useRoute as useHashRoute, useSmoothScroll } from './trinity/kit';
import { INSTITUTES as LIST } from './institutes';
import { useEffect } from 'react';
import { COURSES, getInstitute } from './institutes';
import { useRoute } from './shared';
import { Home } from './Home';
import { InstitutePage, Shell } from './Site';
import { CourseDetail, Learn } from './Online';

function Pages() {
  const [slug, view, id] = useRoute();
  const inst = slug ? getInstitute(slug) : undefined;
  const course = inst?.extra === 'online' && id ? COURSES.find(c => c.id === id) : undefined;
  useEffect(() => { if (course) document.title = `${course.title} · ${inst!.name}`; }, [course, inst]);
  if (!inst) return <Home />;
  if (course && view === 'course') return <Shell key={`c-${id}`} inst={inst}><CourseDetail inst={inst} c={course} /></Shell>;
  if (course && view === 'learn') return <Shell key={`l-${id}`} inst={inst}><Learn inst={inst} c={course} /></Shell>;
  return <InstitutePage key={slug} inst={inst} />;
}

/** Every page ends with the other models of this prototype, then every other Trinity Tech prototype. */
landOnModel(LIST.map((m) => m.slug));

export default function App() {
  useSmoothScroll();
  const [slug] = useHashRoute();
  const cur = LIST.find((m) => m.slug === slug);
  return (
    <>
      <Pages />
      <PrototypeEnding proto="educational" current={cur?.slug} models={cur ? LIST.map((m) => ({ slug: m.slug, name: m.name, kind: m.kind, image: `https://images.unsplash.com/photo-${m.hero.photo.id}?auto=format&fit=crop&w=600&q=75` })) : []} />
    </>
  );
}
