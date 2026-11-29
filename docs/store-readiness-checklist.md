# AdaptiveMinds — App Store Readiness Checklist

Status: **Pre-submission preparation**
Do not publish to either store without explicit authorisation from the product owner.

---

## 1. App Identifiers

| Item | iOS / iPadOS | Android |
|---|---|---|
| Bundle / App ID | `com.adaptiveminds.app` (register at developer.apple.com) | `com.adaptiveminds.app` (register at play.google.com/console) |
| App name | AdaptiveMinds | AdaptiveMinds |
| Version string | `1.0.0` | versionName `1.0.0`, versionCode `1` |
| Minimum OS | iOS 16 / iPadOS 16 | Android 8.0 (API 26) |

---

## 2. Signing and Provisioning

### iOS
- [ ] Apple Developer Program membership active ($99/year)
- [ ] App ID registered at developer.apple.com
- [ ] Distribution certificate created and installed in Keychain
- [ ] App Store provisioning profile created and downloaded
- [ ] Push notification entitlement (if adding push notifications later)
- [ ] Xcode "Automatically manage signing" configured for `com.adaptiveminds.app`

### Android
- [ ] Google Play Developer account active ($25 one-time fee)
- [ ] Keystore generated and backed up securely (`keytool -genkey -v ...`)
- [ ] `release` signing config in `android/app/build.gradle`
- [ ] Store listing created in Google Play Console

---

## 3. Build Configurations

### iOS
- [ ] Scheme `App` set to Release configuration
- [ ] `ENABLE_BITCODE = NO` (Bitcode deprecated for iOS 16+)
- [ ] `SWIFT_VERSION = 5`
- [ ] Build number incremented for every App Store upload
- [ ] Archive and upload via Xcode Organiser → Distribute → App Store Connect

### Android
- [ ] Build type `release` configured with minify and signing
- [ ] AAB (Android App Bundle) format used (required since Aug 2021)
- [ ] `minSdkVersion 26`, `targetSdkVersion 34` (latest required level)
- [ ] Upload via Google Play Console → Internal Testing → Release

---

## 4. Privacy Declarations

### iOS Privacy Manifest (`PrivacyInfo.xcprivacy`)
Required for iOS 17+ apps using any of Apple's listed APIs.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>NSPrivacyTracking</key>
  <false/>
  <key>NSPrivacyTrackingDomains</key>
  <array/>
  <key>NSPrivacyCollectedDataTypes</key>
  <array>
    <dict>
      <key>NSPrivacyCollectedDataType</key>
      <string>NSPrivacyCollectedDataTypeEmailAddress</string>
      <key>NSPrivacyCollectedDataTypeLinked</key>
      <true/>
      <key>NSPrivacyCollectedDataTypeTracking</key>
      <false/>
      <key>NSPrivacyCollectedDataTypePurposes</key>
      <array>
        <string>NSPrivacyCollectedDataTypePurposeAppFunctionality</string>
      </array>
    </dict>
    <dict>
      <key>NSPrivacyCollectedDataType</key>
      <string>NSPrivacyCollectedDataTypeOtherUserContent</string>
      <key>NSPrivacyCollectedDataTypeLinked</key>
      <true/>
      <key>NSPrivacyCollectedDataTypeTracking</key>
      <false/>
      <key>NSPrivacyCollectedDataTypePurposes</key>
      <array>
        <string>NSPrivacyCollectedDataTypePurposeAppFunctionality</string>
      </array>
    </dict>
  </array>
  <key>NSPrivacyAccessedAPITypes</key>
  <array/>
