# ChangeLog

All notable changes to the NovelNest platform (mobile app, web application, and backend) are documented here.

---

## v2.1.0 — December 25, 2026 (Latest)

### Mobile App

- **Changed**: access and refresh tokens are stored in the iOS Keychain and Android Keystore through `expo-secure-store`. Tokens saved by an older version move over on first launch.
- **Changed**: Expo and React Native packages match Expo SDK 54 (React Native 0.81).
- **Changed**: all service settings come from `.env`. The app ships with placeholders and Google's public AdMob test IDs, and stops with a clear message when `EXPO_PUBLIC_API_URL` is missing.
- **Added**: email verification from **Settings → Verify Email**.
- **Changed**: Google sign-in exchanges an ID token for a signed NovelNest session. Existing users sign in again after upgrading.
- **Changed**: the reader shows the server's chapter price and unlocks a chapter once per account. AdMob rewards appear after server verification.
- **Changed**: purchases and restores send Google Play or App Store evidence to the backend before the app finishes the transaction.
- **Changed**: new original artwork on the welcome, home and premium screens.
- **Changed**: profiles, posts and comments show the photo each user uploaded, or their initials. Names are no longer sent to an outside avatar service.
- **Fixed**: the Updates tab crashed when an account had notifications. Notifications now open the related post, novel or profile.
- **Fixed**: dark mode covers every screen, the tab bar and the status bar. Text typed into sign-up, change password and other forms is readable, and dialogs and menus follow the theme.
- **Fixed**: deleting a post works, and only its author sees the edit and delete menu.
- **Changed**: **Settings → Cancel Subscription** opens your Google Play or App Store subscriptions.
- **Fixed**: tab screens no longer sit under the iPhone status bar, and long comments keep their like button on screen.
- **Fixed**: sign-in accepts a username as well as an email, and the keyboard no longer capitalizes the first letter.
- **Fixed**: the app opens on iOS before Google sign-in is configured, and says so when the button is tapped.
- **Fixed**: the locked-chapter screen shows the chapter title and explains how to unlock it.

### Web Application

- **Added**: administrators can reject a payout with a reason. The author sees the reason in the payment history.
- **Added**: a `/download` page for your Android APK.
- **Changed**: the panels use the open-licensed Figtree and Fraunces fonts.
- **Added**: `.env.example` with every variable explained.
- **Changed**: admin and author sessions refresh independently. Google sign-in sends the provider ID token.
- **Changed**: payout requests validate the amount and reuse the request ID when retrying.
- **Removed**: sign-in buttons for providers that were not supported.
- **Changed**: updated dependencies.
- **Fixed**: opening a chapter for editing loads its title and premium setting.

### Backend

- **Fixed**: public endpoints return only public profile fields. Emails, balances and novel earnings are no longer included.
- **Fixed**: posts on profile pages include the novel's views, chapters and likes, and comment notifications link to the post.
- **Added**: email verification. Only views by readers with a verified email earn money for authors.
- **Added**: `POST /api/admin/reject-payout/:id`, which returns the reserved amount to the author.
- **Changed**: one review per reader and novel. A second review updates the first.
- **Changed**: password-reset requests have a limit per email address, and the reply is the same whether or not the account exists.
- **Changed**: uploads accept JPG, PNG and WebP images only.
- **Changed**: signed sessions replace legacy tokens. Reset codes are tied to the account email, expire after ten minutes and work once.
- **Changed**: ownership checks on content and collections, server-side receipt checks, account coin balances, signed ad rewards and one-time chapter unlocks.
- **Changed**: views count once per reader, item and UTC day. Payouts use MongoDB transactions, so the database must be a replica set.
- **Fixed**: deleting a post no longer fails.
- **Fixed**: readers are notified when a novel they are reading gets a new chapter.
- **Changed**: updated dependencies, including Mongoose 9. The backend needs Node.js 20.19 or later.
- **Added**: an automated test suite that runs with `npm test`.

---

## v2.0.0 — August 13, 2026

### Mobile App

- Migrated premium subscriptions from **Flutterwave** to **expo-iap** (Google Play / App Store monthly and yearly subscriptions)

- Added **push notifications** (expo-notifications + device token registration)
- Added **Google sign-in**
- Added **Community** tabs (Trending, Latest, Following) with posts, likes, bookmarks, and replies
- Added **Notifications & Messages** tabs with grouped notifications
- Added reading progress, and library tabs (Saved / In Progress)
- Added profile, settings, change password, forgot/reset password, and cancel-subscription flows
- Upgraded to **Expo SDK 54** and **React Native 0.81**

### Web Application

- Updated **admin panel** pages: dashboard, users, authors, novels, collections, payments, settings
- Updated **author panel** pages: dashboard, novels, chapters, earnings
- Added **rich text chapter editor** (TipTap) with premium toggle
- Updated **earnings charts** and **payout request** flow
- Added **Google sign-in** via Firebase
- Added encrypted token storage, forgot/reset password, account deletion, and privacy policy pages
- Migrated routing to **TanStack Router** (file-based) and UI to **Tailwind CSS v4 / shadcn**

### Backend

- Updated **earnings processing** service with configurable rates (novel views, chapter views, premium chapter views, premium coins)
- Updated **payouts** model and request/process flow
- Added **push notification** service (Expo) for new chapters, new novels, and promotional campaigns
- Added **notifications** model with grouping (follow, like, comment, new_chapter, new_novel, promotional)
- Added **campaigns** model and admin promotional-send endpoint
- Updated **premium chapter** support and Google sign-in
- Updated OTP-based **password reset** and reading-streak tracking
- Updated typed **collections** (ranking, spotlight, new releases, top rated, weekly featured)
- Updated author endpoints: popular authors, current author stats, request payout
- Split JWT secrets into `JWT_SECRET_USERS` and `JWT_SECRET_ADMIN`
- Added health check endpoint and hardened CORS/helmet configuration

---

## v1.0.0 — October 7, 2025 (Initial Release)

### Mobile App

- Core reading experience: browse by genre, read chapters, customizable reader settings
- Basic social features: posts, comments, likes, follows
- Flutterwave-based premium subscriptions and AdMob ads

### Web Application

- Initial admin dashboard with statistics
- Basic author novel management

### Backend

- Express + MongoDB API for novels, chapters, users, posts, comments, and admin operations
- JWT authentication, Cloudinary uploads, and email via Resend

---

**Legend**

- **Added**: new feature or capability
- **Changed**: behavior or implementation updated
- **Removed**: feature no longer included
- **Fixed**: bug or issue resolved
