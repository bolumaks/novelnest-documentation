# Installation Guide

Your download contains four folders:

| Folder | What it is |
| --- | --- |
| `backend` | REST API (Node.js, Express, MongoDB) |
| `web` | Admin and author panels (React, Vite) |
| `app` | Android and iOS reader app (Expo, React Native) |
| `documentation` | This guide. Open `documentation/offline/index.html` in a browser. |

Install them in this order: **backend, web, app**. Each folder also has a short `README.md`.

---

## Step 1: Prerequisites

- Node.js 20.19 or later (tested with Node.js 24), with npm
- pnpm for the web panels: `npm install -g pnpm`
- A MongoDB replica set. The free tier of [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) works.
- A [Cloudinary](https://cloudinary.com/users/register_free) account
- A [Resend](https://resend.com/signup) account with a verified sender domain
- Android Studio or Xcode to build the app

See [Prerequisites](/docs/prerequisites) for the full list, including which accounts cost money.

---

## Step 2: Backend API

```bash
cd backend
npm install
cp env.example .env
```

Edit `.env`:

| Variable | Required | What to set |
| --- | --- | --- |
| `PORT` | No | Port of the API. The example uses `3000`. |
| `DB_URI` | Yes | Connection string of your MongoDB replica set |
| `JWT_SECRET_USERS`, `JWT_REFRESH_SECRET_USERS`, `JWT_SECRET_ADMIN`, `JWT_REFRESH_SECRET_ADMIN` | Yes | Four different long random strings |
| `ADMIN_ACCOUNT_EMAIL`, `ADMIN_ACCOUNT_PASSWORD` | Yes | Your first admin account. The password needs at least 8 characters. |
| `CLIENT_URL` | Yes | Address of your web panels. Separate several with commas. |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Yes | From the Cloudinary dashboard |
| `RESEND_KEY`, `RESET_EMAIL_FROM` | Yes | Resend API key, and a sender on your verified domain |
| `EMAIL_LOGO_URL` | No | Logo shown at the top of emails |
| `GOOGLE_CLIENT_IDS` | For Google sign-in | OAuth **web** client IDs, separated by commas |
| `GOOGLE_PLAY_PACKAGE`, `GOOGLE_APPLICATION_CREDENTIALS` | For Android subscriptions | Package name, and the path to a service-account key file |
| `APPLE_BUNDLE_ID`, `APPLE_SHARED_SECRET`, `APPLE_ALLOW_SANDBOX` | For iOS subscriptions | Bundle ID and shared secret. Allow sandbox only while testing. |
| `ADMOB_REWARDED_UNIT_IDS` | For rewarded ads | The number after `/` in each rewarded ad unit ID |
| `TRUSTED_PROXY_SUBNETS` | Behind a proxy | Proxy addresses allowed to report the client IP |

Generate each secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Start the API:

```bash
npm run dev
```

The API creates the first admin and the default settings. Open `http://localhost:3000/health` to check it. It should return `{"status":"ok"}`.

---

## Step 3: Web Panels

```bash
cd web
pnpm install
cp .env.example .env
```

Edit `.env`:

| Variable | Required | What to set |
| --- | --- | --- |
| `VITE_BACKEND_URL` | Yes | Backend address including `/api`, such as `http://localhost:3000/api` |
| `VITE_SECRET_KEY` | Yes | Any random string. See the note below. |
| `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID` | For Google sign-in | Firebase console → Project settings → Your apps → Web app |
| `VITE_ANDROID_APK_URL` | No | APK offered on the `/download` page |

> **`VITE_SECRET_KEY` is not a secret.** Vite puts every `VITE_` value into the public JavaScript bundle, where anyone can read it. The key only obfuscates the tokens kept in browser storage. Never reuse a JWT secret or password here.

Start the panels:

```bash
pnpm dev
```

Open `http://localhost:5272`. Sign in at `/auth/admin` with the admin account from Step 2. Authors use `/auth/login`.

---

## Step 4: Mobile App

```bash
cd app
npm install
cp .env.example .env
```

Set `EXPO_PUBLIC_API_URL` to your backend address including `/api`. On a physical phone, use your computer's network address, such as `http://192.168.1.20:3000/api`, because `localhost` is the phone itself. **The app does not start without this value.**

Build and run a development build. Expo Go does not include the native ads, purchase and sign-in modules.

```bash
npx expo run:android
```

```bash
npx expo run:ios
```

The app runs with Google's test ads and placeholder identifiers. Before you publish, replace them by following [Replace the placeholders](/docs/mobile-app) in the Mobile App guide.

---

## Step 5: Documentation Site (Optional)

`documentation/offline/index.html` opens without a server. To edit or host the online version:

```bash
cd documentation/source
npm install
npm run dev
```

The pages are in `src/data/*.md`. `npm run build` writes the site to `dist/`.

---

## Troubleshooting

- **The web panel cannot reach the API**: check `VITE_BACKEND_URL`, and add the panel's exact address to the backend `CLIENT_URL`.
- **The backend stops at startup**: check `DB_URI`, the four JWT secrets and the admin account. Transactions need a replica set.
- **The app shows "EXPO_PUBLIC_API_URL is not set"**: create `.env` from `.env.example`, then restart Expo.
- **Google sign-in fails**: add the OAuth web client ID to the backend `GOOGLE_CLIENT_IDS`.
- **Images do not upload**: check the Cloudinary values. Only JPG, PNG and WebP files up to 10 MB are accepted.
- **Emails do not arrive**: check the Resend key and that the sender's domain is verified.
- **Ads or subscriptions do not appear**: use a development or store build, and check the AdMob and product IDs.

If you still need help, check the [FAQ](/docs/faqs) or [contact support](/docs/support).
