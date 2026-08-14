import { DocLayout } from "@/components/layout/DocLayout";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";

const prerequisitesContent = `# Prerequisites

Before installing NovelNest, make sure your system meets the following requirements for each component.

## Shared Requirements

- **Node.js 18+** (Node.js 20 LTS recommended)
- **npm** or **pnpm** for installing dependencies
- **Git** for version control
- A code editor (VS Code recommended)
- An API testing tool such as Postman or Insomnia (optional, for verifying endpoints)

## Backend API

### Runtime

- **Node.js 18+** on the server
- At least **3–4 GB of free RAM** to run the backend comfortably

### Services

- **MongoDB** – local instance or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) (recommended)
- **Cloudinary** account for image uploads (novel covers, collection covers, avatars)
- **Resend** account (or any SMTP provider) for transactional email
- **Redis** – optional, only required if you enable the Bull job queue

### Environment

- A registered domain or the ability to set \`CLIENT_URL\` for CORS
- HTTPS recommended for production

## Web Application (Admin & Author Panels)

### Runtime

- Node.js **18+**
- The NovelNest backend API running and reachable

### Accounts

- A **Firebase project** with Google Authentication enabled (for Google sign-in)
- The admin account seeded in the backend database

### Hosting

- Any static hosting platform (Vercel, Netlify, or a VPS) for the built web app
- A VPS or Node.js host for the backend (if not using a platform service)

## Mobile App (Expo / React Native)

### Development Environment

- **Expo SDK 54** with **React Native 0.83**
- **Expo CLI** and **EAS CLI** (install with \`npm i -g eas-cli\`)

### Platform-Specific Requirements

#### Android

- **Android Studio** with the Android SDK and platform tools
- A physical Android device or emulator for testing
- A \`google-services.json\` file in the project root

#### iOS (macOS only)

- **Xcode** (latest stable version)
- CocoaPods (managed automatically by Expo)
- An iOS simulator or physical device for testing

### Accounts & Keys

- **AdMob** account with app and ad unit IDs
- **Google Play Console** and/or **App Store Connect** accounts for subscriptions (expo-iap products: \`premium_monthly\`, \`premium_yearly\`). See the [ExpoIAP setup guide](https://www.openiap.dev/docs/setup/expo) for configuring in-app purchases with Expo
- A **Firebase** project for Google sign-in and push notifications

## Network Requirements

- **Port 80/443**: for the web app and API (HTTPS recommended)
- **Port 22**: SSH access for server management
- **Custom port**: the backend API port (default \`7980\`, sample \`.env\` uses \`8099\`) must be reachable from the web app and mobile app

## Verification Checklist

Before proceeding with installation, verify that you have:

- [ ] Node.js 18+ installed
- [ ] MongoDB database created and connection string ready
- [ ] Cloudinary account and API keys ready
- [ ] Resend account with a verified domain and API key
- [ ] Backend environment variables prepared (\`JWT_SECRET_USERS\`, \`JWT_SECRET_ADMIN\`, etc.)
- [ ] Firebase project configured (for web and mobile)
- [ ] Expo CLI and EAS CLI installed
- [ ] Android Studio (Android) or Xcode (iOS) ready
- [ ] AdMob and store accounts ready (ads and subscriptions)
- [ ] Domain name and SSL certificate (production)

## Next Steps

Once you've verified all prerequisites are met, proceed to the [Installation Guide](/docs/installation) to begin setting up NovelNest.

If you encounter any issues with the prerequisites, check our [Support](/docs/support) section for troubleshooting help.
`;

export default function Prerequisites() {
  return (
    <DocLayout>
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <MarkdownRenderer content={prerequisitesContent} />
      </div>
    </DocLayout>
  );
}
