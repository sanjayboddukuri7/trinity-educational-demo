// The four educational models. Institutes, people, fees, results, notices and reviews are made up for the prototype.
// Photos are free-to-use images from Unsplash (https://unsplash.com/license), credited in each site's footer.

export type Extra = 'school' | 'coaching' | 'online' | 'academy';
export type Photo = { id: string; by: string };

export type Theme = {
  bg: string; text: string; muted: string; accent: string; accentText: string;
  card: string; line: string; soft: string; display: string; dark?: boolean;
};

export type Program = { id: string; title: string; for: string; duration: string; fee: string; desc: string; points: string[] };
export type Lesson = { title: string; mins: number; points: string[] };
export type Course = {
  id: string; title: string; category: string; level: 'Beginner' | 'Intermediate'; hours: number; rating: number; learners: number;
  colors: [string, string]; icon: string; summary: string; outcomes: string[];
  modules: { title: string; lessons: Lesson[] }[];
  quiz: { q: string; options: string[]; answer: number }[];
};

export type Institute = {
  slug: string;
  kind: string;
  usedBy: string;
  special: string;
  extra: Extra;
  name: string;
  short: string;
  tagline: string;
  hero: { title: string; text: string; photo: Photo; cta: string };
  theme: Theme;
  stats: { v: string; l: string }[];
  about: { title: string; text: string; photo: Photo; points: string[] };
  programsTitle: string;
  programs: Program[];
  faculty: { name: string; role: string; initials: string; note: string }[];
  gallery: { photo: Photo; caption: string }[];
  testimonials: { text: string; name: string; role: string }[];
  faqs: { q: string; a: string }[];
  contact: { area: string; city: string; phone: string; email: string; hours: string };
};

export const photoUrl = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const creditUrl = (by: string) => `https://unsplash.com/@${by}?utm_source=trinity_educational_prototype&utm_medium=referral`;
const P = (id: string, by: string): Photo => ({ id, by });

/* ------------------------------------------------------------------ school extras */

export const NOTICES = [
  { date: '2026-11-25', cat: 'Exams', title: 'Half-yearly exam timetable for Classes 6 – 10 released', text: 'Exams begin on 8 December. Download the timetable from the school office or the parent app.' },
  { date: '2026-11-22', cat: 'Admissions', title: 'Admissions open for 2027 – 28 (Nursery to Class 9)', text: 'Apply online. Entrance interaction for Class 6 and above on 17 January.' },
  { date: '2026-11-20', cat: 'Events', title: 'Annual Sports Day on 13 December', text: 'Parents are welcome from 8:30 am. Students report in house colours by 7:45 am.' },
  { date: '2026-11-14', cat: 'Events', title: 'Children\'s Day celebrations: photo gallery uploaded', text: 'Thank you to the teachers for the wonderful performances.' },
  { date: '2026-11-10', cat: 'Holidays', title: 'School closed on 24 & 25 December', text: 'Classes resume on 26 December.' },
  { date: '2026-11-03', cat: 'Exams', title: 'Class 10 pre-board practical exams: 1 – 5 December', text: 'Lab coats and record books are compulsory.' },
];

export const FEES = [
  { cls: 'Nursery – UKG', admission: 15000, term: 18000 },
  { cls: 'Classes 1 – 5', admission: 20000, term: 24000 },
  { cls: 'Classes 6 – 8', admission: 22000, term: 28000 },
  { cls: 'Classes 9 – 10', admission: 25000, term: 32000 },
];

/* ------------------------------------------------------------------ coaching extras */

export const TOPPERS = [
  { name: 'Sai Charan K.', initials: 'SC', exam: 'JEE Advanced 2026', rank: 'AIR 312' },
  { name: 'Harini P.', initials: 'HP', exam: 'NEET 2026', rank: 'AIR 845' },
  { name: 'Vamsi R.', initials: 'VR', exam: 'JEE Main 2026', rank: '99.62 percentile' },
  { name: 'Keerthana S.', initials: 'KS', exam: 'NEET 2026', rank: '681 / 720' },
  { name: 'Rohith M.', initials: 'RM', exam: 'JEE Advanced 2026', rank: 'AIR 1,204' },
  { name: 'Ananya D.', initials: 'AD', exam: 'EAMCET 2026', rank: 'State rank 58' },
];

