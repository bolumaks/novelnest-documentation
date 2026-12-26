# Introduction

Welcome to the **NovelNest** documentation! This guide covers setup, configuration, and customization for the complete NovelNest platform: the mobile app, the web application (admin and author panels), and the backend API.

## What is NovelNest?

NovelNest is a **feature-rich reading and social platform** for novel readers, authors, and administrators.

Readers get an extensive library of novels that can be explored by **genre**, **category**, or **curated collections**, and enjoyed chapter-by-chapter inside a customizable reader (font size and page color). Beyond reading, NovelNest includes a vibrant social layer: posts, comments, likes, bookmarks, follows, notifications, and messages.

Authors manage their novels and chapters through a dedicated author panel, track views and earnings, and request payouts. Administrators manage the whole platform through an admin dashboard with user/author management, novel and collection management, payments, and configurable earning settings.

The platform is monetized through **AdMob** (banner, interstitial, and rewarded ads), a **coin/reward center**, and **in-app premium subscriptions** (`expo-iap` on Google Play and the App Store) that unlock premium chapters and an ad-free experience. The backend verifies store purchases and keeps each reader’s coin balance and chapter unlocks available across devices.

## What's Included

| Package | Technology |
| --- | --- |
| Mobile App | **React Native (Expo)** – Android + iOS |
| Web Application | **React + Vite + TypeScript** – admin & author panels |
| Backend API | **Node.js + Express + TypeScript** |
| Database | **MongoDB (Mongoose)** |
| Media Storage | **Cloudinary** |
| Email | **Resend** |
| Push Notifications | **Expo Push Notifications** |
| Monetization | **AdMob + expo-iap subscriptions + coins** |
| Source Code | **100% customizable** – mobile, web, and backend |
| Documentation | **Step-by-step** installation and configuration |
| Updates | **Free updates** through your CodeCanyon downloads |

## Getting Started

The documentation is organized into these sections:

1. **Admin Panel & Web Application** – setup and configuration of the admin and author panels
2. **Mobile Application** – setup, builds, and customization of the mobile app
3. **Backend Application** – installation, environment, and API reference
4. **Features** – an overview of everything the platform offers
5. **ChangeLog** – release history and what changed in each update
6. **Support** – FAQs, contact, and rating information

## Key Features

- **Multi-platform**: one backend serving a mobile app and a web application
- **Reader-first experience**: customizable reader, reading progress, and libraries
- **Social layer**: posts, comments, likes, bookmarks, follows, notifications, and messages
- **Author monetization**: view-based earnings, premium chapters, and payout requests
- **Admin control**: statistics, user/author/novel/collection management, payments, and settings
- **Modern stack**: React 19, Vite, Expo SDK 54, Node.js, TypeScript, MongoDB, and Tailwind CSS

## System Requirements

### Backend & Web Application

- Node.js 20.19 or later (tested with Node.js 24)
- A hosting environment that supports Node.js (VPS recommended, or a platform like Render/Railway/Fly for the API and Vercel/Netlify for the web app)
- At least **3–4 GB of free RAM** on the server for the backend processes
- **MongoDB** replica set (local or Atlas) for transactional updates
- **Cloudinary** account for image uploads
- **Resend** account and verified sender for account emails

### Mobile App

- **Expo SDK 54** with **React Native 0.81**
- Expo CLI and EAS CLI
- Android Studio + SDK (for Android builds)
- Xcode (for iOS builds)
- AdMob, Google Play/App Store accounts for ads and subscriptions

### Accounts and Running Costs

Hosting, MongoDB, Resend, Cloudinary, Firebase, Google Play, the Apple Developer Program and AdMob are separate services. **They are not included with NovelNest.** You create the accounts and pay any fees to each provider. See [Prerequisites](/docs/prerequisites).

## Support

Need help? Visit the [Support](/docs/support) page, check the [FAQs](/docs/faqs), or [contact us](/docs/contact). Thank you for choosing NovelNest!
