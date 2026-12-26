# NovelNest Backend

This is the backend service for **NovelNest**, a reading and social platform.

It is built with **Node.js (TypeScript)**, **Express**, and **MongoDB (Mongoose)**, and exposes a REST API for novels, chapters, users, posts, comments, reviews, collections, notifications, earnings, payouts, and admin operations.

The backend integrates with **Cloudinary** for media uploads, **Resend** for email verification and password resets, **Expo** for push notifications, and uses **JWT-based authentication** with separate signing keys for user and admin access and refresh tokens.

---

## Features

### Authentication & Accounts

- User and admin login
- Google sign-in verifies the ID token and creates an account on first sign-in
- JWT authentication with role separation (user / admin / user-or-admin)
- Email verification, password reset via emailed code, and password change
- Profile update with avatar upload to Cloudinary

### Readers

- Browse novels by genre, category, status, and collection
- Search novels and view similar novels
- Novel details with likes and view counters. Ratings and reviews are available through the API only
- Personal library: saved novels, reading list (with current chapter progress), and completed novels
- Reading streaks and chapter counters (API only)
- Chapter comments

### Social

- Posts with likes, bookmarks, views, and comments
- Feeds: trending, latest, followed users, novel-specific (recent/engagement)
- Follow/unfollow authors and readers
- Notifications with grouping (follow, like, comment, new chapter, new novel, promotional) and read/unread state

### Premium & Monetization

- Authors can mark chapters as premium. The API releases the text to the author, a verified subscriber, or a reader who unlocked that chapter with coins.
- Configurable earning rates per novel view, chapter view, and premium chapter view
- Author earnings, available balance, pending payouts, and monthly earnings
- Store-verified subscriptions, server-side reward balances, and transactional payouts
- In-app notifications plus push notifications for new chapters, new novels, and promotional campaigns

### Admin

- Payout approval and rejection
- Platform statistics (users, authors, novels, chapters, views, posts, comments, earnings)
- User and author management with search, filtering, and pagination
- Earnings details and payout processing
- Configurable platform settings
- Promotional push notifications and campaign history (API only)

### Collections

- Curated collections with types: `ranking`, `spotlight`, `new-releases`, `top-rated`, `weekly-featured`, `others`
- Collection cover upload, add/remove novels, and "novels not in collection" lookup

---

## Tech Stack

- **Language**: TypeScript
- **Framework**: Express
- **Database**: MongoDB (Mongoose)
- **Auth**: JWT + bcrypt
- **File Uploads**: Multer + Cloudinary
- **Email**: Resend
- **Push Notifications**: Expo Server SDK
- **Rate limits**: express-rate-limit with counters in MongoDB
- **Security**: Helmet, CORS, cookie-parser

---

## Project Structure

```text
src/
  config/        # DB and Cloudinary configuration
  controllers/   # Route handlers (user, admin, author, novel, chapter, post, comment, collection)
  middleware/    # Auth, error handling, file upload
  models/        # Mongoose schemas
  routes/        # Express routers
  services/      # Business logic (earnings processing, push notifications, admin helpers)
  utils/         # Error handling, helpers, email templates
  index.ts       # Server entry point
```

Models: `User`, `Admin`, `AdminSettings`, `Novel`, `Chapter`, `Post`, `Comment`, `Review`, `Collection`, `Notification`, `Payout`, `Campaign`, `ResetPasswordOTP`, `EmailVerificationOTP`. The backend also stores verified subscriptions, rewarded-ad transactions, credited views, and rate-limit counters.

---

## Prerequisites

