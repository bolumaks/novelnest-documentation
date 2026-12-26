import { DocLayout } from "@/components/layout/DocLayout";
import { MarkdownRenderer } from "@/components/markdown/MarkdownRenderer";

const prerequisitesContent = `# Prerequisites

Before installing NovelNest, make sure your system meets the following requirements for each component.

## Accounts You Need (Not Included)

NovelNest is source code. The services it uses are separate, and you pay their fees directly to each provider. Check the current prices on their websites.

| Service | Used for | Required |
| --- | --- | --- |
| Hosting for the API and web panels | Running NovelNest online | Yes |
| MongoDB Atlas, or your own replica set | Database | Yes |
| Resend, and a domain | Verification and password-reset emails | Yes |
| Cloudinary | Covers and avatars | Yes |
| Firebase | Google sign-in and Android push notifications | For those features |
| Google Play Console | Publishing on Android, subscriptions | To publish on Android |
| Apple Developer Program | Publishing on iOS, subscriptions | To publish on iOS |
| AdMob | Ads and rewarded coins | To show live ads |
| Expo (EAS) | Cloud builds, updates and push | Optional |

## Shared Requirements

- **Node.js 20.19 or later** (tested with Node.js 24)
- **npm** for the backend and app, **pnpm** for the web panels
- A code editor (VS Code recommended)
- An API testing tool such as Postman or Insomnia (optional, for verifying endpoints)

## Backend API

### Runtime

- At least **3–4 GB of free RAM** to run the backend comfortably

### Services

- **MongoDB** – a transaction-capable replica set, either local or on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
- **Cloudinary** account for image uploads (novel covers, collection covers, avatars)
- **Resend** API key and a sender on a verified domain for account emails

### Environment

- A registered domain or the ability to set \`CLIENT_URL\` for CORS
- Four independent JWT signing secrets and initial admin credentials
- Google OAuth web client IDs for the backend audience allowlist
- HTTPS for the production API and AdMob reward callback

## Web Application (Admin & Author Panels)

### Runtime

- The NovelNest backend API running and reachable

### Accounts

- A **Firebase project** with Google Authentication enabled (for Google sign-in)
- Initial admin email and password configured for the first backend startup

### Hosting

- Any static hosting platform (Vercel, Netlify, or a VPS) for the built web app
- A VPS or Node.js host for the backend (if not using a platform service)

## Mobile App (Expo / React Native)

### Development Environment

- **Expo SDK 54** with **React Native 0.81**
- **Expo CLI** and **EAS CLI** (install with \`npm i -g eas-cli\`)

### Platform-Specific Requirements

#### Android

- **Android Studio** with the Android SDK and platform tools
- A physical Android device or emulator for testing
- Your own \`google-services.json\` to replace the placeholder file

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
- **Custom port**: the backend API port (\`3000\` in \`env.example\`) must be reachable from the web app and mobile app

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
