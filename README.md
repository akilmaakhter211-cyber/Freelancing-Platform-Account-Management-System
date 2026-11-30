This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## FreelanceHub Phase 1

Phase 1 provides separate frontend and backend applications plus the `/api/v1/health` endpoint.

### Frontend

1. Copy `.env.example` to `.env.local`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.

### Backend

1. Copy `backend/.env.example` to `backend/.env`.
2. Set `MONGODB_URI` before starting the server.
3. Run `npm install --prefix backend`.
4. Run `npm run dev --prefix backend`.
5. Open `http://localhost:5000/api/v1/health`.

The server starts only after MongoDB connectivity is available. MongoDB, authentication, and profile features are documented in their respective phase notes below.

## Phase 4: User Profiles

- `GET /api/v1/profiles/me` returns the authenticated user's editable profile.
- `PATCH /api/v1/profiles/me` updates only profile fields owned by the authenticated user.
- `GET /api/v1/users/:userId` returns a public profile, omits email by default, and hides private profiles.
- Hourly rates are stored as integer minor units with an ISO currency code.
- The profile editor accepts HTTP(S) profile and cover image URLs; community profiles also support authenticated Cloudinary photo uploads.

Run profile and API tests with `npm test --prefix backend`.

## Social Feed

- `/community` provides Discover and Following feeds, post search and pagination, public member timelines, text/image posts, portfolio links, likes, comments, follow controls, and shareable post links.
- Social endpoints are authenticated under `/api/v1/posts`; follow/unfollow uses `/api/v1/users/:userId/follow`. Feed queries and public suggestions omit posts and profiles marked private.
- Social post images accept JPEG, PNG, and WebP files up to 5 MB. Configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `backend/.env` to enable image uploads.
- Member timelines include cover/profile photo uploads, a photo gallery, friend requests, accepted-friend lists, and editable project showcases with up to 6 screenshots plus live and repository links. Friend APIs use `/api/v1/friends`; portfolio projects use `/api/v1/portfolio/projects`.
- `/messages` and `/api/v1/messages` provide authenticated direct conversations with public members. Messages are limited to 2,000 characters and refreshed periodically while open.
- `/portfolio` manages the signed-in member's project showcase; projects remain visible on their community profile. `/notifications` lists recipient-only friend, follow, post, comment, and message activity with read and mark-all-read controls.
- Notifications are stored without message contents, are scoped to their recipient, and link to the relevant message, post, or member profile. The header and sidebar show the unread count.
- `/earnings` and authenticated `/api/v1/payments` show milestone payment history, participant-specific transaction details, and totals grouped by currency. The figures are payment records, not withdrawable funds: Stripe Connect payouts are not implemented.
- `/settings` manages in-app alert categories and password changes; password changes require the current password and revoke refresh sessions. Profile visibility and public email controls remain in My Profile.
- Reports are stored with pending status. An admin role and moderation console are not implemented, so report review must be handled outside the application for now.
- Run focused Social Feed tests with `npm test --prefix backend`; run the frontend lint check with `npm run lint`.

## Password Recovery

- `/forgot-password` sends a one-hour, single-use reset link when the email belongs to an account; `/reset-password` validates the link and changes the password.
- Configure `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD` (or `EMAIL_PASS`), and a valid `EMAIL_FROM` in `backend/.env`. Set `CLIENT_URL` to the deployed frontend origin so reset links point to the correct app.
- The API returns a generic response whether or not an account exists. If SMTP is not configured, it reports that email delivery is unavailable; reset tokens are stored as hashes and are never returned by the API.

## Search Engine Optimization

- Set `NEXT_PUBLIC_SITE_URL` to the canonical deployed frontend origin before building; `.env.example` uses the local development URL.
- The public landing page, freelancer marketplace, and services directory publish canonical URLs, descriptive titles and summaries, Open Graph/Twitter cards, and are listed in `/sitemap.xml`.
- `/robots.txt` advertises the sitemap. Auth and private workspace routes are marked `noindex`; they are intentionally excluded from the sitemap.
- The landing page includes Organization and WebSite structured data. Search rankings depend on the deployed domain, public content, performance, and search-engine indexing; metadata alone cannot guarantee a top position.

## Marketplace: Freelancer Discovery

- `/marketplace` supports public freelancer search, category and skill filters, currency-aware hourly-rate ranges, availability filters, sorting, pagination, and profile detail dialogs.
- `GET /api/v1/freelancers` serves active freelancers with public profiles only; private profile fields and email addresses are not returned.
- Freelancers can add comma-separated service categories in My Profile.
- Marketplace freelancer profiles, services, and project operations use the backend API directly. If the API is unavailable, the UI shows an error rather than substituting demo records.
- Marketplace ratings are aggregated from submitted project reviews; unrated profiles are not assigned a default score.

## Marketplace: Services, Hiring, and Reviews

- `/services` is the dedicated service marketplace; freelancers can publish and pause listings, while clients can browse and request fixed-price or hourly work.
- Freelancers can publish and pause fixed-price or hourly service listings; clients can search by category, price, price type, and minimum rating.
- Clients submit a scope with each hiring request. Hourly request budgets are calculated server-side from the service rate and estimated hours.
- The requested freelancer can accept or decline; the client can cancel a pending request. Acceptance atomically creates a project.
- The client can mark an active project complete and submit one review for that completed project. Reviews are displayed with service listings and public freelancer profiles.
- Milestone proposals must allocate the full project budget. Clients approve or request changes, and each milestone is paid before work can start. Later milestones remain blocked until the previous milestone is paid and approved.
- Marketplace service prices and project budgets are not payment confirmations; only a verified milestone payment updates payment status.
- Stripe Checkout is restricted to test keys. A signed `checkout.session.completed` webhook verifies the amount, currency, participants, and milestone before marking payment successful. For local testing, set `STRIPE_SECRET_KEY=sk_test_...` in `backend/.env`, run `stripe listen --forward-to localhost:5000/api/v1/webhooks/stripe`, copy the printed `whsec_...` value to `STRIPE_WEBHOOK_SECRET`, restart the API, and keep the listener running.
- Test-mode charges go to the platform Stripe account. This is not escrow and does not pay freelancers; Stripe Connect, live charges, refunds, and dispute handling are not implemented. Do not describe payments as escrow or payouts.
- Projects with milestones cannot be marked complete until every milestone has been paid and approved.
- `/earnings` shows client project charges by freelancer, project, milestone, amount, and date. Payment status means Stripe confirmed a test-mode charge; it is not proof of a freelancer payout.

Demo account credentials are documented in [backend/DEMO-ACCOUNTS.md](./backend/DEMO-ACCOUNTS.md). Synthetic payment entries are marked as demo records and are not Stripe transactions.

Run the backend API, Marketplace, and milestone tests with `npm test --prefix backend`.

## Dashboard Navigation

The dashboard shell follows the DOCX layout: a collapsible 260px desktop sidebar, a mobile navigation drawer, and a top header with page search, notifications entry, and the signed-in user's account menu.

- Dashboard, Marketplace, Services, Projects, My Profile, the Social Feed, Messages, Notifications, Portfolio, Earnings, and Settings are active routes. Service listings and hiring requests are available from the Services sidebar page and the Marketplace tabs.
- Milestones are available at `/milestones`.
- The header search shortcut is `/`; sign out revokes the refresh session through the backend.
- Registration still asks for an initial freelancer or client role. The signed-in header can switch modes; the selected mode applies to the current session, is remembered as the next login's default, and grants that account the corresponding capabilities.
- Marketplace and project operations always use backend data. There is no demo-data fallback when an API request fails.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