- Node.js 20.19 or later (tested with Node.js 24)
- npm or pnpm
- MongoDB Atlas or a local replica set with transaction support
- Cloudinary account (for image uploads)
- Resend API key and a sender on a verified domain for account emails

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   cp env.example .env
   ```

2. **Configure environment**

   Set the following values in the backend's `.env`. Generate four independent, random signing secrets. Keep these values on the backend. The web and mobile builds only need their public configuration.

   The [Installation guide](/docs/installation) lists every variable, and `env.example` explains each one.

   List every accepted Google OAuth **web client ID** in `GOOGLE_CLIENT_IDS`, separated by commas. For Play verification, give the backend identity access to the app's subscription purchases through the Google Play Developer API. The library uses Google Application Default Credentials. For Apple, use the bundle ID and shared secret for the app that sells the subscription. Enable `APPLE_ALLOW_SANDBOX=true` on the test or review deployment to allow sandbox receipt verification.

   Set the rewarded unit's server-side verification URL to `https://<api-host>/api/coins/reward-callback`. In `ADMOB_REWARDED_UNIT_IDS`, list the numeric ad unit values accepted by this backend, separated by commas. If a reverse proxy supplies client IPs, set `TRUSTED_PROXY_SUBNETS` to its trusted addresses or CIDRs so rate limits apply to the correct client.

   **MongoDB Atlas**

   1. Create a project, then build a cluster. The free tier is a replica set, so it supports transactions.
   2. Under **Database Access**, add a user with a password.
   3. Under **Network Access**, allow your server's IP address.
   4. Choose **Connect → Drivers**, copy the connection string, fill in the user and password, and set it as `DB_URI`.

   **Cloudinary**

   1. Create an account and open **Settings → API Keys**.
   2. Copy the cloud name, API key and API secret into the three `CLOUDINARY_*` values.

   **Resend**

   1. Under **Domains**, add your domain and create the DNS records it shows.
   2. Under **API Keys**, create a key with sending access and set it as `RESEND_KEY`.
   3. Set `RESET_EMAIL_FROM` to a sender on that domain, such as `NovelNest <accounts@example.com>`.

3. **Initialize a fresh database**

   Set `ADMIN_ACCOUNT_EMAIL` to a valid address and `ADMIN_ACCOUNT_PASSWORD` to a unique password of at least eight characters before starting the API. Startup checks the four signing keys, connects to MongoDB, creates missing default settings, and creates the first admin if the database has none. The server starts listening after these steps succeed. Subsequent starts reuse the existing admin and settings.

4. **Run in development**

   ```bash
   npm run dev
   ```

   Starts the server with nodemon. The port comes from `PORT`. The sample sets `3000` and the fallback is `7980`. With the sample configuration, `curl http://localhost:3000/health` should return `{"status":"ok"}`.

5. **Build and run in production**

   ```bash
   npm run build
   npm start
   ```

---

## API Endpoints

Use `http://localhost:3000/api` with the sample environment. Send the access token as `Authorization: Bearer <accessToken>` on protected requests. User and admin sign-in return an `accessToken` valid for 15 minutes and a `refreshToken` valid for 30 days. On an expired access token, send `{"refreshToken":"<current-refresh-token>"}` to the appropriate refresh endpoint, store **both** replacements, and retry the original request once. Logout revokes the stored refresh token. Users with sessions from the previous token format must sign in again.

Authentication requests share a limit of 10 per IP per 15 minutes across user and admin login, refresh and logout, user registration, and password changes. Reset emails are limited to 3 per 15 minutes for each IP and for each email address. Reset submissions are limited to 5 in the same way. Verification emails and codes are limited to 3 and 5 per account. Novel and chapter view credits share a limit of 30 per authenticated reader per minute. MongoDB shares the counters between API instances. After HTTP `429`, wait for the indicated retry interval.

