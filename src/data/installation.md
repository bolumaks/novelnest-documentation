# Installation Guide

NovelNest is split into three projects that share one backend:

1. **Backend API** (`novelnest-backend`) – Node.js/Express/MongoDB
2. **Web application** (`novelnest-web`) – admin & author panels
3. **Mobile app** (`novelnest`) – Expo / React Native

Install and configure them in order: **backend first**, then the web app or mobile app.

---

## Step 1: Prerequisites

- Node.js **18+** and npm (or pnpm)
- MongoDB instance (local or [Atlas](https://www.mongodb.com/cloud/atlas/register))
- [Cloudinary](https://cloudinary.com/users/register_free) account
- [Resend](https://resend.com/signup) account (or SMTP)
- [Expo](https://docs.expo.dev/get-started/installation/) and [EAS CLI](https://docs.expo.dev/eas/) for mobile builds
- Android Studio / Xcode for device builds

See the [Prerequisites](/docs/prerequisites) page for details.

---

## Step 2: Backend API

```bash
git clone <your-backend-repo> novelnest-backend
cd novelnest-backend
npm install
```

Copy `.env.example` to `.env` and fill in `DB_URI`, `JWT_SECRET_USERS`, `JWT_SECRET_ADMIN`, Cloudinary keys, `RESEND_KEY`, and `CLIENT_URL` (see the [Backend documentation](/docs/backend) for the full list and setup screenshots).

```bash
npm run dev
```

The API is now running at `http://localhost:<PORT>/api` (default `7980`, or `8099` if you keep the sample `.env`).

Verify it with:

```bash
curl http://localhost:8099/health
```

---

## Step 3: Web Application

```bash
git clone <your-web-repo> novelnest-web
cd novelnest-web
npm install
```

Create `.env.local` with:

```env
VITE_BACKEND_URL=http://localhost:8099/api
VITE_SECRET_KEY=your_encryption_secret
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Start the dev server:

```bash
npm run dev
```

Open `http://localhost:5272`. Log in as an admin at `/auth/admin` (seed the admin account in the backend first — see the [backend docs](/docs/backend)).

Build for production:

```bash
npm run build
```

---

## Step 4: Mobile App

```bash
git clone <your-app-repo> novelnest
cd novelnest
npm install
```

Configure:

- `constants/constants.ts` → `BASE_URL` (backend API URL)
- `app.json` → app name, slug, bundle identifiers
- AdMob app/unit IDs in `app.json` and `constants/constants.ts`
- `google-services.json` in the project root (Android)

Run with Expo:

```bash
npx expo start
```

Build a development client for ads/IAP/push features:

```bash
eas login
eas build --profile development --platform android
npx expo start --dev-client
```

See the [Mobile App documentation](/docs/mobile-app) for full details, including premium products and push notifications.

---

## Step 5: Documentation Site (Optional)

The documentation you are reading is itself a Vite + React app:

```bash
git clone <your-docs-repo> novelnest-documentation
cd novelnest-documentation
npm install
npm run dev
```

Content lives in `src/data/*.md`; pages are wired in `src/App.tsx`.

---

## Troubleshooting

- **API unreachable from the web app**: check `VITE_BACKEND_URL` and the backend `CLIENT_URL` CORS allowlist
- **Login fails**: confirm the admin/user was created in the backend database and that `JWT_SECRET_*` values are stable
- **Images don't upload**: verify Cloudinary credentials
- **Emails not sent**: verify the Resend API key and domain verification
- **Ads/subscriptions don't appear**: use a development build (not Expo Go) and real AdMob/IAP product IDs

If you still need help, check the [FAQ](/docs/faqs) or [contact support](/docs/support).
