# Features

NovelNest is a complete reading and social platform. This page summarizes what is included in the mobile app, the web application, and the backend.

---

## Mobile App (Expo / React Native)

### Reading

- Browse novels by **genre**, **category**, and **curated collections**
- Home feed filters: **Trending**, **Quick Read**, **Completed**
- Full-text **search**
- Novel details with cover, views, likes, chapters, similar novels, and reviews
- **Customizable reader**: font size, font family, and background; previous/next chapter; table of contents; chapter comments
- **Reading progress** (auto-add to reading list, per-chapter progress) and **reading streaks**

### Community & Social

- Community feed with **Trending**, **Latest**, and **Following** tabs
- **Posts** with spoiler flag, likes, bookmarks, comments, and replies
- Novel-specific post feeds (recent and engagement)
- **Follow/unfollow** authors and readers, public profiles
- **Notifications** tab (grouped follow/like/comment/new-chapter/new-novel/promotional) and **Messages** tab

### Accounts & Personalization

- Email/password and **Google sign-in**
- Forgot/reset password with emailed OTP
- Profile editing with avatar upload
- Change password, theme toggle, and account settings
- **Library**: Saved Novels and In Progress tabs

### Premium & Monetization

- **In-app subscriptions** (monthly/yearly) via Google Play / App Store (`expo-iap`)
- **Premium chapters** open for verified subscribers, their authors, and readers who unlock them with coins. Purchases can be restored from the premium screen.
- **Reward center**: verified AdMob rewards credit the reader’s server balance. Each reward is credited once.
- AdMob **banner** and **interstitial** ads (hidden for premium users)
- **Push notifications** for new chapters, new novels, and promotional campaigns

---

## Web Application (Admin & Author Panels)

### Admin Panel

- Dashboard with platform statistics: users, authors, novels, chapters, views, posts, comments, earnings
- **User management**: search, filters, pagination
- **Author management**: per-author stats (novels, views, followers, earnings)
- **Novel management**: table with status badges, details, delete
- **Collection management**: create/edit collections and assign novels
- **Payments**: earnings summary, pending/completed payouts, process payout
- **Settings**: configurable earning rates per novel/chapter/premium chapter view and premium coin cost
- **Promotional push notifications** with campaign history

### Author Panel

- Author dashboard with stats (views, likes, followers, published novels)
- Create/edit novels with cover upload, genre, tags, and descriptions
- Chapter management with a **rich text editor (TipTap)** and **premium toggle**
- **Earnings page**: balances, monthly earnings chart, payout history, and payout request

### Authentication & Policy Pages

- Admin login, author/user login (email/username or Google), sign-up, forgot/reset password
- Public **Account Deletion** and **Privacy Policy** pages

---

## Backend API (Node.js / Express / MongoDB)

### Authentication & Users

- Signed access tokens and rotating refresh tokens for user and admin sessions. Google sign-in verifies the provider’s ID token on the server.
- Email-bound, single-use reset codes and rate limits on authentication and reset routes
- Password changes and profile/avatar updates
- Follow/unfollow, reading streaks, library (saved/reading/completed), push token registration

### Content

- Novels CRUD, genres, categories, search, similar novels, views, likes, reviews/ratings
- Chapters CRUD with premium flag and chapter comments
- Posts with spoiler, bookmarks, views, likes, comments, and feeds (trending, latest, followed, novel-specific)
- Curated collections with types (ranking, spotlight, new releases, top rated, weekly featured)

### Monetization & Admin

- Authenticated view credits at configurable rates, limited to one per reader per novel or chapter per UTC day
- Account coin balances, one-time chapter debits, reserved payout balances, and admin processing that prevents duplicate completion
- Platform statistics, user/author management, settings, campaigns
- **Push notifications** via Expo and in-app notifications with grouping

### Integrations

- **Cloudinary** image uploads (novel covers, collection covers, avatars)
- **Resend/Nodemailer** transactional email
- **Winston** logging, **Helmet** security, **CORS** configuration

---

## Platform-Wide Highlights

- One backend serving mobile and web
- TypeScript throughout (backend, web, and app)
- Real-time-ish engagement: notifications, likes, follows, comments
- Configurable monetization: ads, coins, and subscriptions
- Deployable to standard Node.js hosting, Vercel/Netlify (web), and EAS (mobile)
