# HealthTracker Web
The web app for **HealthTracker**: log workouts, set goals, watch your progress on charts and earn streaks and badges. Built with Vue 3 and deployed on Netlify. All the data comes from the separate HealthTracker REST API.

| | |
|---|---|
| **Live site** | https://health-tracker-web-0euw.netlify.app |
| **Backend repo** | https://github.com/amycomynshaugh03/health-tracker-rest |
| **Live API** | https://health-tracker-rest-git-agile-26-amy-comynshaugh.apps.ocp-rh-ai.waltoninstitute.ie |

---

## Pages

| Page | Path | What you can do |
|---|---|---|
| Log in / Register | `/login`, `/register` | Create an account or log in. Errors from the API (wrong password, email taken) are shown on the form |
| Home dashboard | `/` | Totals (activities, minutes, calories), your current streak, the activity chart (7 / 30 / 90 days) and a goal chart |
| My activities | `/activities` | List, add, edit and delete your workouts |
| Activity | `/activities/:id` | View and edit one activity |
| My goals | `/goals` | **Current** and **Previous** tabs, add/edit/delete goals, a progress bar, a status, "X to go · Y days left · Z a day needed" and a predicted finish date (red if it's after the end date) |
| My badges | `/badges` | Current and best streak, "X of 7 earned" with a progress bar, and every badge, earned ones with the date and locked ones greyed out |
| My profile | `/profile` | Your name, email and user id |
| Edit details | `/users/:id` | Update your name and email, or delete your account |

### Own feature: Streaks & Achievements
- The current streak shows on the home page and the badges page
- The badges page shows every badge with how to earn it, so users know what to aim for
- The streak refreshes after you add or delete an activity, so it's always up to date
- How streaks and badges are worked out is explained in the [backend README](https://github.com/amycomynshaugh03/health-tracker-rest#own-feature-streaks--achievements)

---

## Tech stack

| | |
|---|---|
| **Vue 3** (Options API) | Pages and components |
| **Vue Router** | Page navigation and the login guard |
| **Axios** | Calls to the REST API |
| **Chart.js** | The activity and goal charts |
| **Bootstrap 5** + **Font Awesome** | Layout, styling and icons |
| **Vite** | Dev server and production build |

---
## CI

| Workflow | What it does |
|---|---|
| [ci.yml](.github/workflows/ci.yml) **Build Frontend** | Runs `npm ci` and `npm run build` on every push and PR to `main`, so a broken build can't be merged |
| [ai-review.yml](.github/workflows/ai-review.yml) **AI Code Review** | PR-Agent (Gemini) reviews every pull request |

### AI code review on this repo
| Suggestion | Decision | What I did |
|---|---|---|
| Comparing `predictedFinish` with `endDate` as text was unreliable, because `endDate` comes back as a full date-time | Accepted | Compare only the `yyyy-MM-dd` part of both |
| `num()` would crash on a `null` value |  Accepted | `num()` returns 0 for null |
| The dashboard PR used chart components that weren't in the diff |  Accepted | Moved them from the wrong folder into `src/components` and committed them |

The full table for both repos is in the [backend README](https://github.com/amycomynshaugh03/health-tracker-rest#ai-code-review).

---

## Known issues and limits

- **Token in localStorage:** simple and survives a refresh, but it could be read by a cross-site scripting attack. An httpOnly cookie would be safer
- **No automated frontend tests:** the app is checked by the CI build and by the backend's API tests, which use the same requests the web app makes
- **Sessions last 24 hours:** after that you're sent back to log in
- **Dates use the server's time zone** for streaks and "today"

---

## Author

Amy Comyns Haugh (20103780@setu.ie) Agile Software Development, SETU
