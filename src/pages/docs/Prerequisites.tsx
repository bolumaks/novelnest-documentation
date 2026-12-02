import { DocLayout } from "@/components/layout/DocLayout";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";

const prerequisitesContent = `# Prerequisites

Before installing NovelNest, make sure your system meets the following requirements for each component.

## Shared Requirements

- **Node.js 24** for the documented setup
- **npm** or **pnpm** for installing dependencies
- **Git** for version control
- A code editor (VS Code recommended)
- An API testing tool such as Postman or Insomnia (optional, for verifying endpoints)

## Backend API

### Runtime

- Node.js 24 was used to verify the backend build
- At least **3–4 GB of free RAM** to run the backend comfortably

### Services

- **MongoDB** – a transaction-capable replica set, either local or on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
- **Cloudinary** account for image uploads (novel covers, collection covers, avatars)
- **Resend** API key and a sender on a verified domain for password-reset emails
- **Redis** – optional, only required if you enable the Bull job queue

### Environment

- A registered domain or the ability to set \`CLIENT_URL\` for CORS
- Four independent JWT signing secrets and initial admin credentials
- Google OAuth web client IDs for the backend audience allowlist
- HTTPS for the production API and AdMob reward callback

## Web Application (Admin & Author Panels)

### Runtime

- Node.js 24 for the documented setup
- The NovelNest backend API running and reachable

### Accounts

- A **Firebase project** with Google Authentication enabled (for Google sign-in)
- Initial admin email and password configured for the first backend startup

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
- Matching Firebase iOS configuration supplied through the EAS file variable \`GOOGLE_SERVICES_PLIST\`
- An iOS simulator or physical device for testing

### Accounts & Keys

- **AdMob** account with rewarded unit IDs and a server-side verification callback URL
- **Google Play Console** and/or **App Store Connect** accounts for subscriptions (expo-iap products: \`premium_monthly\`, \`premium_yearly\`). See the [ExpoIAP setup guide](https://www.openiap.dev/docs/setup/expo) for configuring in-app purchases with Expo
- Backend credentials with Google Play Developer API access and the Apple app-specific shared secret for the platforms you sell on
- A **Firebase** project for Google sign-in and push notifications

## Network Requirements

- **Port 80/443**: for the web app and API (HTTPS recommended)
- **Port 22**: SSH access for server management
- **Custom port**: the backend API port (default \`7980\`, sample \`env.example\` sets \`3000\`) must be reachable from the web app and mobile app

## Verification Checklist

Before proceeding with installation, verify that you have:

- [ ] Node.js and the package manager installed
- [ ] MongoDB replica-set connection string ready
- [ ] Cloudinary account and API keys ready
- [ ] Resend account with a verified domain and API key
- [ ] Backend environment prepared with four distinct signing keys and initial admin credentials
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
