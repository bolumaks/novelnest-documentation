# NovelNest Mobile App

NovelNest is a mobile reading and social platform built with **Expo (React Native)** and **expo-router**.

Readers can explore novels by genre, category, and curated collections, read them chapter-by-chapter in a customizable reader, and engage socially through posts, comments, likes, follows, notifications, and messages. The app includes **store subscriptions (expo-iap)** for premium content, **AdMob** monetization (banner, interstitial, and rewarded ads), a **coin/reward center**, and **push notifications**.

---

## Features

### Browse & Discover

- Home feed with **Trending**, **Quick Read**, and **Completed** filters
- Explore by genre, category, and curated collections (ranking, spotlight, new releases, top rated, weekly featured)
- Search novels by title or description
- Novel detail pages with cover, meta (views/likes/chapters), similar novels, and reviews

### Reading Experience

- WebView-based reader with customizable settings (font size, font family, background)
- Chapter navigation (previous/next, chapter list modal, table of contents)
- Auto-add to reading list on open; reading progress tracked per chapter
- Chapter comments
- Premium chapters unlockable with coins or premium membership

### Social & Community

- Community feed with **Trending**, **Latest**, and **Following** tabs
- Create, edit, and delete posts (optional spoiler flag)
- Like, bookmark, comment, and reply
- Novel-specific posts (recent and engagement feeds)
- Follow authors/readers and view public profiles
- Notifications (grouped follow/like/comment/new-chapter/new-novel/promotional) and a messages tab

### Account & Library

- Email/password and **Google sign-in**
- Reset a password with the six-digit code sent to the account email. Submit the same email, code, and a new password of at least eight characters within ten minutes.
- Profile editing with avatar upload
- Change password and account settings
- Library with **Saved Novels** and **In Progress** tabs, including reading progress
- Reading streaks and chapter counters

### Premium & Monetization

- **In-app purchases (expo-iap)** for monthly and yearly premium plans (`premium_monthly`, `premium_yearly`)
- **Chapter access** comes from the API. A locked chapter shows its coin price. Sign in and choose **Unlock for … coins**, or select **Earn coins**. Once the server confirms the unlock, the reader reloads the chapter. Returning to an unlocked chapter costs nothing.
- **Reward center** shows a pending message while the backend verifies AdMob's signed callback. The displayed balance updates after the server credits the reward.
- AdMob banner and interstitial ads shown to non-premium users

> **Screenshot to add here** — Capture a signed-in test reader on a locked chapter. Include the chapter title, current coin price, and **Earn coins** button.

To recover a store subscription, sign in to the NovelNest account used for the purchase, open the premium subscription screen and select **Restore purchases**. The app submits the store purchase to the backend and activates premium access after verification. Older purchases without a NovelNest account identifier require support to confirm ownership. A phone's previously saved coins cannot be imported as a verified account balance.

> **Screenshot to add here** — Capture the monthly and yearly products and **Restore purchases** on the premium screen of a store test build.

---

## Tech Stack

- **Framework**: Expo SDK 54 + React Native 0.83 + TypeScript
- **Routing**: expo-router
- **UI**: Gluestack UI + NativeWind/Tailwind
- **State**: Zustand + AsyncStorage
- **Data**: Axios + TanStack Query
- **Reader**: WebView with dynamic styling
- **Payments**: expo-iap (Google Play / App Store subscriptions)
- **Ads**: react-native-google-mobile-ads (banner, interstitial, rewarded)
- **Push**: expo-notifications + expo-server-sdk (backend)
- **Auth**: Google Sign-In
- **Theming**: custom `ThemeProvider` + `ThemeToggle`

---

## Project Structure (Key Parts)

```text
app/
  (tabs)/home.tsx            # Home feed
  (tabs)/explore.tsx         # Explore / collections / search
  (tabs)/community.tsx       # Community feed (trending, latest, following)
  (tabs)/library.tsx         # Saved novels + reading progress
  (tabs)/notification.tsx    # Notifications + messages
  novel/[id].tsx             # Novel details
  read-novel/[id].tsx        # Reader
  toc/[id].tsx               # Table of contents
  (screens)/sub-premium.tsx  # Premium subscription (IAP)
  (screens)/reward-ads.tsx   # Rewarded ads / coins
  (account)/                 # profile, settings, change password
  (auth)/                    # signin, signup, forgot/update password
components/                  # UI components and dialogs
constants/
  constants.ts               # API routes, AdMob IDs, genres
  controller.ts              # Axios request helpers
  interface.ts               # TypeScript types
  Colors.ts                  # Color theme
context/store.ts             # Zustand store (session, reading settings, library)
```

