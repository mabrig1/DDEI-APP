# Destiny Skills Bridge

**Global Skills. Dollar Opportunities. African Futures.**

Destiny Skills Bridge bridges the gap between African youth and global economic opportunity. The platform teaches in-demand digital skills, builds an AI-powered international portfolio, and lists vacancies from employers an administrator has checked.

## Project Structure

```
ddei-app/
├── frontend/
│   ├── index.html          # Single-file Tailwind (CDN) frontend — landing page, auth, application form,
│   │                        # AI Advisor chat, Premium/Paystack upgrade, Portfolio Builder, Job Openings
│   ├── affiliates.html     # Affiliate sign-up and dashboard
│   ├── admin-work.js       # Admin screens for vacancies, placements and affiliates
│   └── dsb-backup.js       # Read-only failover to the Appwrite backup backend
├── backend/
│   ├── src/
│   │   ├── config/db.js            # MongoDB connection
│   │   ├── config/appwrite*.js     # Appwrite backup backend client & schema
│   │   ├── models/                 # User, Application, Subscription (Mongoose)
│   │   ├── controllers/             # Route handlers (auth, applications, advisor, payments, skills, portfolio)
│   │   ├── routes/                  # Express routers mounted under /api/*
│   │   ├── middleware/              # JWT auth (required/optional), error handling
│   │   ├── data/                    # Static skill tracks & courses
│   │   ├── utils/advisorEngine.js   # Simulated AI Advisor reply logic
│   │   ├── utils/courseCoachAgent.js # Tool-using, lesson-grounded course coach
│   │   └── server.js                # App entrypoint
│   ├── package.json
│   └── .env.example
└── README.md
```

## Features

- **Authentication** — JWT-based register/login with bcrypt password hashing
- **Skills Selection** — Tier 1 (Fast Start) and Tier 2 (High Growth) tracks with NGN & USD earning potential
- **Application/Onboarding** — apply to a skill track / cohort
- **AI Advisor Chat** — simulated, context-aware career and skills guidance
- **Agentic Learning Lab** — contextual lesson Q&A, simple explanations, practical examples,
  retrieval practice, progress-aware study plans and teach-back feedback. It uses OpenRouter's
  free-model router when configured and keeps a deterministic no-cost fallback.
- **Interactive learning tools** — saved lesson notes, browser read-aloud and spaced-review cards
  with increasing review intervals
- **Work With Us recruitment portal** — “Earn While You Learn” opportunity tracks, secure applicant
  intake, duplicate protection, admin review notes/status pipeline and email notifications
- **Job openings** — real vacancies only. Publishing requires stated pay, a closing date, a way to apply and a
  note of how the employer was checked. Listings leave the site on their closing date
- **Affiliate programme** — open to graduates and others aged 18+; admin approval, `DDEI-` codes that work on DDEI and
  HostRx, a 14-day hold before commission is payable, refund cancellation, saved bank details and a payout queue. Payouts
  are bank transfers made outside the app. The HostRx Worker reports paid orders to `POST /api/affiliates/hostrx-sales`;
  set the same `HOSTRX_SALES_SECRET` on both. The hold, saved payout details and share messages follow ideas from
  [Refferq](https://github.com/Refferq/Refferq) (MIT); no Refferq code is used. Older `UNN-` codes are still tracked and paid by the academic service
- **Field marketers** — chosen by an admin from approved affiliates. They earn a ₦50,000 salary, on top of commission, for
  each month with 4 or more HostRx sales of ₦150,000 or more; the expected minimum is 3. The amounts are in
  `backend/src/utils/fieldMarketers.js` and are repeated on `affiliates.html`. Salaries are recorded after a bank transfer.
  They are not counted as employment until an admin records a placement with evidence
- **AgentOS connection** — the owner's private dashboard reads the affiliate and recruitment programme from
  `GET /api/agentos/programme` and can approve, decline or change the status of applications. Set the same random secret as
  `AGENTOS_SECRET` here and `DDEI_AGENTOS_SECRET` there; it is closed until then. Bank details, emails and payouts never
  leave the DDEI admin
- **Impact reporting** — confirmed jobs, contracts and traineeships are reported separately from commission-based affiliates
- **Course Studio** — records and narrates promo tutorials and short promos of the courses around the clock, for YouTube, Shorts, Reels
  and TikTok. It runs on your own computer; see [course-studio](course-studio/README.md)
- **Payments** — Paystack integration for Premium subscriptions (monthly/yearly)
- **Premium features** — AI-powered Portfolio Builder and AI Advisor
- **Download backup** — Admin → Overview saves every record except sign-in secrets as one compressed file. Put missing
  records back with `npm run backup:restore -- <file>` in `backend/` (reports only, until you add `--confirm`)
- **Appwrite backup backend** — MongoDB is continuously mirrored to Appwrite Cloud, and the public site
  falls back to that mirror (read-only) if the primary API goes down. See [docs/APPWRITE_BACKUP.md](docs/APPWRITE_BACKUP.md)

## Running locally

### Backend

```bash
cd backend
npm install
cp .env.example .env   # set MONGODB_URI, JWT_SECRET, PAYSTACK_SECRET_KEY
npm run dev             # starts on http://localhost:5000
```

To enable generative Course Coach responses, set `OPENROUTER_API_KEY` and optionally
`OPENROUTER_MODEL` (defaults to `openrouter/free`). The course tools continue to work without a key.

Optional — enable the Appwrite backup backend (set `APPWRITE_API_KEY` in `.env` first):

```bash
npm run appwrite:provision   # create the backup database, tables and indexes
npm run appwrite:sync        # seed it from MongoDB
```

### Frontend

`frontend/index.html` is a static file — open it directly in a browser, or serve it with any static file server. It talks to the backend via `API_BASE_URL` (defaults to `http://localhost:5000`; override by setting `window.DSB_API_BASE_URL` before the script runs, e.g. in a `<script>` tag for production deployments).

The build (`node build.js`) also bakes in the Appwrite failover config and copies `dsb-backup.js` into `dist/`,
so a deployed frontend can still serve public content when the backend is unreachable.

See `backend/README.md` for the full API reference,
[docs/DEPLOY_BACKEND_VERCEL.md](docs/DEPLOY_BACKEND_VERCEL.md) for running the API on Vercel,
and [docs/APPWRITE_BACKUP.md](docs/APPWRITE_BACKUP.md) for the backup backend.