export const TIMETABLE = [
  { batch: 'JEE Two-Year (Class 11)', days: 'Mon – Sat', time: '5:00 – 8:00 pm', mode: 'Classroom' },
  { batch: 'JEE One-Year (Class 12)', days: 'Mon – Sat', time: '4:30 – 8:00 pm', mode: 'Classroom' },
  { batch: 'NEET Two-Year (Class 11)', days: 'Mon – Sat', time: '5:00 – 8:00 pm', mode: 'Classroom' },
  { batch: 'NEET Repeaters', days: 'Mon – Sat', time: '9:00 am – 4:00 pm', mode: 'Classroom' },
  { batch: 'Foundation (Classes 8 – 10)', days: 'Sat & Sun', time: '10:00 am – 1:00 pm', mode: 'Classroom + online' },
];

/* ------------------------------------------------------------------ academy extras */

export const CLASSES = [
  { id: 'carnatic', name: 'Carnatic vocal', color: '#B45309' },
  { id: 'keyboard', name: 'Keyboard', color: '#1D4ED8' },
  { id: 'guitar', name: 'Guitar', color: '#15803D' },
  { id: 'tabla', name: 'Tabla', color: '#7C2D12' },
  { id: 'bharatanatyam', name: 'Bharatanatyam', color: '#BE185D' },
];
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
export const SLOTS = [
  { cls: 'carnatic', day: 'Mon', time: '5:00 pm', level: 'Beginners' }, { cls: 'carnatic', day: 'Wed', time: '5:00 pm', level: 'Beginners' },
  { cls: 'carnatic', day: 'Sat', time: '10:00 am', level: 'Intermediate' }, { cls: 'keyboard', day: 'Tue', time: '6:00 pm', level: 'Beginners' },
  { cls: 'keyboard', day: 'Thu', time: '6:00 pm', level: 'Beginners' }, { cls: 'keyboard', day: 'Sun', time: '11:00 am', level: 'Grade exams' },
  { cls: 'guitar', day: 'Mon', time: '7:00 pm', level: 'Beginners' }, { cls: 'guitar', day: 'Fri', time: '6:00 pm', level: 'Intermediate' },
  { cls: 'guitar', day: 'Sat', time: '4:00 pm', level: 'Beginners' }, { cls: 'tabla', day: 'Tue', time: '5:00 pm', level: 'Beginners' },
  { cls: 'tabla', day: 'Sat', time: '6:00 pm', level: 'All levels' }, { cls: 'bharatanatyam', day: 'Wed', time: '6:00 pm', level: 'Kids (6 – 12)' },
  { cls: 'bharatanatyam', day: 'Fri', time: '5:00 pm', level: 'Kids (6 – 12)' }, { cls: 'bharatanatyam', day: 'Sun', time: '9:00 am', level: 'Teens & adults' },
];

/* ------------------------------------------------------------------ online courses */

