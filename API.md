# API contract

Base: `VITE_API_URL`. All responses: `{ "data": ... }`. If the API is missing/empty, the UI uses `src/data.js`.
Seed each table with the values from `src/data.js`.

## Public (used by the UI)
| Method | Path | Response `data` |
|---|---|---|
| GET | /api/profile | `{ name, role, tagline, about: string[], experienceYears, email, github, linkedin, available }` |
| GET | /api/skills | `[{ group, items: string[] }]` |
| GET | /api/services | `[{ title, text, icon }]` icon: layers\|card\|radio\|cpu |
| GET | /api/projects | `[{ title, text, tags: string[], link, repo }]` |
| GET | /api/experience | `[{ role, org, period, text }]` |
| POST | /api/contact | body `{ name, email, message }` → 201 |

## Admin (for editing later; JWT/Bearer auth)
| Method | Path | Body |
|---|---|---|
| POST | /api/admin/login | `{ email, password }` → `{ token }` |
| PUT | /api/admin/profile | same shape as GET profile |
| POST / PUT /:id / DELETE /:id | /api/admin/skills, /services, /projects, /experience | same item shapes (+ optional `order`) |
| GET | /api/admin/messages | list of contact messages |