</dict>
</plist>
```

### Android Data Safety (Play Console)
- [ ] Declare: collects email address, linked to user, not used for tracking
- [ ] Declare: collects learning progress data, linked to user, not shared with third parties
- [ ] Declare: data can be deleted (account deletion available)
- [ ] No advertising identifiers used — confirm `ADVERTISING_ID` permission is absent

---

## 5. Child-Targeted App Policies

### COPPA (US) / GDPR-K (UK/EU)
- [ ] App is directed at children under 13
- [ ] Parental consent gate implemented (✅ already in `/dashboard/layout.tsx`)
- [ ] No behavioural advertising, no cross-app tracking
- [ ] No social features (DMs, public profiles) — **confirm this is still true**
- [ ] No in-app purchases, no subscriptions, no ads
- [ ] Privacy policy linked from app and website (`/privacy`)
- [ ] Privacy policy covers children's data collection, use and deletion rights

### Apple Kids Category
- [ ] App submitted under "Kids" category in App Store Connect
- [ ] No third-party analytics SDKs that track children
- [ ] No third-party advertising SDKs
- [ ] External links are behind a parental gate (not accessible by children directly)

### Google Families Policy
- [ ] Target audience declared as "Under 13" in Play Console
- [ ] App complies with Google Play Families policy
- [ ] No non-compliant ads or SDKs

---

## 6. Parental Gate

Apple requires a parental gate before any content accessible only by adults (e.g. external links, account settings).

- [ ] Implement a parental gate for the "Sign Out" button (already child-accessible)
- [ ] Implement a parental gate before any external link (privacy policy, etc.)
- [ ] Parental gate must use a question that is "easy for an adult but not a child" (e.g. simple arithmetic)

---

## 7. Account Deletion

- [x] Account deletion implemented at `/dashboard/settings/delete-account`
- [ ] Deletion must be accessible from within the native app
- [ ] Deletion must remove all personal data within 30 days
- [ ] Submit deletion URL to Apple App Store Connect Data Deletion section

---

## 8. Permissions

The app requires **no device permissions** beyond internet access.

| Permission | Required? | Reason |
|---|---|---|
| Camera | ❌ No | — |
| Microphone | ❌ No | Web Speech API uses browser's permission flow |
| Location | ❌ No | — |
| Contacts | ❌ No | — |
| Notifications | Optional | Push notifications for weekly reports (not yet implemented) |

> If Web Speech API read-aloud is used on iOS: iOS WebView triggers a microphone
> permission dialog from the OS. Add `NSMicrophoneUsageDescription` to Info.plist.

---

## 9. Accessibility

- [x] All interactive elements have aria-labels
- [x] Colour contrast ≥ 4.5:1 for body text
- [x] Focus-visible ring on all interactive elements
- [x] `prefers-reduced-motion` respected
- [ ] VoiceOver / TalkBack test on physical device
- [ ] Dynamic font size support (system font scaling) — test at 200%
- [ ] No content relies solely on colour to convey meaning

---

## 10. Screenshots and Metadata

### iOS App Store Connect
- [ ] App icon 1024×1024 (no rounded corners — App Store applies them)
- [ ] iPhone 6.9" screenshots (1320×2868): 3+ required
- [ ] iPhone 6.5" screenshots (1284×2778): 3+ required (fallback)
- [ ] iPad 13" Pro screenshots (2064×2752): 3+ required
- [ ] iPad 12.9" screenshots (2048×2732): 3+ required (fallback)
- [ ] Localised screenshots if supporting multiple languages

### Google Play Console
- [ ] Feature graphic (1024×500)
- [ ] Phone screenshots 16:9 or 9:16 (1080×1920): 2–8 required
- [ ] Tablet screenshots 1280×800 or 1920×1080: 2 required for "tablet optimised" badge
- [ ] App icon 512×512 PNG

### Screenshot content suggestions
1. Learning map (adventure world grid)
2. Exercise in progress (phonics or maths)
3. Story reader
4. Drawing studio
5. Rewards / companion buddy
6. Parent dashboard

---

## 11. App Metadata

### App description (short, 80 chars)
```
Free, ad-free learning for children aged 4–7. Math, reading & more.
```

### App description (long, 4000 chars)
```
AdaptiveMinds is a completely free, ad-free learning world for children
aged 4–7. There are no subscriptions, no purchases and no advertising —
ever.

Features:
• Maths, reading, phonics and science adventures
• AI-adaptive difficulty that grows with your child
• Read-aloud stories with beautiful illustrations
• Drawing studio, coloring book and art activities
• Xylophone and music maker
• Coding introduction
• Rewards, badges and a growing companion buddy
• Parent dashboard with progress tracking
• Works on iPhone, iPad and Android tablets

Built with child safety and privacy as the top priority. No data is
sold. No tracking. Parental consent required before any child can access
learning content.
```

---

## 12. Demo Reviewer Access

Apple review requires a working test account.

- [ ] Create a permanent reviewer account:
  - Email: `reviewer@adaptiveminds-demo.com`
  - Password: (stored in App Store Connect Notes)
  - Role: PARENT with one STUDENT child linked and consent granted
- [ ] Ensure this account is never cleaned up by cron jobs
- [ ] Document in App Store Connect "Review Notes" field

---

## 13. Testing Requirements

### Before submission
- [ ] Tested on physical iPhone (latest iOS)
- [ ] Tested on physical iPad (latest iPadOS)
- [ ] Tested on Android phone (latest Android)
- [ ] Tested on Android tablet (latest Android)
- [ ] Tested with VoiceOver (iOS) and TalkBack (Android)
- [ ] Tested with airplane mode (offline fallback)
- [ ] Tested app backgrounding and resuming (session should persist)
- [ ] Tested account deletion end-to-end
- [ ] TestFlight beta distributed to at least 5 internal testers (iOS)
- [ ] Google Play Internal Testing track distributed to testers (Android)

---

## 14. Release Versioning

Use [Semantic Versioning](https://semver.org/):

```
1.0.0  — Initial App Store / Play Store release
1.0.x  — Patch: bug fixes, content updates
1.x.0  — Minor: new features, UX improvements
x.0.0  — Major: architectural changes, new platform support
```

iOS build number must be incremented on every upload (even for the same version).
Android versionCode must be incremented on every upload.

---

## 15. Release Process

1. Merge all changes to `main`
2. Tag the release: `git tag v1.0.0 && git push origin v1.0.0`
3. Deploy to Vercel (backend changes)
4. Build iOS AAR and upload to App Store Connect
5. Build Android AAB and upload to Google Play Console
6. Submit for review (do not do this without explicit authorisation)
7. Respond to any reviewer feedback within 5 business days

---

## Status Summary

| Area | Status |
|---|---|
| PWA (web install) | ✅ Implemented |
| iOS/Android native shell | ⏳ Capacitor PoC documented — not yet built |
| App identifiers | ⏳ Not yet registered |
| Signing | ⏳ Not yet configured |
| Privacy manifest | ⏳ Template provided |
| Parental gate for external links | ⚠️ Needs implementation |
| Account deletion | ✅ Implemented |
| Screenshots | ⏳ Not yet created |
| Demo reviewer account | ⏳ Not yet created |
| Store submission | 🚫 Not authorised |
