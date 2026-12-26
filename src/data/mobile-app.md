# NovelNest Mobile App

NovelNest is a mobile reading and social platform built with **Expo (React Native)** and **expo-router**.

Readers can explore novels by genre, category, and curated collections, read them chapter-by-chapter in a customizable reader, and engage socially through posts, comments, likes, follows, notifications, and messages. The app includes **store subscriptions (expo-iap)** for premium content, **AdMob** monetization (banner, interstitial, and rewarded ads), a **coin/reward center**, and **push notifications**.

---

## Features

### Browse & Discover

- Home feed with **Trending**, **Quick Read**, and **Completed** filters
- Explore by genre, category, and curated collections (ranking, spotlight, new releases, top rated, weekly featured)
- Search novels by title or description
- Novel detail pages with cover, meta (views/likes/chapters), similar novels, and posts

### Reading Experience

- WebView-based reader with customizable settings (font size and page color)
- Chapter navigation (previous/next, chapter list modal, table of contents)
- Auto-add to reading list on open; reading progress tracked per chapter
- Chapter comments
- Premium chapters unlockable with coins or premium membership

### Social & Community

- Community feed with **Trending**, **Latest**, and **Following** tabs
- Create, edit, and delete posts
- Like, bookmark, comment, and reply
- Novel-specific posts (recent and engagement feeds)
- Follow authors/readers and view public profiles
- Notifications (grouped follow/like/comment/new-chapter/new-novel/promotional) and a messages tab

### Account & Library

- Email/password and **Google sign-in**
- Reset a password with the six-digit code sent to the account email. Submit the same email, code, and a new password of at least eight characters within ten minutes.
- Profile editing with avatar upload
- Verify your email from **Settings → Verify Email**. Reads by verified readers earn money for authors.
- Change password and account settings
- Library with **Saved Novels** and **In Progress** tabs, including reading progress

### Premium & Monetization

- **In-app purchases (expo-iap)** for monthly and yearly premium plans (`premium_monthly`, `premium_yearly`)
- **Chapter access** comes from the API. A locked chapter shows its coin price. Sign in and choose **Unlock for … coins**, or select **Earn coins**. Once the server confirms the unlock, the reader reloads the chapter. Returning to an unlocked chapter costs nothing.
- **Reward center** shows a pending message while the backend verifies AdMob's signed callback. The displayed balance updates after the server credits the reward.
- AdMob banner and interstitial ads shown to non-premium users

To recover a store subscription, sign in to the NovelNest account used for the purchase, open the premium subscription screen and select **Restore purchases**. The app submits the store purchase to the backend and activates premium access after verification. Older purchases without a NovelNest account identifier require support to confirm ownership. A phone's previously saved coins cannot be imported as a verified account balance.

---

## Tech Stack

- **Framework**: Expo SDK 54 + React Native 0.81 + TypeScript
- **Routing**: expo-router
- **UI**: Gluestack UI + NativeWind/Tailwind
- **State**: Zustand, with session tokens in `expo-secure-store` and reading settings in AsyncStorage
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
  constants.ts               # API routes, ad unit configuration, genres
  controller.ts              # Axios request helpers
  interface.ts               # TypeScript types
  Colors.ts                  # Color theme
context/store.ts             # Zustand store (session, reading settings, library)
lib/session-storage.ts       # Keeps tokens in expo-secure-store
app.config.js                # Applies the .env values to app.json
```

---

## Prerequisites

- Node.js 20.19 or later (tested with Node.js 24)
- Expo CLI and EAS CLI (`npm i -g eas-cli`)
- Android Studio + SDK (for Android builds)
- Xcode (for iOS builds)
- The NovelNest backend, reachable from your device
- An AdMob account to show live ads
- Google Play Console / App Store Connect accounts for subscriptions (expo-iap)
- Firebase project with Google Sign-In enabled

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   cp .env.example .env
   ```

2. **Set the API address**

   ```env
   EXPO_PUBLIC_API_URL=http://192.168.1.20:3000/api
   ```

   This value is required and includes `/api`. Without it the app stops with a configuration error. Use an address your phone can reach. `localhost` works only in the iOS Simulator.

3. **Build and run**

   ```bash
   npx expo run:android
   ```

   ```bash
   npx expo run:ios
   ```

   Ads, purchases and Google sign-in need native modules, so use a development build and not Expo Go. After the first build, `npx expo start --dev-client` is enough. After changing an identifier or native setting, run `npx expo prebuild --clean` and build again.

---

## Replace the Placeholders

The app ships without any live service account. Every value below is a placeholder or a public Google test ID. Set your own in `.env`. For cloud builds, add the same variables to your EAS environment, because EAS does not upload `.env`.