### Users (`/api/users`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| POST | `/register` | Register with `name`, `email`, `password`, or use Google ID-token sign-in | Public |
| POST | `/login` | Sign in with `email_or_username` and `password`, or a Google ID token | Public |
| POST | `/refresh-token` | Rotate a user session with `refreshToken` | Refresh token |
| POST | `/logout` | Revoke the user’s refresh token | User |
| GET | `/getUser/:id` | Public profile by ID or `@username`: name, username, avatar, about, author flag, novels, follower counts and join date | Public |
| GET | `/profile/posts/:id` | Get a user's posts, novels, likes, and replies | Public |
| POST | `/resetPasswordMail` | Send a six-digit, ten-minute code to `email`. The reply never reveals whether the account exists. | Public |
| POST | `/resetPassword` | Submit the same `email`, the six-digit `code` as a string, and `newPassword` (at least eight characters) | Public |
| GET | `/me` | Get the current user, verified premium status, `purchaseAccountToken`, and chapter coin price | User |
| GET | `/profile` | Get the current user's profile with populated lists | User |
| GET | `/me/posts` | Get current user's posts, bookmarks, novels, liked, and commented posts | User |
| GET | `/me/liked` | Get posts liked by the current user | User |
| GET | `/me/bookmarks` | Get posts bookmarked by the current user | User |
| GET | `/me/replies` | Get posts the current user commented on | User |
| GET | `/notifications` | Get notifications + unread count | User |
| PUT | `/notifications/read` | Mark all notifications as read | User |
| PUT | `/notifications/:notificationId/read` | Mark one notification as read | User |
| GET | `/library` | Get saved, reading, and completed novels | User |
| POST | `/addToLibrary` | Save a novel to the library | User |
| POST | `/addToReading` | Add a novel to the reading list | User |
| POST | `/readChapter` | Update the reader’s current chapter | User |
| POST | `/removeFromLibrary` | Remove a novel from the library | User |
| GET | `/savedNovels` | Get saved novels | User |
| POST | `/sendVerificationEmail` | Email a six-digit code to the signed-in user | User |
| POST | `/verifyEmail` | Confirm the email with `code` | User |
| POST | `/changePassword` | Change password (old + new) | User |
| POST | `/toggleFollowing` | Follow/unfollow a user | User |
| POST | `/subscribePremium` | Verify store evidence and return `plan` and `currentPeriodEnd` | User |
| POST | `/update` | Update profile (multipart, optional JPG, PNG or WebP avatar) | User |
| POST | `/push-token` | Register or clear the Expo push token | User |

For Google login or registration, send `{"isGoogle":true,"idToken":"<Google-ID-token>"}`. The backend validates Google's signature and audience, requires a verified email, and uses the Google subject to identify the account. Password accounts retain password sign-in. The former `POST /api/users/token` endpoint has been removed.

A successful password reset consumes the code and clears the account's remaining reset codes and stored refresh token. A code issued to one email cannot reset another account.

### Coins (`/api/coins`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/balance` | Returns `coins` and `unlockedChapters` | User |
| POST | `/unlock-chapter` | Send `chapterId` and optionally the displayed `expectedCost`. Debits once and returns the updated balance. | User |
| GET | `/reward-callback` | Credits the signed reward amount once per AdMob transaction ID. Configure this URL in AdMob. | AdMob signature |

An unlock returns `402` for insufficient coins and `409` when the quoted cost changed. Refresh the chapter to display the new price before retrying. A repeated unlock for a chapter the reader can already access returns the balance without a second debit.

### Admin (`/api/admin`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| POST | `/login` | Admin email and password sign-in | Public |
| POST | `/refresh-token` | Rotate an admin session with `refreshToken` | Admin refresh token |
| POST | `/logout` | Revoke the admin’s refresh token | Admin |
| GET | `/getCurrentAdmin` | Get the current admin | Admin |
| GET | `/settings` | Get platform settings (earning rates) | Admin |
| PUT | `/settings/:id` | Update platform settings | Admin |
| GET | `/earnings` | Earnings summary with pending, completed and rejected payouts | Admin |
| POST | `/process-payout/:id` | Complete a pending payout and release its reserved amount in one transaction | Admin |
| POST | `/reject-payout/:id` | Reject a pending payout with a `reason` of up to 300 characters and return the amount to the author | Admin |
| GET | `/getAdminStats` | Platform statistics | Admin |
| GET | `/getAllUsers` | List users (search, `isAuthor` filter, pagination) | Admin |
| GET | `/author` | List authors with aggregated stats | Admin |
| GET | `/author/:id` | Get a single author with stats | Admin |
| POST | `/send-notification` | Send a promotional push notification | Admin |
| GET | `/campaigns` | List previous campaigns | Admin |

### Author (`/api/author`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/popular` | Popular authors ranked by views, likes, followers | Public |
| GET | `/novels/:id` | Novels by author ID (paginated) | Public |
| GET | `/me` | Current author, stats and all payouts | User |
| GET | `/novels` | Current author's novels (paginated) | User |
| GET | `/novel/:id` | Novel and chapter text for the editor or admin panel | Novel owner or admin |
| POST | `/request-payout` | Reserve a positive amount from the available balance | Author |