export const COURSES: Course[] = [
  {
    id: 'excel-basics', title: 'Excel for Beginners', category: 'Productivity', level: 'Beginner', hours: 2, rating: 4.7, learners: 18420,
    colors: ['#16A34A', '#065F46'], icon: 'table',
    summary: 'Go from a blank sheet to formulas and charts you can use at work tomorrow.',
    outcomes: ['Enter and format data cleanly', 'Use SUM, AVERAGE and IF', 'Understand relative and absolute references', 'Build a simple chart'],
    modules: [
      { title: 'Getting started', lessons: [
        { title: 'Workbooks, sheets and cells', mins: 6, points: ['A workbook is the file; sheets are the tabs inside it.', 'Each cell has an address made of its column letter and row number, like B4.', 'Click a cell and type to enter data; press Enter to move down.'] },
        { title: 'Formatting that makes data readable', mins: 8, points: ['Use bold headers and freeze the top row (View → Freeze Panes).', 'Format numbers as currency or percentage instead of typing symbols.', 'Keep one type of data per column so it can be sorted and filtered.'] },
      ] },
      { title: 'Formulas', lessons: [
        { title: 'Your first formulas: SUM and AVERAGE', mins: 9, points: ['Every formula starts with an equals sign, for example =SUM(B2:B10).', 'B2:B10 is a range: all cells from B2 to B10.', '=AVERAGE(B2:B10) gives the mean of the same range.'] },
        { title: 'Relative and absolute references', mins: 10, points: ['When you copy a formula, references like B2 shift automatically (relative).', 'Add dollar signs, like $B$1, to keep a reference fixed (absolute).', 'Press F4 while editing a reference to cycle through the options.'] },
        { title: 'Making decisions with IF', mins: 8, points: ['=IF(condition, value if true, value if false).', 'Example: =IF(C2>=40, "Pass", "Fail").', 'Text results must be inside double quotes.'] },
      ] },
      { title: 'Charts', lessons: [
        { title: 'Picking the right chart', mins: 7, points: ['Use a column chart to compare categories.', 'Use a line chart to show change over time.', 'Avoid pie charts with more than five slices.'] },
        { title: 'Building and tidying a chart', mins: 7, points: ['Select the data including headers, then Insert → Chart.', 'Give the chart a clear title that states the point.', 'Remove clutter like extra gridlines and 3D effects.'] },
      ] },
    ],
    quiz: [
      { q: 'Which formula adds the values in cells A1 to A5?', options: ['=ADD(A1:A5)', '=SUM(A1:A5)', '=TOTAL(A1,A5)'], answer: 1 },
      { q: 'What does $B$1 mean in a formula?', options: ['A currency value', 'A fixed (absolute) reference', 'A hidden cell'], answer: 1 },
      { q: 'Which chart is best to show sales over 12 months?', options: ['Line chart', 'Pie chart', 'Doughnut chart'], answer: 0 },
    ],
  },
  {
    id: 'python-start', title: 'Python Programming: First Steps', category: 'Coding', level: 'Beginner', hours: 3, rating: 4.8, learners: 26310,
    colors: ['#2563EB', '#1E1B4B'], icon: 'code',
    summary: 'Learn to write real Python programs, even if you have never coded before.',
    outcomes: ['Write and run Python code', 'Use variables, lists and loops', 'Make decisions with if / else', 'Write your own functions'],
    modules: [
      { title: 'The basics', lessons: [
        { title: 'Your first program', mins: 6, points: ['print("Hello, world") shows text on the screen.', 'Python runs your code line by line, from top to bottom.', 'Lines starting with # are comments and are ignored.'] },
        { title: 'Variables and types', mins: 9, points: ['A variable stores a value: name = "Asha", age = 21.', 'Common types are text (str), whole numbers (int) and decimals (float).', 'Use input() to read text the user types.'] },
      ] },
      { title: 'Decisions and loops', lessons: [
        { title: 'if, elif and else', mins: 8, points: ['if checks a condition; the indented block runs only when it is true.', 'elif adds more conditions; else catches everything left.', 'Indentation (four spaces) is part of Python\'s syntax.'] },
        { title: 'Lists and for loops', mins: 10, points: ['A list holds many values: marks = [72, 85, 90].', 'for m in marks: repeats the block once for each item.', 'len(marks) gives how many items a list has.'] },
      ] },
      { title: 'Functions', lessons: [
        { title: 'Writing your own functions', mins: 10, points: ['def greet(name): defines a reusable block of code.', 'return sends a value back to whoever called the function.', 'Small functions with clear names make programs easy to read.'] },
      ] },
    ],
    quiz: [
      { q: 'Which line prints Hello?', options: ['echo "Hello"', 'print("Hello")', 'console.log("Hello")'], answer: 1 },
      { q: 'What does len([4, 8, 15]) return?', options: ['3', '15', '27'], answer: 0 },
      { q: 'Which keyword defines a function?', options: ['func', 'function', 'def'], answer: 2 },
    ],
  },
  {
    id: 'spoken-english', title: 'Spoken English with Confidence', category: 'Communication', level: 'Beginner', hours: 2, rating: 4.6, learners: 31250,
    colors: ['#F59E0B', '#B45309'], icon: 'chat',
    summary: 'Speak clearly in interviews, meetings and everyday conversations.',
    outcomes: ['Introduce yourself confidently', 'Avoid common grammar mistakes', 'Answer interview questions clearly', 'Speak at a natural pace'],
    modules: [
      { title: 'Everyday speaking', lessons: [
        { title: 'Introducing yourself', mins: 7, points: ['Use a simple structure: name, what you do, one interesting detail.', 'Say "I am from Guntur", not "I am belonging to Guntur".', 'Practise your introduction aloud until it sounds natural.'] },
        { title: 'Five common mistakes to fix', mins: 9, points: ['With international listeners, say "I have a question" rather than "I have a doubt".', 'Use "since" with a point in time and "for" with a duration.', '"Discuss about" is wrong; just say "discuss the plan".'] },
      ] },
      { title: 'Interviews and meetings', lessons: [
        { title: 'Answering "Tell me about yourself"', mins: 9, points: ['Spend about a minute: present, past, future.', 'Link your answer to the job you are applying for.', 'End with why you are excited about this role.'] },
        { title: 'Speaking up in meetings', mins: 8, points: ['Use phrases like "Can I add something here?"', 'Summarise before you disagree: "So you are saying… I see it a bit differently."', 'Pause instead of filling silence with "umm".'] },
      ] },
    ],
    quiz: [
      { q: 'Which sentence is correct?', options: ['I am belonging to Pune.', 'I am from Pune.', 'I am be from Pune.'], answer: 1 },
      { q: 'Choose the correct one:', options: ['I have lived here since five years.', 'I have lived here for five years.', 'I am living here from five years.'], answer: 1 },
      { q: 'Which is correct?', options: ['Let us discuss about the plan.', 'Let us discuss the plan.', 'Let us discussing the plan.'], answer: 1 },
    ],
  },
  {
    id: 'digital-marketing', title: 'Digital Marketing Basics', category: 'Business', level: 'Beginner', hours: 2, rating: 4.5, learners: 14980,
    colors: ['#DB2777', '#7C3AED'], icon: 'megaphone',
    summary: 'Understand SEO, social media and ads well enough to grow a small business.',
    outcomes: ['Explain how SEO works', 'Plan a month of social posts', 'Understand cost per click and conversions', 'Measure what is working'],
    modules: [
      { title: 'Being found online', lessons: [
        { title: 'How search engines rank pages', mins: 8, points: ['Search engines show pages that best answer the searcher\'s question.', 'Use the words your customers actually type, in titles and headings.', 'A Google Business Profile helps you appear in local "near me" searches.'] },
        { title: 'Social media that works', mins: 8, points: ['Pick one or two platforms where your customers already spend time.', 'Mix helpful, behind-the-scenes and offer posts.', 'Consistency beats going viral once.'] },
      ] },
      { title: 'Ads and measurement', lessons: [
        { title: 'Paid ads in plain language', mins: 9, points: ['Cost per click (CPC) is what you pay each time someone clicks your ad.', 'A conversion is the action you want, like a call or an order.', 'Start small, test two versions of an ad and keep the better one.'] },
        { title: 'Measuring results', mins: 7, points: ['Track where visitors come from and what they do.', 'Compare cost per conversion across channels.', 'Spend more on what brings customers, not just clicks.'] },
      ] },
    ],
    quiz: [
      { q: 'What does CPC stand for?', options: ['Cost per click', 'Clicks per customer', 'Cost per campaign'], answer: 0 },
      { q: 'What helps a shop appear in "near me" searches?', options: ['More hashtags', 'A Google Business Profile', 'Longer videos'], answer: 1 },
      { q: 'A conversion is…', options: ['Any visit to your site', 'The action you want a visitor to take', 'A change of currency'], answer: 1 },
    ],
  },
];

