import { useEffect } from 'react';
import { COURSES, getInstitute } from './institutes';
import { useRoute } from './shared';
import { Home } from './Home';
import { InstitutePage, Shell } from './Site';
import { CourseDetail, Learn } from './Online';

export default function App() {
  const [slug, view, id] = useRoute();
  const inst = slug ? getInstitute(slug) : undefined;
  const course = inst?.extra === 'online' && id ? COURSES.find(c => c.id === id) : undefined;
  useEffect(() => { if (course) document.title = `${course.title} · ${inst!.name}`; }, [course, inst]);
  if (!inst) return <Home />;
  if (course && view === 'course') return <Shell key={`c-${id}`} inst={inst}><CourseDetail inst={inst} c={course} /></Shell>;
  if (course && view === 'learn') return <Shell key={`l-${id}`} inst={inst}><Learn inst={inst} c={course} /></Shell>;
  return <InstitutePage key={slug} inst={inst} />;
}