### Novels (`/api/novel`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/` | List novels (`status`, `genre`, `search`, `sort`, `all`, pagination) | Public |
| GET | `/auto` | Auto-generated novel list | Public |
| GET | `/getByCategories` | Novel categories | Public |
| GET | `/getByCategory/:cat` | Novels in a category | Public |
| GET | `/getNovelsByGenre/:genre` | Novels by genre | Public |
| GET | `/getSimilarNovels/:id` | Similar novels | Public |
| GET | `/searchNovels/:query` | Search novels | Public |
| GET | `/getUserNovels/:id` | Novels by user | Public |
| GET | `/:id` | Novel details with author, chapters, reviews | Public |
| POST | `/:id/views` | Record an eligible reader view | User |
| POST | `/` | Create a novel (multipart cover) | User |
| POST | `/create` | Bulk-create novels for the signed-in user. A supplied `author_id` must match that user. | User |
| PUT | `/:id` | Update a novel (multipart cover) | User (owner) |
| DELETE | `/:id` | Delete a novel | Novel owner or admin |
| POST | `/:id/like` | Toggle a novel like | User |
| POST | `/:id/review` | Add your review, or update it if you already reviewed the novel | User |

### Chapters (`/api/chapter`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/novel/:novelId/chapters` | Chapter metadata, with chapter text omitted | Public |
| GET | `/:id` | Read a free chapter or check access to a premium chapter | Optional user token |
| POST | `/:id/views` | Record an eligible reader view of an accessible chapter | User |
| POST | `/` | Create a chapter in an owned novel | Novel owner |
| PUT | `/:id` | Edit `title`, `content`, or `isPremium`. The server controls views and earnings. | Novel owner |
| DELETE | `/:id` | Delete a chapter | Novel owner |
| POST | `/comment/:id` | Add a comment to a chapter | User |
| GET | `/comment/:id` | Comments on a chapter | Public |

For a locked premium chapter, `GET /api/chapter/:id` returns HTTP `200` with `isPremiumLocked: true`, the current `premiumChapterCoins`, and chapter metadata. The response omits `chapter.content`. The novel's author, a reader with a verified active subscription, or a reader with a coin unlock receives the text. Reading metadata and comments does not credit earnings.

### Posts (`/api/posts`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/trending` | Posts sorted by views | Public |
| GET | `/latest` | Posts sorted by creation date | Public |
| GET | `/:id` | Post details | Public |
| GET | `/getPostComments/:id` | Comments on a post | Public |
| GET | `/getUserPosts/:id` | Posts by user | Public |
| GET | `/novel/recent-posts/:novelId` | Recent posts for a novel | Public |
| GET | `/novel/engagement-posts/:novelId` | Engagement posts for a novel | Public |
| GET | `/feed/followed` | Posts from followed users | User |
| POST | `/` | Create a post (title, content, novel, spoiler) | User |
| POST | `/addPostComment/:id` | Comment on a post | User |
| PUT | `/:id` | Update a post | User (owner) |
| DELETE | `/:id` | Delete a post and its related data | User (owner) |
| POST | `/:id/like` | Toggle a post like | User |
| POST | `/:id/bookmark` | Toggle a post bookmark | User |
| POST | `/:id/view` | Increment post views | User |

### Comments (`/api/comments`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/` | All comments | Public |
| GET | `/:id` | Comment by ID | Public |
| POST | `/` | Create a comment | User |
| PUT | `/:id` | Update a comment | User (owner) |
| DELETE | `/:id` | Delete a comment | User (owner) |
| POST | `/:id/like` | Toggle a comment like | User |

### Collections (`/api/collections`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/` | List collections (optional `type`, `populate=true`) | Public |
| GET | `/:id` | Collection details | Public |
| POST | `/` | Create a collection (multipart cover) | Admin |
| PUT | `/:id` | Update a collection | Owning admin |
| DELETE | `/:id` | Delete a collection | Owning admin |
| GET | `/:id/novels-not-in-collection` | Novels available to add | Public |
| POST | `/remove-novel` | Remove a novel from a collection | Owning admin |

The API assigns `author_id` from the signed-in admin when creating a collection and checks any supplied `author_id` against that identity. Only the creating admin can change or delete a collection with a recorded owner. An authenticated admin can still maintain legacy collections that have no owner recorded.

