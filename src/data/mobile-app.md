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
- Forgot/reset password via emailed OTP
- Profile editing with avatar upload
- Change password and account settings
- Library with **Saved Novels** and **In Progress** tabs, including reading progress
- Reading streaks and chapter counters

### Premium & Monetization

- **In-app purchases (expo-iap)** for monthly and yearly premium plans (`premium_monthly`, `premium_yearly`)
- Premium chapter gating with coins
- **Reward center**: watch rewarded ads to earn coins
- AdMob banner and interstitial ads shown to non-premium users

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
context/store.ts             # Zustand store (user, settings, library, coins)
```

---

## Prerequisites

- Node.js **18+**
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
   - Update `constants/constants.ts` → `BASE_URL` (or use `EXPO_PUBLIC_API_URL` if you switch the app to read from env)
   - Create a `.env` file if you prefer env-driven config:

   ```env
   EXPO_PUBLIC_API_URL=https://api.yourbackend.com/api
   EXPO_PUBLIC_ADMOB_ANDROID_APP_ID=ca-app-pub-xxxxxxxx~yyyyyyyy
   EXPO_PUBLIC_ADMOB_IOS_APP_ID=ca-app-pub-xxxxxxxx~zzzzzzzz
   ```

   - AdMob app and unit IDs live in `app.json` (Google Mobile Ads plugin) and `constants/constants.ts`
   - Place `google-services.json` in the project root for Android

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

- **Ads**: replace AdMob IDs in `app.json` and `constants/constants.ts`. Get started with AdMob [here](https://admob.google.com/home/).
- **Subscriptions**: configure the `premium_monthly` / `premium_yearly` products in Google Play Console and App Store Connect; the store logic lives in `app/(screens)/sub-premium.tsx` and `hooks/useSubscriptionStatus.ts`. For the full setup guide, see [ExpoIAP setup for Expo](https://www.openiap.dev/docs/setup/expo)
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

- Replace `BASE_URL` with the production API URL
- Use real AdMob IDs and app IDs
- Configure EAS profiles in `eas.json` (`development`, `preview`, `production`)
- Set up subscriptions and IAP products before publishing
- Test on physical devices for WebView, ads, IAP, and push notifications
- Store `google-services.json` and signing credentials securely
