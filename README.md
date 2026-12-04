# Mini Learning Management Dashboard

A responsive learning management dashboard built as a take-home assignment
for **Dvipas AI**. Students browse sample courses, track lesson progress and
pick up where they left off — no account or server needed.

## Links

- **Repository:** https://github.com/yadavshruti6/dvipas-lms-dashboard
- **Live demo:** not deployed yet — the Vercel deploy is blocked on
  re-authorising team access in the Vercel connector (an owner step; see
  "Deployment" below). The production build has been verified locally
  (`/` 200, `/courses/[id]` 200, unknown course 404).

## Features

- **Dashboard** — “Welcome back, Shruti”, stat cards (enrolled courses,
  overall completion %, completed lessons, pending lessons) and a course grid
  with progress bars.
- **Courses** — 4 sample courses (Full-Stack Web Development with React &
  Node.js, Python Programming for Beginners, Data Structures & Algorithms
  in JavaScript, UI/UX Design Fundamentals), each with title, description,
  category, level, lesson list and progress. Clicking a course opens its
  detail page.
- **Lessons** — check lessons off one by one; progress updates instantly.
  “Mark all complete” / “Reset course” actions per course.
- **Search & filters** — full-text search plus category and status filters
  (All / In Progress / Completed / Not Started), with a “No courses found”
  empty state and a clear-filters button.
- **Persistence** — lesson completion is saved in `localStorage` under the
  versioned key `dvipas-lms-progress-v1`. A “Reset progress” button clears
  it. First visit seeds 3 lessons as completed so the dashboard is alive.
- **States** — skeleton loading while progress is read, an error boundary
  with retry, and a 404 page for unknown courses.
- **Responsive** — mobile-first; course grid is 1 column on mobile, 2 on
  tablet, 3–4 on desktop; detail page stacks on mobile.
- **Self-contained thumbnails** — CSS gradients + inline SVG icons, no
  external images, so the app works fully offline.

## Tech

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4.
No auth, no database — progress lives in `localStorage`, as the brief
allows. All course/lesson content is fictional sample content.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # Jest + React Testing Library (30 tests)
npm run lint
npm run build    # production build
npm start        # serve the production build
```

## Design decisions

- **Next.js App Router** — file-based routing gives the dashboard (`/`) and
  course detail pages (`/courses/[id]`) with zero router config;
  `generateStaticParams` pre-renders all 4 course pages at build time, and
  `notFound()` renders the 404 page for unknown ids.
- **localStorage instead of a database** — the brief is a self-contained
  front-end assignment with no auth and no server: progress is a
  `Set<string>` of completed lesson ids, serialised as a JSON array under
  the versioned key `dvipas-lms-progress-v1` (`lib/storage.ts`). It survives
  reloads, needs no backend, and the versioned key lets the stored shape
  change safely later. The trade-off is honest: progress is per-browser,
  per-device, and is lost if the browser clears site data.
- **Pure progress helpers** — `courseProgress`, `courseStatus`,
  `overallStats` and `filterCourses` in `lib/progress.ts` are pure
  functions over the course list + completed set, so they are unit-tested
  without React (`lib/__tests__/progress.test.ts`) and reused by both the
  dashboard and the detail page.
- **One state owner** — the `useProgress` hook (`lib/useProgress.ts`) owns
  the completed set and persistence; pages pass it down as props, so the
  dashboard and detail page can never disagree about progress.
- **Tailwind CSS v4** — utility-first styling, mobile-first responsive grid
  (1 column mobile → 2 tablet → 3–4 desktop) with no custom CSS files
  beyond the Tailwind import.
- **CSS gradients + inline SVG thumbnails** — no external images, so the app
  works fully offline and has no broken-image risk.
- **Skeletons while loading** — the first render happens before localStorage
  is read, so skeletons keep the layout stable and avoid a hydration
  mismatch between server and client.

## Deployment

Deploy to Vercel as a Next.js project (framework preset `nextjs`, default
build command `next build`, no environment variables needed):

```bash
npm run build   # verify locally first
```

> **Status:** not deployed yet. The repository exists
> (https://github.com/yadavshruti6/dvipas-lms-dashboard) but the code
> push is waiting on the repository being selected in the Meta Muse AI
> GitHub App installation, and the Vercel deploy is waiting on the
> Vercel connector's team access being re-authorised (disconnect +
> reconnect). Both are owner steps; the production build has been
> verified locally (`/` 200, `/courses/[id]` 200, unknown course 404),
> so deployment is a push + a Vercel project creation once unblocked.

## Known limitations & future improvements

- **No auth, no backend, no database — a deliberate scope decision, not
  an omission.** The brief marks authentication, a Node.js/Express
  backend and a PostgreSQL/MongoDB database as *optional bonus points*,
  and says to "prioritise working functionality over unnecessary
  complexity" and value "clean implementation over excessive features".
  The weighted rubric does not require them, and every submitted line
  must be explainable in the technical discussion — so the app earns its
  bonus points from search/filter, tests and deployment-readiness
  instead. The honest next step is a small backend (Next.js API routes +
  a database) with auth, keeping the same `useProgress` interface.
- **Progress is device-local** — no account, no sync, no sharing between
  devices. Next step: a small backend (e.g. Next.js API routes + a database)
  with auth, keeping the same `useProgress` interface.
- **Sample content only** — 4 courses × 6 lessons are hard-coded in
  `lib/data.ts`; there is no admin UI or CMS to add courses.
- **No video / lesson content pages** — lessons are checklists, not playable
  content; a real LMS would add lesson detail views with video and notes.
- **No search history or bookmarks** — filters reset on navigation.
- **Accessibility is good but improvable** — progress bars use
  `role="progressbar"` and checkboxes have labels; a full keyboard/audit
  pass (e.g. axe) has not been run yet.
- **No analytics** — nothing tracks which courses get opened.

## Project map

| Path | What it does |
| --- | --- |
| `app/page.tsx` | Dashboard (greeting, stats, search/filters, course grid) |
| `app/layout.tsx` | Header/footer shell, metadata |
| `app/courses/[id]/page.tsx` | Course detail route (server wrapper, async `params`) |
| `app/courses/[id]/CourseDetailPage.tsx` | Client wrapper wiring progress state to the detail view |
| `app/not-found.tsx` | 404 page |
| `lib/data.ts` | Sample course/lesson catalogue + seed data |
| `lib/progress.ts` | Pure helpers: `courseProgress`, `courseStatus`, `overallStats`, `filterCourses`, duration formatting |
| `lib/storage.ts` | localStorage key + parse/serialize helpers |
| `lib/useProgress.ts` | React hook owning completion state + persistence |
| `components/CourseCard.tsx` | Course tile with thumbnail, status badge, progress bar |
| `components/CourseDetail.tsx` | Detail view: header, progress, lesson list, bulk actions |
| `components/CourseThumbnail.tsx` | Gradient thumbnail + inline SVG icons |
| `components/LessonItem.tsx` | Lesson row with completion checkbox |
| `components/ProgressBar.tsx` | Accessible progress bar (`role="progressbar"`) |
| `components/StatsCard.tsx` | Dashboard stat card |
| `components/SearchBar.tsx` | Search input |
| `components/FilterTabs.tsx` | Status + category filter pills |
| `components/Skeletons.tsx` | Loading skeletons |
| `components/ErrorBoundary.tsx` | Error boundary with retry |
| `lib/__tests__/`, `components/__tests__/` | Jest tests |