### Subscription verification

Before starting a store purchase, fetch `GET /api/users/me` and pass its `purchaseAccountToken` to Google Play as the obfuscated account ID or to StoreKit as the app account token. On purchase or restore, send one of these JSON bodies to `POST /api/users/subscribePremium` with the user's access token.

```json
{ "platform": "android", "receipt": "<Google Play purchase token>" }
```

```json
{ "platform": "ios", "receipt": "<base64 App Store receipt>" }
```

The backend checks Play's subscription record or Apple's `verifyReceipt` response for the configured app, product, account and expiry. The supported product IDs are `premium_monthly` and `premium_yearly`. The response contains the verified plan and period end. The mobile app finishes the transaction after verification succeeds. Subsequent access checks reuse a recent store check for up to five minutes and enforce the stored expiry.

See `src/routes/*.ts` for the route definitions.

---

## Earnings & Payouts

The backend tracks earnings based on configurable rates in `AdminSettings`:

- `novelViewsAmount` – amount earned per novel view
- `chapterViewsAmount` – amount earned per free chapter view
- `premiumChapterViewsAmount` – amount earned per premium chapter view
- `premiumChapterCoins` – coin cost charged to readers for premium chapters

The mobile client submits a separate authenticated view when a reader opens a novel or an accessible chapter. One reader can credit a given novel or chapter once per UTC day. The author's own views earn nothing. Views by readers who have not verified their email are counted but earn nothing, so nobody can farm earnings with throwaway accounts. An eligible view credits the configured rate once and updates the author's available balance, total earnings, and monthly earnings in the same transaction.

To request a payout, send a positive numeric `amount` and a UUID `requestId` to `POST /api/author/request-payout`. Reuse the same ID and amount when retrying that request. The API returns its original reference. A new request reserves the amount by moving it from available balance to pending payout. An admin can complete it once with `POST /api/admin/process-payout/:id`. This records completion in NovelNest. The endpoint does not initiate a bank or PayPal transfer.

To refuse a request, send `POST /api/admin/reject-payout/:id` with a `reason`. The amount returns to the author's available balance and the author sees the reason.

Earnings are private. Public novel, chapter and user responses never include them.

---

## Push Notifications

`services/pushNotificationService.ts` uses the Expo push API to notify:

- Readers of a novel when a new chapter is published (`notifyNewChapter`)
- Followers of an author when a new novel is published (`notifyNewNovel`)
- All users when an admin sends a promotional campaign (`sendPromotionalNotification`)

In-app notifications are stored in the `Notification` model at the same time. Users register their device token with `POST /api/users/push-token` (use `expo-notifications` in the mobile app).

---

## Modifying the Project

- **Add a route**: create/update a file in `src/routes`, implement the handler in `src/controllers`, and mount it in `src/index.ts`
- **Add a model**: define a Mongoose schema in `src/models`
- **Middleware**: extend `src/middleware` (auth, errors, file upload)
- **Services**: add business logic in `src/services` (e.g., earnings, notifications)
- **Utils**: common helpers and email templates in `src/utils`

---

## Testing

```bash
npm test
```

This builds the project and runs `tests/security.test.cjs` and `tests/review.test.cjs` against a temporary in-memory MongoDB replica set. It never uses your `DB_URI`. The first run downloads a MongoDB binary of about 85 MB.

The tests check startup, sessions, email codes, permissions, premium access, reward credits, reviews, uploads, payouts and rate limits. They also request the public endpoints and fail if a private field appears. Google, Apple, AdMob and email responses are simulated, so try those services with your own accounts before release.

To use your own local replica set instead, set `TEST_MONGO_PORT` to its port. The tests create a random database and remove it afterwards.

---

## Deployment Notes

- Set all environment variables on the server, including all four distinct JWT signing keys and the store credentials
- Use a managed MongoDB (e.g., Atlas) with backups
- Configure `CLIENT_URL` to match the allowed web origin (CORS)
- Serve the compiled `dist/` with a process manager (PM2) or a platform like Render/Railway/Fly
- Set up Cloudinary credentials and a verified Resend domain
- Enable HTTPS and collect the server's console output with your host or process manager