export const INSTITUTES: Institute[] = [
  /* ------------------------------------------------------------------ SCHOOL */
  {
    slug: 'school',
    kind: 'School',
    usedBy: 'Schools, pre-schools, junior colleges, international schools',
    special: 'Notice board, online admission form and fee structure',
    extra: 'school',
    name: 'Greenfield Public School',
    short: 'Greenfield',
    tagline: 'CBSE · Nursery to Class 10 · Guntur',
    hero: { title: 'Where curious minds grow.', text: 'A CBSE school with small classes, caring teachers and plenty of room to play, learn and discover.', photo: P('1719159381916-062fa9f435a6', 'haseebm'), cta: 'Apply for 2027 – 28' },
    theme: { bg: '#FFFFFF', text: '#122033', muted: '#4A5A6E', accent: '#1D4ED8', accentText: '#FFFFFF', card: '#FFFFFF', line: '#E2E8F0', soft: '#EFF6FF', display: '"Fraunces", Georgia, serif' },
    stats: [{ v: '1,450', l: 'students' }, { v: '1 : 22', l: 'teacher–student ratio' }, { v: '100%', l: 'Class 10 pass rate' }, { v: '25', l: 'years of teaching' }],
    about: { title: 'Learning that goes beyond the textbook.', text: 'Founded in 2001, Greenfield combines the CBSE curriculum with hands-on science, reading programmes, sports and arts. Every child is known by name.', photo: P('1591123120675-6f7f1aae0e5b', 'joyshotsphotography'), points: ['Smart classrooms in every section', 'Science, computer and maths labs', 'Library with 12,000 books', 'Safe GPS-tracked school buses'] },
    programsTitle: 'Classes we offer',
    programs: [
      { id: 'pre-primary', title: 'Pre-primary', for: 'Nursery, LKG, UKG', duration: 'Ages 3 – 6', fee: 'From ₹18,000 / term', desc: 'Play-based learning, phonics and early numbers.', points: ['Activity rooms', 'Mother-teacher model', 'Half-day option'] },
      { id: 'primary', title: 'Primary', for: 'Classes 1 – 5', duration: 'Ages 6 – 11', fee: 'From ₹24,000 / term', desc: 'Strong foundations in reading, maths and science.', points: ['Reading programme', 'Hands-on maths kits', 'Art, music & yoga'] },
      { id: 'middle', title: 'Middle school', for: 'Classes 6 – 8', duration: 'Ages 11 – 14', fee: 'From ₹28,000 / term', desc: 'Lab work, projects and a choice of third language.', points: ['Science & computer labs', 'Olympiad training', 'Clubs & house system'] },
      { id: 'secondary', title: 'Secondary', for: 'Classes 9 – 10', duration: 'Ages 14 – 16', fee: 'From ₹32,000 / term', desc: 'Focused board preparation with career guidance.', points: ['Board exam practice tests', 'Career counselling', 'Remedial classes'] },
    ],
    faculty: [
      { name: 'Dr. Radha Krishna', role: 'Principal', initials: 'RK', note: '28 years in education' },
      { name: 'Mrs. Sunitha Rao', role: 'Head, Primary', initials: 'SR', note: 'Early literacy specialist' },
      { name: 'Mr. Imran Basha', role: 'Head, Science', initials: 'IB', note: 'Olympiad mentor' },
      { name: 'Ms. Priya Menon', role: 'Sports coordinator', initials: 'PM', note: 'Former state athlete' },
    ],
    gallery: [
      { photo: P('1719159381962-4170890ada4e', 'haseebm'), caption: 'Classrooms' },
      { photo: P('1481627834876-b7833e8f5570', 'itfeelslikefilm'), caption: 'Library' },
      { photo: P('1766297248084-b32bacb4a1e4', 'thefourthwxll'), caption: 'Science lab' },
      { photo: P('1622659097509-4d56de14539e', 'heyquilia'), caption: 'Sports' },
      { photo: P('1692269725836-fbd72e98883f', 'swastikarora'), caption: 'Primary wing' },
      { photo: P('1522661067900-ab829854a57f', 'kryptonitenicky'), caption: 'Teaching' },
    ],
    testimonials: [
      { text: 'Our daughter looks forward to school every single day. The teachers truly care.', name: 'Lakshmi & Ravi', role: 'Parents, Class 3' },
      { text: 'The notice board and online admission made everything so easy for us.', name: 'Farhana S.', role: 'Parent, UKG' },
      { text: 'The science lab and Olympiad training sparked my interest in physics.', name: 'Arjun T.', role: 'Class 10 student' },
    ],
    faqs: [
      { q: 'When do admissions open?', a: 'Admissions for 2027 – 28 are open now, until seats are filled. Apply online or visit the office.' },
      { q: 'Is there an entrance test?', a: 'There is no test up to Class 5. From Class 6, there is a friendly interaction with the student.' },
      { q: 'Do you provide transport?', a: 'Yes, GPS-tracked buses cover most areas of Guntur within 15 km.' },
    ],
    contact: { area: 'Arundelpet', city: 'Guntur', phone: '+91 90000 00031', email: 'admissions@greenfield.example', hours: 'Office: Mon – Sat, 8:30 am – 4 pm' },
  },

  /* ------------------------------------------------------------------ COACHING */
  {
    slug: 'coaching',
    kind: 'Coaching centre',
    usedBy: 'JEE / NEET coaching, tuition centres, competitive exam institutes',
    special: 'Course finder, results wall, batch timetable and free demo class booking',
    extra: 'coaching',
    name: 'Apex Academy',
    short: 'Apex',
    tagline: 'JEE · NEET · Foundation · Vijayawada',
    hero: { title: 'Small batches. Big ranks.', text: 'IIT-JEE and NEET coaching with batches of 40, weekly tests and doubt-clearing every day.', photo: P('1686624386665-4cd01b96d0f6', 'aswintb'), cta: 'Book a free demo class' },
    theme: { bg: '#0B1220', text: '#E8EDF5', muted: '#9AA6B8', accent: '#F97316', accentText: '#1A0B02', card: '#111A2E', line: '#1E2A44', soft: '#152038', display: '"Space Grotesk", Inter, sans-serif', dark: true },
    stats: [{ v: '1,200+', l: 'selections since 2014' }, { v: '40', l: 'students per batch' }, { v: '52', l: 'weekly tests a year' }, { v: '6 hrs', l: 'doubt desk daily' }],
    about: { title: 'Coaching that knows every student.', text: 'Our faculty are IIT and AIIMS alumni who teach in small batches. Every student gets a mentor, a weekly test report and a study plan that changes with their scores.', photo: P('1497633762265-9d179a990aa6', 'kimberlyfarmer'), points: ['Weekly tests with all-India comparison', 'Printed study material and DPPs', 'Parent report every month', 'Hostel tie-ups nearby'] },
    programsTitle: 'Courses',
    programs: [
      { id: 'jee-2y', title: 'JEE Two-Year Programme', for: 'Class 11 students', duration: '2 years', fee: '₹1,45,000 / year', desc: 'Complete Physics, Chemistry and Maths for JEE Main & Advanced with board prep.', points: ['3 hours daily, 6 days a week', 'Weekly JEE-pattern tests', 'Board exam support'] },
      { id: 'jee-1y', title: 'JEE One-Year Programme', for: 'Class 12 students', duration: '1 year', fee: '₹1,60,000', desc: 'Fast-track Class 11 + 12 syllabus with intensive test practice.', points: ['Daily practice problems', '25 full mock tests', 'Revision crash course'] },
      { id: 'neet-2y', title: 'NEET Two-Year Programme', for: 'Class 11 students', duration: '2 years', fee: '₹1,35,000 / year', desc: 'Biology, Physics and Chemistry with NCERT-first teaching.', points: ['NCERT line-by-line', 'Weekly NEET tests', 'Biology diagrams practice'] },
      { id: 'neet-rep', title: 'NEET Repeaters', for: 'After Class 12', duration: '10 months', fee: '₹1,25,000', desc: 'Full-day programme to improve your score in one focused year.', points: ['Full-day classes', 'Mentor every week', '40 full mock tests'] },
      { id: 'foundation', title: 'Foundation', for: 'Classes 8 – 10', duration: 'Weekend', fee: '₹48,000 / year', desc: 'Build strong maths and science basics for Olympiads and future JEE / NEET.', points: ['Weekend classes', 'Olympiad and NTSE prep', 'School-exam support'] },
    ],
    faculty: [
      { name: 'Mr. Srinivas Varma', role: 'Physics · IIT Bombay', initials: 'SV', note: '16 years teaching JEE' },
      { name: 'Dr. Kavitha Reddy', role: 'Biology · AIIMS', initials: 'KR', note: 'NEET mentor' },
      { name: 'Mr. Abdul Rahman', role: 'Chemistry · IIT Madras', initials: 'AR', note: 'Organic chemistry expert' },
      { name: 'Ms. Deepa Iyer', role: 'Mathematics · IIT Kharagpur', initials: 'DI', note: 'Calculus made simple' },
    ],
    gallery: [
      { photo: P('1722573783625-eceb04251036', 'adhitya_2505'), caption: 'Smart classrooms' },
      { photo: P('1544456203-0af5a69f5789', 'praveeeeeeeen'), caption: 'Self-study library' },
      { photo: P('1517673132405-a56a62b18caf', 'hudsoncrafted'), caption: 'Study material' },
      { photo: P('1686624386665-4cd01b96d0f6', 'aswintb'), caption: 'Weekly tests' },
    ],
    testimonials: [
      { text: 'The weekly tests and my mentor\'s feedback pushed me from 85 to 99.6 percentile.', name: 'Vamsi R.', role: 'JEE Main 2026' },
      { text: 'Biology classes were so clear that NCERT became easy to remember.', name: 'Harini P.', role: 'NEET 2026' },
      { text: 'We got a report every month, so we always knew where our son stood.', name: 'Mr. & Mrs. Kumar', role: 'Parents' },
    ],
    faqs: [
      { q: 'Is there a scholarship test?', a: 'Yes. The Apex Scholarship Test on Sundays gives up to 90% fee waiver based on your score.' },
      { q: 'Can I attend a class before joining?', a: 'Yes, book a free demo class for any course. No payment needed.' },
      { q: 'Are classes available online?', a: 'Foundation batches are hybrid. JEE and NEET batches are classroom-only, with recorded backups.' },
    ],
    contact: { area: 'Benz Circle', city: 'Vijayawada', phone: '+91 90000 00032', email: 'hello@apexacademy.example', hours: 'Office: Every day, 9 am – 8 pm' },
  },

  /* ------------------------------------------------------------------ ONLINE */
  {
    slug: 'online',
    kind: 'Online course platform',
    usedBy: 'Online academies, trainers, YouTubers selling courses, skill workshops',
    special: 'Course pages, a lesson player with progress tracking, a quiz and a certificate',
    extra: 'online',
    name: 'SkillNest',
    short: 'SkillNest',
    tagline: 'Short, practical online courses',
    hero: { title: 'Learn a new skill in a weekend.', text: 'Short video courses in Excel, Python, spoken English and digital marketing. Learn at your pace and earn a certificate.', photo: P('1515378791036-0648a3ef77b2', 'christinhumephoto'), cta: 'Browse courses' },
    theme: { bg: '#FAFAFF', text: '#17153A', muted: '#55537A', accent: '#6D28D9', accentText: '#FFFFFF', card: '#FFFFFF', line: '#E6E4F5', soft: '#F1EEFF', display: '"Space Grotesk", Inter, sans-serif' },
    stats: [{ v: '90k+', l: 'learners' }, { v: '4.7★', l: 'average rating' }, { v: '2 – 3 hrs', l: 'per course' }, { v: 'Free', l: 'certificate' }],
    about: { title: 'Made for busy people.', text: 'Every lesson is under 10 minutes, with key points you can revise in seconds. Finish the quiz and download your certificate.', photo: P('1516397281156-ca07cf9746fc', 'mayamaceka'), points: ['Bite-size lessons', 'Progress saved automatically', 'Quiz at the end of every course', 'Certificate with your name'] },
    programsTitle: 'Courses',
    programs: [],
    faculty: [
      { name: 'Neha Agarwal', role: 'Excel & data trainer', initials: 'NA', note: '10 years in corporate training' },
      { name: 'Karthik Raman', role: 'Python instructor', initials: 'KR', note: 'Software engineer' },
      { name: 'Anita George', role: 'Communication coach', initials: 'AG', note: 'Trained 20,000+ learners' },
    ],
    gallery: [],
    testimonials: [
      { text: 'I finished the Excel course in one weekend and used IF formulas at work on Monday.', name: 'Ramesh K.', role: 'Accounts assistant' },
      { text: 'The Python lessons are short and clear. Perfect for a complete beginner like me.', name: 'Sneha V.', role: 'B.Com student' },
      { text: 'Spoken English course helped me in my first interview.', name: 'Abdul M.', role: 'Fresher' },
    ],
    faqs: [
      { q: 'Are the courses free?', a: 'In this prototype, yes. A real academy can sell courses with UPI or card payments.' },
      { q: 'Do I get a certificate?', a: 'Yes. Complete all lessons and pass the quiz to download your certificate.' },
      { q: 'Can I learn on my phone?', a: 'Yes. Your progress is saved, so you can continue where you left off.' },
    ],
    contact: { area: 'Online', city: 'India', phone: '+91 90000 00033', email: 'learn@skillnest.example', hours: 'Support: Mon – Sat, 10 am – 6 pm' },
  },

  /* ------------------------------------------------------------------ ACADEMY */
  {
    slug: 'academy',
    kind: 'Music & dance academy',
    usedBy: 'Music, dance, art, yoga and sports academies, hobby classes, individual tutors',
    special: 'Weekly class timetable with filters and free trial class booking',
    extra: 'academy',
    name: 'Swaram Music & Dance Academy',
    short: 'Swaram',
    tagline: 'Carnatic vocal · Keyboard · Guitar · Tabla · Bharatanatyam',
    hero: { title: 'Find your rhythm.', text: 'Music and dance classes for kids and adults, taught by performing artists. Your first class is free.', photo: P('1771238113736-5954f174156b', 'anand_godini'), cta: 'Book a free trial class' },
    theme: { bg: '#FFF9F2', text: '#2A1708', muted: '#6E5644', accent: '#B45309', accentText: '#FFFFFF', card: '#FFFFFF', line: '#F0E1CF', soft: '#FCEFDF', display: '"Playfair Display", Georgia, serif' },
    stats: [{ v: '600+', l: 'students' }, { v: '5', l: 'art forms' }, { v: '12', l: 'trained teachers' }, { v: '2', l: 'annual concerts' }],
    about: { title: 'Tradition and fun, in the same room.', text: 'Swaram was started by a family of musicians to make classical and modern music accessible to everyone. Students can take graded exams and perform on stage twice a year.', photo: P('1758525863561-b33f7d5d97ff', 'silverkblack'), points: ['Batches of 6 to 10 students', 'Graded exam preparation', 'Weekend classes for working adults', 'Instruments available to practise'] },
    programsTitle: 'Classes',
    programs: [
      { id: 'carnatic', title: 'Carnatic vocal', for: 'Ages 6+ and adults', duration: '2 classes / week', fee: '₹2,000 / month', desc: 'Sarali varisai to kritis, with correct shruti and tala.', points: ['Graded syllabus', 'Annual concert', 'Online option'] },
      { id: 'keyboard', title: 'Keyboard', for: 'Ages 7+ and adults', duration: '2 classes / week', fee: '₹2,200 / month', desc: 'Read notes, play film songs and prepare for graded exams.', points: ['Western notation', 'Graded exams', 'Keyboards provided'] },
      { id: 'guitar', title: 'Guitar', for: 'Ages 10+ and adults', duration: '2 classes / week', fee: '₹2,200 / month', desc: 'Chords, strumming and your favourite songs in the first month.', points: ['Acoustic & electric', 'Song-based learning', 'Band jam sessions'] },
      { id: 'tabla', title: 'Tabla', for: 'Ages 7+ and adults', duration: '2 classes / week', fee: '₹1,800 / month', desc: 'Bols, thekas and rhythm cycles from the Hindustani tradition.', points: ['Taal practice', 'Accompaniment skills', 'Exam preparation'] },
      { id: 'bharatanatyam', title: 'Bharatanatyam', for: 'Ages 6+ and adults', duration: '2 classes / week', fee: '₹2,000 / month', desc: 'Adavus, mudras and items, building towards an arangetram.', points: ['Kids & adult batches', 'Stage performances', 'Costume guidance'] },
    ],
    faculty: [
      { name: 'Smt. Vasantha Lakshmi', role: 'Carnatic vocal', initials: 'VL', note: 'A-grade radio artist' },
      { name: 'Mr. Joel Fernandes', role: 'Guitar & keyboard', initials: 'JF', note: 'Trinity grade 8' },
      { name: 'Pt. Rajesh Mishra', role: 'Tabla', initials: 'RM', note: 'Benares gharana' },
      { name: 'Ms. Divya Nair', role: 'Bharatanatyam', initials: 'DN', note: 'Performer & choreographer' },
    ],
    gallery: [
      { photo: P('1510915361894-db8b60106cb1', 'jefflssantos'), caption: 'Guitar' },
      { photo: P('1520523839897-bd0b52f945a0', 'shotsbywolf'), caption: 'Keyboard' },
      { photo: P('1771718968046-6b8cee870812', 'thetejasagrawal'), caption: 'Tabla' },
      { photo: P('1764014792668-bc484714744f', 'atelierbyvineeth'), caption: 'Bharatanatyam' },
      { photo: P('1653246676297-98517bec8a52', 'saubhagya2304'), caption: 'Flute workshop' },
      { photo: P('1783864424950-ccca6d6d52aa', 'jay_5'), caption: 'Annual concert' },
    ],
    testimonials: [
      { text: 'My son played his first song on the guitar within a month. He practises without being asked!', name: 'Meena R.', role: 'Parent' },
      { text: 'Weekend keyboard classes are perfect for working adults like me.', name: 'Sandeep K.', role: 'Student, 34' },
      { text: 'The annual concert gave my daughter so much confidence on stage.', name: 'Padma V.', role: 'Parent' },
    ],
    faqs: [
      { q: 'Is the trial class really free?', a: 'Yes. Book any class from the timetable and attend once, free.' },
      { q: 'Do I need my own instrument?', a: 'Not at first. Keyboards, guitars and tablas are available in class. Teachers help you buy one later.' },
      { q: 'What age can my child start?', a: 'Most classes start from age 6 or 7. Guitar starts from age 10.' },
    ],
    contact: { area: 'Kondapur', city: 'Hyderabad', phone: '+91 90000 00034', email: 'hello@swaram.example', hours: 'Mon – Sun, 9 am – 8:30 pm' },
  },
];

export const getInstitute = (slug: string) => INSTITUTES.find(i => i.slug === slug);
export const totalLessons = (c: Course) => c.modules.reduce((s, m) => s + m.lessons.length, 0);
export const totalMins = (c: Course) => c.modules.reduce((s, m) => s + m.lessons.reduce((t, l) => t + l.mins, 0), 0);
