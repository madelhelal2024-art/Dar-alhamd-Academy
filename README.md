# Dar Alhamd LMS

The learning platform of Dar Alhamd Academy (أكاديمية دار الحمد), in Arabic and English, with four
dashboards: administration, teacher, student and parent.

It ships **empty**: no courses, exams, question banks, books or accounts. The academy's public details (contact, plan prices, FAQ, policies) come from daralhamdacademy.com and live in `lib/academy.ts` and `lib/v18.json`.
Everything is added from the administrator's dashboard. Setup guide in Arabic:
[docs/setup-ar.md](docs/setup-ar.md).

## Stack

Next.js (App Router), TypeScript, Supabase (Auth, PostgreSQL, private Storage, one signed Edge
Function), Vercel. Typeface: Cairo.

## Programmes

Arabic Language, Islamic Studies, Qur'an & Tajweed. The list is `programs` in `lib/domain.ts`.

## Addresses

| Address | Page |
| --- | --- |
| `/` | the sign-in page, or the dashboard when signed in; a home page once one is published |
| `/login`, `/forgot`, `/reset` | sign-in and passwords |
| `/lms/{admin,teacher,student,parent}` | dashboards |
| `/board` | the teacher's lesson board |
| `/library`, `/library/courses`, `/placement`, `/book-class`, `/contact`, `/blog`, `/faq` | public pages (`/ar/…` in Arabic) |
| `/pricing` | opens after the administration sets plan rates and publishes the page |

## Checks

Node.js 24.

```sh
npm ci
npm run lint
npm run check
npm test
ACADEMY_LOCAL=1 npm run build
npm run e2e        # CHROMIUM_PATH: use an installed Chromium
```

Where `verses.quran.com` (the mushaf's fonts) cannot be reached, four lesson-board tests fail.

Local mode, with no database: set `ACADEMY_LOCAL=1`, `ACADEMY_SESSION_SECRET` (over 40 random
characters) and `PREVIEW_ADMIN`, `PREVIEW_TEACHER`, `PREVIEW_STUDENT` passwords, leave
`SUPABASE_URL` empty, then `npm run dev`. Accounts are `admin@academy.test` and so on.

## Privacy

Pages are hidden from search engines until `ACADEMY_INDEX=1`. No credentials belong in this
repository. The database only accepts requests signed with this academy's own key.
