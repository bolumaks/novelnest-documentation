# ChangeLog

All notable changes to the NovelNest platform (mobile app, web application, and backend) are documented here.

---

## Latest v2.1.0

### Mobile App

- Google sign-in exchanges an ID token for a signed NovelNest session. Existing users sign in again after upgrading.
- The reader displays the server’s chapter price and unlocks a chapter once per account. AdMob rewards appear after server verification.
- Purchases and restores send Google Play or Apple store evidence to the backend before the app finishes the transaction.

### Web Application

- Admin and author sessions refresh independently. Google sign-in sends the provider ID token, and the reset form submits the account email with the code.
- Payout requests validate the amount and reuse the request ID when retrying.

### Backend

- Replaced legacy tokens and removed the public email-to-token endpoint. Authentication and reset attempts use shared database rate limits. Reset codes are bound to the account email, expire after ten minutes, and can be consumed once.
- Enforced ownership on content changes and collection administration. Chapter edits allow title, content, and premium status. The API checks access before returning premium text.
- Added server-side store receipt checks, account coin balances, signed ad rewards, and one-time chapter unlocks.
- View credits require a signed-in reader and are counted once per item per UTC day. Payout reservations and completions use MongoDB transactions.
- Startup initializes missing platform settings and the first admin before accepting traffic. See the [Installation guide](/docs/installation) for new environment variables and replica-set requirements.

---

## v2.0.0 — August 13, 2026

### Mobile App

- Migrated premium subscriptions from **Flutterwave** to **expo-iap** (Google Play / App Store monthly and yearly subscriptions)

- Added **push notifications** (expo-notifications + device token registration)
- Added **Google sign-in**
- Added **Community** tabs (Trending, Latest, Following) with posts, spoiler flags, likes, bookmarks, and replies
- Added **Notifications & Messages** tabs with grouped notifications
- Added reading progress, **reading streaks**, and library tabs (Saved / In Progress)
- Added profile, settings, change password, forgot/reset password, and cancel-subscription flows
- Upgraded to **Expo SDK 54** and **React Native 0.83**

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

## v1.0.0 — 2025 (Initial Release)

### Mobile App

- Core reading experience: browse by genre, read chapters, customizable reader settings
- Basic social features: posts, comments, likes, follows
- Flutterwave-based premium subscriptions and AdMob ads

### Web Application

- Initial admin dashboard with statistics
- Basic author novel management

### Backend

- Express + MongoDB API for novels, chapters, users, posts, comments, and admin operations
- JWT authentication, Cloudinary uploads, and email via Resend/Nodemailer

---

**Legend**

- **Added**: new feature or capability
- **Changed**: behavior or implementation updated
- **Fixed**: bug or issue resolved
