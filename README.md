# Trinity Educational (Prototype)

A prototype by [Trinity Tech](https://trinity-tech.vercel.app) that explains **what an educational website is** and shows **4 sample websites**: a school, a coaching centre, an online course platform and a music & dance academy.

## Home page

- What an educational website does: families check you online before they visit
- Pamphlets & WhatsApp groups vs your own website
- Cards for each model and what every education site includes

## The 4 websites

| Model | Made-up institute | Special feature |
|---|---|---|
| School | Greenfield Public School | Notice board with filters, 3-step online admission form, fee structure |
| Coaching centre | Apex Academy | Course finder, toppers wall, batch timetable, free demo class booking |
| Online courses | SkillNest | 4 courses with course pages, a lesson player with saved progress, a final quiz and a printable certificate |
| Music & dance academy | Swaram Music & Dance Academy | Weekly timetable with filters, tap a class to book a free trial |

Each website also has a photo hero, stats, about, programmes / classes with fees, faculty, gallery, testimonials, FAQ and contact with Google Maps directions.

Institutes, people, fees, results, notices and reviews are made up; faculty and toppers use drawn initials, not photos. Photos are free-to-use images from [Unsplash](https://unsplash.com/license), credited in each site's footer. Forms, progress and certificates save only in the visitor's browser and nothing is sent.

## Edit or add an institute

All content is in `src/institutes.ts`.

## Run locally

```
npm install
npm run dev
```

Opens on http://127.0.0.1:4300.

## Deploy on Vercel

Import this repository as a new Vercel project (framework: Vite). Build command `npm run build`, output folder `dist`. No environment variables needed.
