# Dar Alhamd LMS

Empty learning-platform shell for Dar Alhamd Academy: sign-in page and the three role dashboards
(Student, Instructor, Admin), each section showing an empty state. **No content, data,
authentication or payments are connected.** Do not use with real learners until the security and
privacy gates are met.

## Stack

Next.js 15 (App Router, static), TypeScript strict, Tailwind CSS v4. Brand tokens and the Cairo font
follow the Dar Alhamd brand book. English-only UI.

## Routes

| Route                                                                            | Page                        |
| -------------------------------------------------------------------------------- | --------------------------- |
| `/`                                                                              | redirects to `/login/`      |
| `/login/`                                                                        | sign-in (UI only, disabled) |
| `/student/`, `/student/{courses,sessions,assignments,progress,notifications}/`   | Student                     |
| `/instructor/`, `/instructor/{learners,lessons,sessions,reviews,notifications}/` | Instructor                  |
| `/admin/`, `/admin/{users,courses,sessions,reports,audit}/`                      | Admin                       |

Sections are defined in `src/config/navigation.ts`; all UI copy is in `src/config/strings.ts`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # typecheck + lint + format check
npm run build
```

## Privacy

Every response is sent with `X-Robots-Tag: noindex, nofollow` and robots.txt disallows all
crawlers. No credentials belong in this repository: use environment secrets.

## Next steps

Authentication and role-based authorization on the server (Supabase with row-level security), the
data model (users, courses, groups, enrollments, sessions, assignments, submissions), then content.
