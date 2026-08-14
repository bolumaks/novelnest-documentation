# NovelNest Backend

This is the backend service for **NovelNest**, a reading and social platform.

It is built with **Node.js (TypeScript)**, **Express**, and **MongoDB (Mongoose)**, and exposes a REST API for novels, chapters, users, posts, comments, reviews, collections, notifications, earnings, payouts, and admin operations.

The backend integrates with **Cloudinary** for media uploads, **Resend/Nodemailer** for email, **Expo** for push notifications, and uses **JWT-based authentication** with separate user and admin secrets.

---

## Features

### Authentication & Accounts

- User and admin login
- Google sign-in (auto-registers new Google users)
- JWT authentication with role separation (user / admin / user-or-admin)
- Password reset via emailed OTP and password change flow
- Profile update with avatar upload to Cloudinary

### Readers

- Browse novels by genre, category, status, and collection
- Search novels and view similar novels
- Novel detail pages with ratings, reviews, likes, and view counters
- Personal library: saved novels, reading list (with current chapter progress), and completed novels
- Reading streaks and chapter counters
- Chapter comments

### Social

- Posts with optional spoiler flag, likes, bookmarks, views, and comments
- Feeds: trending, latest, followed users, novel-specific (recent/engagement)
- Follow/unfollow authors and readers
- Notifications with grouping (follow, like, comment, new chapter, new novel, promotional) and read/unread state

### Premium & Monetization

- Premium chapters flagged by authors
- Configurable earning rates per novel view, chapter view, and premium chapter view
- Author earnings, available balance, pending payouts, and monthly earnings
- Payout requests and admin payout processing
- In-app notifications plus push notifications for new chapters, new novels, and promotional campaigns

### Admin

- Platform statistics (users, authors, novels, chapters, views, posts, comments, earnings)
- User and author management with search, filtering, and pagination
- Earnings details and payout processing
- Configurable platform settings
- Promotional push notifications and campaign history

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
- **Email**: Resend + Nodemailer
- **Push Notifications**: Expo Server SDK
- **Logging**: Winston + Daily Rotate
- **Job Queue**: Bull (Redis required if enabled)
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

Models: `User`, `Admin`, `AdminSettings`, `Novel`, `Chapter`, `Post`, `Comment`, `Review`, `Collection`, `Notification`, `Payout`, `Campaign`, `ResetPasswordOTP`.

---

## Prerequisites

- Node.js **18+**
- npm or pnpm
- MongoDB instance (local or Atlas)
- Cloudinary account (for image uploads)
- Resend API key or SMTP credentials (for email)
- Redis (optional, only if enabling the Bull queue)

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   # or
   pnpm install
   ```

2. **Configure environment**

   Copy `.env.example` to `.env` and fill in the values:

   ```env
   PORT=8099
   DB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/novelnest
   JWT_SECRET_USERS=your_jwt_secret_for_users
   JWT_SECRET_ADMIN=your_jwt_secret_for_admin
   JWT_EXPIRE=60d
   CLOUDINARY_CLOUD_NAME=xxxx
   CLOUDINARY_API_KEY=xxxx
   CLOUDINARY_API_SECRET=xxxx
   RESEND_KEY=your_resend_key
   CLIENT_URL=https://www.yourdomain.com
   ADMIN_ACCOUNT_EMAIL=admin@yourdomain.com
   ADMIN_ACCOUNT_PASSWORD=your_admin_password
   ```

   **MongoDB**: Create an account [here](https://www.mongodb.com/cloud/atlas/register), create a project, and build a cluster:

   ![Create a MongoDB project](/mongo1.png)
   *Create a new project in MongoDB Atlas.*

   ![Create a MongoDB cluster](/mongo2.png)
   *Create a new cluster in your project.*

   ![Select a cluster plan](/mongo3.png)
   *Choose a plan and region for the cluster.*

   ![Create a database user](/mongo4.png)
   *Create a database user with a username and password.*

   ![Copy the connection string](/mongo5.png)
   *Copy the connection string and replace `<user>` and `<pass>` with your database user credentials.*

   **Cloudinary**: Sign up for a free [Cloudinary account](https://cloudinary.com/users/register_free) and copy your cloud name, API key, and API secret:

   ![Cloudinary dashboard showing API keys](/cloudinary.png)
   *Cloudinary dashboard with the cloud name, API key, and API secret.*

   **Resend**: Create an account at [Resend](https://resend.com/signup), copy your API key, and add a verified domain so transactional emails (OTP, password reset) can be sent:

   ![Resend API keys screen](/Screenshot%202025-09-08%20141811.png)
   *Resend dashboard showing the API key.*

3. **Seed the admin account**

   The backend does not expose a public "register admin" endpoint. Create the first admin by either:

   - Setting `ADMIN_ACCOUNT_EMAIL` and `ADMIN_ACCOUNT_PASSWORD` in `.env` and uncommenting `createAdminAccount()` in `src/index.ts`, or
   - Inserting an `Admin` document directly in MongoDB (the password is hashed with bcrypt, salt rounds = 10).

4. **Run in development**

   ```bash
   npm run dev
   ```

   Starts the server with nodemon. The port is read from `PORT` (default `7980`; the included `.env` uses `8099`).

5. **Build and run in production**

   ```bash
   npm run build
   npm start
   ```

---

## API Endpoints

Base URL: `http://localhost:<PORT>/api`

