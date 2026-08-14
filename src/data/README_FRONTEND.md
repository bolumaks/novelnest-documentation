# NovelNest Web Application (Admin & Author Panels)

This is the web frontend for the NovelNest platform. It is built with **React 19 + Vite + TypeScript** and connects to the NovelNest backend API to provide:

- An **admin panel** for managing users, authors, novels, collections, payments, and platform settings
- An **author panel** for writing and managing novels, publishing chapters, and tracking earnings
- **Authentication** for admins and authors (email/password plus Google sign-in)

---

## Features

### Admin Panel

- Dashboard with platform statistics (users, authors, novels, chapters, views, posts, comments, earnings)
- User management with search, filtering, and pagination
- Author management with per-author stats (novels, views, followers, earnings)
- Novel management with status badges and delete actions
- Collection management (create, edit, add/remove novels)
- Payments management: earnings summary, pending/completed payouts, process payout
- Platform settings: configurable earning rates and premium coin cost

### Author Panel

- Author dashboard with stats and novel cards
- Create and edit novels (cover upload, genre, tags, descriptions)
- Chapter list per novel with a **rich text editor (TipTap)** and premium toggle
- Earnings page with balances, monthly chart, payout history, and payout request dialog

### Authentication

- Admin login (`/auth/admin`)
- Author/user login with email/username or Google (`/auth/login`)
- Sign up (`/auth/signup`)
- Forgot/reset password with emailed OTP
- Public pages: account deletion and privacy policy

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
    secure-storage.tsx        # Encrypted token storage
    interface.ts              # TypeScript interfaces
  hooks/                      # use-token, use-theme, use-google-auth, use-tiptap-editor
```

---

## Prerequisites

- Node.js **18+** (pnpm recommended)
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
   VITE_BACKEND_URL=http://localhost:8099/api
   VITE_SECRET_KEY=your_encryption_secret
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   ```

3. **Create the admin account**

   The backend has no public admin-registration endpoint. Seed the first admin in the backend's MongoDB (or enable `createAdminAccount()` in the backend with `ADMIN_ACCOUNT_EMAIL` / `ADMIN_ACCOUNT_PASSWORD`), then log in at `/auth/admin`. You can verify the backend is reachable with Postman:

   ![Postman request to the backend](/postman.png)
   _A POST request to the backend API from Postman, used to confirm the API is running before logging into the web app._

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
- Set `VITE_SECRET_KEY` to a strong, stable value; changing it invalidates stored tokens
- Configure the Firebase authorized domains for your production origin
- Deploy the static build to Vercel, Netlify, or any static host (see `vercel.json` for SPA routing)
- Make sure the backend `CLIENT_URL` CORS allowlist includes the web app's origin
