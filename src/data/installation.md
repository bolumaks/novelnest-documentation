# Installation Guide

NovelNest is split into three projects that share one backend:

1. **Backend API** (`novelnest-backend`) – Node.js/Express/MongoDB
2. **Web application** (`novelnest-web`) – admin & author panels
3. **Mobile app** (`novelnest`) – Expo / React Native

Install and configure them in order: **backend first**, then the web app or mobile app.

---

## Step 1: Prerequisites

- Node.js 24 and npm (or pnpm) for the setup below
- MongoDB replica set (local or [Atlas](https://www.mongodb.com/cloud/atlas/register)) for transactions
- [Cloudinary](https://cloudinary.com/users/register_free) account
- [Resend](https://resend.com/signup) account with a verified sender domain
- [Expo](https://docs.expo.dev/get-started/installation/) and [EAS CLI](https://docs.expo.dev/eas/) for mobile builds
- Android Studio / Xcode for device builds

See the [Prerequisites](/docs/prerequisites) page for details.

---

## Step 2: Backend API

```bash
git clone <your-backend-repo> novelnest-backend
cd novelnest-backend
npm ci
cp env.example .env
```

In `.env`, set `DB_URI` to your replica-set connection string. Generate a different secret for each of `JWT_SECRET_USERS`, `JWT_REFRESH_SECRET_USERS`, `JWT_SECRET_ADMIN`, and `JWT_REFRESH_SECRET_ADMIN`. Set `ADMIN_ACCOUNT_EMAIL` and an initial `ADMIN_ACCOUNT_PASSWORD` of at least eight characters. The API creates the first admin and missing settings before it starts serving requests.

Set `CLIENT_URL` to the web app's origin. Configure Cloudinary for uploads and `RESEND_KEY` and `RESET_EMAIL_FROM` for reset messages. For Google sign-in, store verification, and rewarded ads, complete the provider settings in the [Backend guide](/docs/backend).

```bash
npm run dev
```

With the sample `PORT=3000`, the API base URL is `http://localhost:3000/api`. If you change the port, update both clients.

Verify it with:

```bash
curl http://localhost:3000/health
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
VITE_BACKEND_URL=http://localhost:3000/api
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

Open `http://localhost:5272`. Log in at `/auth/admin` with the initial admin credentials. For author Google sign-in, enable Google in Firebase Authentication and include its OAuth web client ID in the backend’s `GOOGLE_CLIENT_IDS`.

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

- Set `EXPO_PUBLIC_API_URL` to an API URL reachable from the phone, including `/api`. For local testing, use your computer's LAN address in place of `localhost`.
- `app.json` → app name, slug, bundle identifiers
- AdMob app/unit IDs in `app.json` and `constants/constants.ts`
- Supply `google-services.json` for Android and the iOS Firebase configuration using the `GOOGLE_SERVICES_PLIST` build file variable. `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` can override the web client ID read from the Android file.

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
- **Login fails**: after upgrading, sign in again. If startup fails, check the four distinct signing keys and the initial admin credentials. For a Google login failure, check the web client ID allowlist
- **Images don't upload**: verify Cloudinary credentials
- **Emails not sent**: verify the Resend API key and domain verification
- **Ads/subscriptions don't appear**: use a development build (not Expo Go) and real AdMob/IAP product IDs

If you still need help, check the [FAQ](/docs/faqs) or [contact support](/docs/support).
