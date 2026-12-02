# NovelNest Web Application (Admin & Author Panels)

This is the web frontend for the NovelNest platform. It is built with **React 19 + Vite + TypeScript** and connects to the NovelNest backend API to provide:

- An **admin panel** for managing users, authors, novels, collections, payments, and platform settings
- An **author panel** for writing and managing novels, publishing chapters, and tracking earnings
- **Authentication** for admins by email and password, and for authors by password or Google sign-in

---

## Features

### Admin Panel

- Dashboard with platform statistics (users, authors, novels, chapters, views, posts, comments, earnings)
- User management with search, filtering, and pagination
- Author management with per-author stats (novels, views, followers, earnings)
- Novel management with status badges and delete actions
- Create collections, edit your own collections, and add or remove novels. Admins can also maintain older collections with no recorded owner.
- Payments management: earnings summary, pending/completed payouts, process payout
- Platform settings: configurable earning rates and premium coin cost

### Author Panel

- Author dashboard with stats and novel cards
- Create and edit novels (cover upload, genre, tags, descriptions)
- Chapter list for the author's own novels with a **rich text editor (TipTap)** and premium toggle. Authors can change the title, text and premium status. The backend calculates views and earnings.
- Earnings page with balances, monthly chart, payout history, and payout request dialog

When a reader earns a view credit, the author's balance increases by the configured rate. The same reader can credit each novel and each chapter once per UTC day. The author’s own views are excluded.

Enter a positive amount within the available balance in **Request Payout**. The request reserves the funds and appears as pending. Retrying the same request reuses its reference. In the admin payments panel, processing the pending payout records completion once.

> **Screenshot to add here** — Show the author’s available balance and request dialog beside the matching pending row in the admin payments panel. Use a test payout and hide personal details.

### Authentication

- Admin login (`/auth/admin`)
- Author/user login with email/username or Google (`/auth/login`)
- Sign up (`/auth/signup`)
- Request a code for the account email. The reset form submits that same email, the six-digit code and a new password of at least eight characters. The code expires after ten minutes.
- Public pages: account deletion and privacy policy

Google sign-in sends the Google provider's ID token from the Firebase popup or redirect to the backend. The API validates it against `GOOGLE_CLIENT_IDS`. The browser stores separate access and refresh tokens for user and admin sessions. After an access token expires, the client rotates the token pair and retries the request. On upgrade from an older release, sign in again.

---

## Tech Stack

- **Framework**: React 19 + Vite + TypeScript
- **Routing**: TanStack Router (file-based routes)
- **Data Fetching**: TanStack Query + Axios
- **State**: Zustand
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Forms**: React Hook Form + Zod validation
- **Editor**: TipTap (headings, lists, blockquote, code block, images, links, highlight, alignment, sub/superscript)
- **Auth**: JWT (stored encrypted with CryptoJS) + Firebase Google Authentication
- **Charts**: Recharts
- **Animations**: Framer Motion / Motion
- **Notifications**: Sonner toasts

---

## Project Structure (Key Parts)

```text
src/
  routes/
    index.tsx                 # Landing page
    dashboard.tsx             # Role chooser
    auth/                     # login, signup, admin, forgot-password
    admin/                    # dashboard, users, authors, novels, collections, payments, settings
    author/                   # dashboard, novels, chapters, earnings
    account-deletion.tsx      # Public policy page
    privacy-policy.tsx        # Public policy page
  components/
    dashboard/                # header, stat cards, novel cards
    tiptap-*/                 # rich text editor UI and nodes
  lib/
    constants.ts              # API endpoints
    controller.ts             # Axios helpers
    firebase.ts               # Firebase auth setup
    store.ts                  # Zustand stores
    session.ts                # Role-specific sessions and refresh handling
    secure-storage.tsx        # Browser token storage
    interface.ts              # TypeScript interfaces
  hooks/                      # use-token, use-theme, use-google-auth, use-tiptap-editor
```

---

## Prerequisites

- Node.js 24 for the documented setup (pnpm recommended)
- The NovelNest backend running and reachable
- A Firebase project with Google Authentication enabled (for Google sign-in)
- Environment variables configured (see below)

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Configure environment**

   Copy `.env` values into `.env.local`:

   ```env
   VITE_BACKEND_URL=http://localhost:3000/api
   VITE_SECRET_KEY=your_encryption_secret
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   ```

3. **Sign in as the first admin**

   Set `ADMIN_ACCOUNT_EMAIL` and `ADMIN_ACCOUNT_PASSWORD` in the backend environment and start the API. On a fresh database it creates the admin and default settings. Check `GET /health`, then use those credentials at `/auth/admin`. Authors use `/auth/login`.

4. **Run in development**

   ```bash
   npm run dev
   ```

   Starts the Vite dev server at `http://localhost:5272`.

5. **Build and preview**

   ```bash
   npm run build
   npm run preview
   ```

---

## Modifying the Project

- **Add a page/route**: create a file under `src/routes` (TanStack Router file-based routing)
- **Update API calls**: modify `src/lib/controller.ts` or `src/lib/constants.ts`
- **Update state**: edit Zustand stores in `src/lib/store.ts`
- **Update styling**: change `src/index.css`, `src/App.scss`, or Tailwind theme configuration
- **Editor customization**: adjust the TipTap components under `src/components/tiptap-*`

---

## Deployment Notes

- Replace `VITE_BACKEND_URL` with the production API URL before building
- Keep `VITE_SECRET_KEY` stable for browser storage. Vite exposes `VITE_*` values in the client bundle. Generate independent backend-only JWT keys.
- Configure the Firebase authorized domains for the production origin and add the OAuth web client ID to the backend’s `GOOGLE_CLIENT_IDS`
- Deploy the static build to Vercel, Netlify, or any static host (see `vercel.json` for SPA routing)
- Make sure the backend `CLIENT_URL` CORS allowlist includes the web app's origin