### Users (`/api/users`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| POST | `/register` | Register a new user (email or Google) | Public |
| POST | `/login` | Login with email/username/password or Google | Public |
| POST | `/token` | Issue a JWT for an existing email | Public |
| GET | `/getUser/:id` | Get a public user by ID or `@username` | Public |
| GET | `/profile/posts/:id` | Get a user's posts, novels, likes, and replies | Public |
| POST | `/resetPasswordMail` | Send a password-reset OTP email | Public |
| POST | `/resetPassword` | Reset password with OTP + new password | Public |
| GET | `/me` | Get the current user | User |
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
| POST | `/readChapter` | Record a chapter read (progress + streak) | User |
| POST | `/removeFromLibrary` | Remove a novel from the library | User |
| GET | `/savedNovels` | Get saved novels | User |
| POST | `/changePassword` | Change password (old + new) | User |
| POST | `/toggleFollowing` | Follow/unfollow a user | User |
| POST | `/subscribePremium` | Mark a user as premium with a plan (`monthly`/`yearly`) | User |
| POST | `/update` | Update profile (multipart, optional avatar) | User |
| POST | `/push-token` | Register or clear the Expo push token | User |

### Admin (`/api/admin`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| POST | `/login` | Admin login | Public |
| GET | `/getCurrentAdmin` | Get the current admin | Admin |
| GET | `/settings` | Get platform settings (earning rates) | Admin |
| PUT | `/settings/:id` | Update platform settings | Admin |
| GET | `/earnings` | Earnings summary + pending/completed payouts | Admin |
| POST | `/process-payout/:id` | Mark a payout as completed | Admin |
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
| GET | `/me` | Current author + stats + completed payouts | User |
| GET | `/novels` | Current author's novels (paginated) | User |
| GET | `/novel/:id` | Author view of a novel with chapters | User |
| POST | `/request-payout` | Request a payout from the available balance | User |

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
| POST | `/:id/views` | Increment novel views | Public |
| POST | `/` | Create a novel (multipart cover) | User |
| POST | `/create` | Bulk-create novels for an author | Public |
| PUT | `/:id` | Update a novel (multipart cover) | User (owner) |
| DELETE | `/:id` | Delete a novel | User/Admin |
| POST | `/:id/like` | Toggle a novel like | User |
| POST | `/:id/review` | Add a review/rating | User |

### Chapters (`/api/chapter`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/novel/:novelId/chapters` | All chapters of a novel | Public |
| GET | `/:id` | Chapter details (tracks views + earnings) | Public |
| POST | `/` | Create a chapter (supports `isPremium`) | User |
| PUT | `/:id` | Update a chapter | User |
| DELETE | `/:id` | Delete a chapter | User |
| POST | `/comment/:id` | Add a comment to a chapter | User |
| GET | `/comment/:id` | Comments on a chapter | Public |

### Posts (`/api/posts`)

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/trending` | Posts sorted by views | Public |
| GET | `/latest` | Posts sorted by creation date | Public |
| GET | `/:id` | Post details (increments views) | Public |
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
| POST | `/:id/view` | Increment post views | Public |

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
| GET | `/:id` | Collection details (optional `view=true` to count a view) | Public |
| POST | `/` | Create a collection (multipart cover) | Admin |
| PUT | `/:id` | Update a collection | Public |
| DELETE | `/:id` | Delete a collection | Public |
| GET | `/:id/novels-not-in-collection` | Novels available to add | Public |
| POST | `/remove-novel` | Remove a novel from a collection | Public |

See `/src/routes/*.ts` for the source of truth.

---

## Earnings & Payouts

The backend tracks earnings based on configurable rates in `AdminSettings`:

- `novelViewsAmount` – amount earned per novel view
- `chapterViewsAmount` – amount earned per free chapter view
- `premiumChapterViewsAmount` – amount earned per premium chapter view
- `premiumChapterCoins` – coin cost charged to readers for premium chapters

When a chapter or novel is opened, the corresponding earnings service (`services/earningsProcessing.ts`) credits the author's total earnings, available balance, and monthly earnings. Authors can request payouts (`/api/author/request-payout`), which creates a pending `Payout`; admins approve them from the payments page or via `/api/admin/process-payout/:id`.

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

No formal test suite is configured. We recommend adding **Jest** or **Vitest** with `supertest` for route-level tests.

---

## Deployment Notes

- Set all environment variables on the server, especially `JWT_SECRET_USERS` and `JWT_SECRET_ADMIN` (keep them strong and unique)
- Use a managed MongoDB (e.g., Atlas) with backups
- Configure `CLIENT_URL` to match the allowed web origin (CORS)
- Serve the compiled `dist/` with a process manager (PM2) or a platform like Render/Railway/Fly
- Set up Cloudinary credentials and a verified Resend domain
- Enable HTTPS and monitor logs (Winston writes rotated daily logs when configured)