| Service | Variables in `.env` | Shipped value |
| --- | --- | --- |
| App identifiers | `ANDROID_PACKAGE`, `IOS_BUNDLE_ID` | `com.yourcompany.novelnest` |
| Web links and support | `EXPO_PUBLIC_WEB_URL`, `EXPO_PUBLIC_TERMS_URL`, `EXPO_PUBLIC_SUPPORT_EMAIL` | Empty, `support@example.com` |
| Firebase for Android | `google-services.json` or `GOOGLE_SERVICES_JSON` | Placeholder file |
| Firebase for iOS | `GOOGLE_SERVICES_PLIST` | Empty |
| Google sign-in | `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID` | Empty |
| EAS and push | `EAS_PROJECT_ID` | `YOUR_EAS_PROJECT_ID` |
| AdMob app IDs | `ADMOB_ANDROID_APP_ID`, `ADMOB_IOS_APP_ID` | Google test IDs |
| AdMob ad units | Six `EXPO_PUBLIC_ADMOB_*` variables | Google test IDs |
| IAPKit | `IAPKIT_API_KEY` | `YOUR_IAPKIT_API_KEY` |

### Firebase and Google sign-in

1. In the [Firebase console](https://console.firebase.google.com), create a project and enable **Authentication → Google**.
2. Add an Android app with your package name. Add the SHA-1 fingerprint of your signing key.
3. Download `google-services.json` and replace the placeholder file in the app folder.
4. Add an iOS app with your bundle ID. Download `GoogleService-Info.plist` and set `GOOGLE_SERVICES_PLIST` to its path.
5. Copy the **Web client ID** from the Google provider settings. Set it as `EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID`, and add it to `GOOGLE_CLIENT_IDS` in the backend.

### EAS project, updates and push notifications

1. Create an [Expo](https://expo.dev) account and install the tool with `npm i -g eas-cli`.
2. Run `eas login`, then `eas init`, and copy the project ID into `EAS_PROJECT_ID`.
3. The app builds the update address `https://u.expo.dev/<project-id>` from that ID. Updates and push registration stay off until you set it.
4. For push on Android, upload your Firebase service-account key with `eas credentials`. For iOS, let EAS create a push key.

### AdMob

1. In [AdMob](https://admob.google.com), create one app for Android and one for iOS. Copy the app IDs, which contain `~`, into `ADMOB_ANDROID_APP_ID` and `ADMOB_IOS_APP_ID`.
2. In each app, create a banner, an interstitial and a rewarded ad unit. Copy the unit IDs, which contain `/`, into the matching `EXPO_PUBLIC_ADMOB_*` variables.
3. In each rewarded unit, set the server-side verification URL to `https://<your-api>/api/coins/reward-callback`.
4. Add the number after `/` of each rewarded unit to `ADMOB_REWARDED_UNIT_IDS` in the backend.

Development builds always use Google's test ads for banners. Do not tap your own live ads.

### Subscriptions

1. Create two subscriptions named `premium_monthly` and `premium_yearly` in Google Play Console and App Store Connect.
2. In the backend, set `GOOGLE_PLAY_PACKAGE` and `GOOGLE_APPLICATION_CREDENTIALS` for Android, and `APPLE_BUNDLE_ID` and `APPLE_SHARED_SECRET` for iOS.

### IAPKit API key

`iapkitApiKey` in `app.json` is an option of the `expo-iap` plugin for the hosted IAPKit receipt service. **You do not need it.** NovelNest verifies purchases on its own backend. If you decide to add IAPKit, create a key in your IAPKit account and set `IAPKIT_API_KEY`.

---

## Modifying the Project

- **Add API endpoints**: edit `constants/constants.ts`
- **New screen/route**: create a file under `app/...` (expo-router)
- **Update styling**: change `global.css`, `tailwind.config.js`, or `Colors.ts`
- **Update naming**: change `name`, `slug` and `scheme` in `app.json`, and set the identifiers in `.env`
- **Update app assets**: replace the logo, icon, adaptive icon, and splash image:

  ![App assets](/assets.png)
  _Assets referenced by `app.json` (icon, adaptive icon, splash)._

- **Ads**: set the IDs in `.env` as described above. For rewarded units, configure the backend callback and numeric unit allowlist described in the [Backend guide](/docs/backend).
- **Subscriptions**: configure `premium_monthly` and `premium_yearly` in the stores and match the Android package and iOS bundle ID on the backend. `app/(screens)/sub-premium.tsx` passes the account identifier to the store, sends purchase evidence to the API, and finishes a verified transaction. See the [Backend guide](/docs/backend) for Play and Apple credentials.
- **Reader tweaks**: adjust `context/store.ts`, `ReadingSettingsDialog`, and `read-novel/[id].tsx`
- **Push notifications**: notification registration lives in `app/(tabs)/home.tsx`; register the device token with `POST /api/users/push-token`

---

## Testing

```bash
npm run test
```

Runs the **Jest** tests (`jest-expo` preset), which check that session tokens go to secure storage. `npm run typecheck` and `npm run doctor` check the types and the Expo package versions.

---

## Deployment Notes

- Set `EXPO_PUBLIC_API_URL` to your production API URL before building
- Replace every placeholder listed above
- Configure EAS profiles in `eas.json` (`development`, `preview`, `production`)
- Set up subscriptions and IAP products before publishing
- On store test devices, sign in with Google, buy and restore a subscription on each platform, and open a premium chapter. With a separate free account, complete a rewarded ad, observe the server balance increase, unlock a chapter, and reopen it to confirm the balance stays the same.
- Keep your Firebase files and signing keys out of public repositories
