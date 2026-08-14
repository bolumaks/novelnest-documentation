# ChangeLog

All notable changes to the NovelNest platform (mobile app, web application, and backend) are documented here.

---

## v2.0.0 — August 13, 2026 (Current)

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

- Added **admin panel** pages: dashboard, users, authors, novels, collections, payments, settings
- Added **author panel** pages: dashboard, novels, chapters, earnings
- Added **rich text chapter editor** (TipTap) with premium toggle
- Added **earnings charts** and **payout request** flow
- Added **Google sign-in** via Firebase
- Added encrypted token storage, forgot/reset password, account deletion, and privacy policy pages
- Migrated routing to **TanStack Router** (file-based) and UI to **Tailwind CSS v4 / shadcn**

### Backend

- Added **earnings processing** service with configurable rates (novel views, chapter views, premium chapter views, premium coins)
- Added **payouts** model and request/process flow
- Added **push notification** service (Expo) for new chapters, new novels, and promotional campaigns
- Added **notifications** model with grouping (follow, like, comment, new_chapter, new_novel, promotional)
- Added **campaigns** model and admin promotional-send endpoint
- Added **premium chapter** support and Google sign-in
- Added OTP-based **password reset** and reading-streak tracking
- Added typed **collections** (ranking, spotlight, new releases, top rated, weekly featured)
- Added author endpoints: popular authors, current author stats, request payout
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