---

## Prerequisites

- Node.js 24 for the documented setup
- Expo CLI and EAS CLI (`npm i -g eas-cli`)
- Android Studio + SDK (for Android builds)
- Xcode (for iOS builds)
- Backend REST API reachable at `BASE_URL`
- AdMob app and ad unit IDs
- Google Play Console / App Store Connect accounts for subscriptions (expo-iap)
- Firebase project with Google Sign-In enabled
- `google-services.json` in the project root (Android)

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure the environment**
   Set the API URL in the mobile `.env`. For a phone, use a reachable LAN or HTTPS address. Include `/api`.

   ```env
   EXPO_PUBLIC_API_URL=https://api.yourbackend.com/api
   EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=<oauth-web-client-id>
   ```

   - AdMob app and unit IDs live in `app.json` (Google Mobile Ads plugin) and `constants/constants.ts`
   - Place `google-services.json` in the project root for Android. Its web client ID is used when `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` is unset. For iOS, supply `GOOGLE_SERVICES_PLIST` as an EAS file environment variable pointing to the matching Firebase configuration. Add the web client ID used by the app to the backend's `GOOGLE_CLIENT_IDS`.
   - Google sign-in exchanges a Google ID token for a NovelNest access and refresh token. After an upgrade from the older app, sign in again.

3. **Run in Expo**

   ```bash
   npx expo start
   ```

   > ⚠️ For AdMob, IAP, and push notifications, use a **development build** (dev client), not Expo Go.

4. **Build a development client**

   ```bash
   eas login
   eas build --profile development --platform android
   npx expo start --dev-client
   ```

   Expo documentation: [Get started with Expo](https://docs.expo.dev/get-started/introduction/) and [development builds](https://docs.expo.dev/develop/development-builds/introduction/)

---

## Modifying the Project

- **Add API endpoints**: edit `constants/constants.ts`
- **New screen/route**: create a file under `app/...` (expo-router)
- **Update styling**: change `global.css`, `tailwind.config.js`, or `Colors.ts`
- **Update naming**: change `app.json` (name, slug, identifiers) and replace all instances of "novelnest" with your app name/package name:

  ![App configuration placeholder](/appjson.png)
  _`app.json` where the app name, slug, scheme, and bundle identifiers are configured._

- **Update app assets**: replace the logo, icon, adaptive icon, and splash image:

  ![App assets](/assets.png)
  _Assets referenced by `app.json` (icon, adaptive icon, splash)._

  ![Assets folder](/assets_folder.png)
  _The `assets/` folder containing images, fonts, and icons._

- **Ads**: set the app and ad unit IDs in `app.json` and `constants/constants.ts`. For rewarded units, configure the backend callback and numeric unit allowlist described in the [Backend guide](/docs/backend).
- **Subscriptions**: configure `premium_monthly` and `premium_yearly` in the stores and match the Android package and iOS bundle ID on the backend. `app/(screens)/sub-premium.tsx` passes the account identifier to the store, sends purchase evidence to the API, and finishes a verified transaction. See the [Backend guide](/docs/backend) for Play and Apple credentials.
- **Reader tweaks**: adjust `context/store.ts`, `ReadingSettingsDialog`, and `read-novel/[id].tsx`
- **Push notifications**: notification registration lives in `app/(tabs)/home.tsx`; register the device token with `POST /api/users/push-token`

---

## Testing

```bash
npm run test
```

Uses **Jest** + **React Testing Library** (`jest-expo` preset).

---

## Deployment Notes

- Set `EXPO_PUBLIC_API_URL` to your production API URL before building
- Use real AdMob IDs and app IDs
- Configure EAS profiles in `eas.json` (`development`, `preview`, `production`)
- Set up subscriptions and IAP products before publishing
- On store test devices, sign in with Google, buy and restore a subscription on each platform, and open a premium chapter. With a separate free account, complete a rewarded ad, observe the server balance increase, unlock a chapter, and reopen it to confirm the balance stays the same.
- Store `google-services.json` and signing credentials securely
