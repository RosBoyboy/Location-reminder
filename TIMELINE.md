# LocRem Project Timeline & Roadmap

This document outlines the development phases for the LocRem (Location-Based Reminder) system, focusing on an initial independent Android APK release.

## 🟢 Phase 1: Landing Page & Marketing (Completed)
- [x] Scaffold Next.js 14 project with Tailwind CSS & TypeScript.
- [x] Implement UI/UX with Shadcn components, Lucide icons, and Framer Motion.
- [x] Build core sections: Hero, How It Works, Features, Use Cases, FAQ.
- [x] Configure for "Direct APK Download" instead of Google Play.
- [x] Add Privacy Policy and Terms of Service placeholder pages.

## 🟡 Phase 2: Core App Development (Next Steps)
- [ ] **Choose App Framework**: Decide between React Native (Expo), Flutter, or Native Android (Kotlin).
- [ ] **Core UI**: Build the screens (Dashboard, Add Reminder, Map/Location picker, Settings).
- [ ] **Geofencing Engine**: Implement background location tracking utilizing OS-level Geofence APIs.
- [ ] **Notification System**: Trigger local push notifications when entering/exiting a geofence.
- [ ] **Local Storage**: Save reminder data and trigger history reliably on the device.

## ⚪ Phase 3: Build & APK Distribution
- [ ] **Generate Signed APK**: Build a release-ready `.apk` file.
- [ ] **Host the APK**: Upload the `.apk` file to the `public/` folder in this Next.js project (or external host like AWS S3 / GitHub Releases).
- [ ] **Link Download Button**: Update the "Download APK" button in `Download.tsx` and `Hero.tsx` to point directly to the hosted file (e.g., `href="/locrem-v1.0.0.apk"`).
- [ ] **Alpha/Beta Testing**: Share the landing page with early users to sideload and test the app.
- [ ] **Gather Feedback**: Fix bugs related to background battery usage and GPS accuracy.

## ⚪ Phase 4: Future Expansion (Post-Launch)
- [ ] **Cloud Sync (Optional)**: Integrate Firebase or Supabase to back up user reminders.
- [ ] **Google Play Store Release**: Pay the $25 Google Play Developer fee and submit the app for official Store review for broader trust and reach.
- [ ] **iOS Version**: Port the geofencing logic to iOS and launch on the Apple App Store (requires $99/year Apple Developer account).
