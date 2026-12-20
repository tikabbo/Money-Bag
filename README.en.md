# 💰 Money Bag

**Money, simply organized. Beautiful, free and ad-free.**
*টাকার হিসাব হোক সহজ, সুন্দর আর বিজ্ঞাপনমুক্ত।*

🇧🇩 [বাংলায় পড়ুন](README.md)

A free web app for tracking your personal income and expenses. Nothing to download or install. Open the link in any browser on your phone, tablet or PC.

### 🔗 Try it now: [tikabbo.github.io/Money-Bag](https://tikabbo.github.io/Money-Bag/)

> The app is available in **Bangla and English**. Choose your language on first launch and change it any time in Settings.

---

## ✨ Features

| | |
|---|---|
| 🧾 **Income & expenses** | Log transactions by category, a distinct icon for each, create your own categories and icons |
| 🏦 **Accounts** | Cash, bank, mobile wallet, credit card, savings, FDR and DPS, plus transfers between accounts |
| 🤝 **Dues & loans** | Track what you owe and what you are owed, with partial payments that update your account balance directly |
| 🎯 **Budget & goals** | Monthly budget, per-category limits, savings goals |
| 🔁 **Recurring entries** | Rent or salary-style transactions that are added automatically every month or week |
| 📊 **Reports** | Spending and income by category, 6-month comparison |
| 📝 **Notes** | Quick notes to remember things |
| 📤 **Export & import** | Excel, PDF and CSV export, CSV import, JSON backup and restore |
| 🔒 **Security** | PIN lock |
| 🎨 **Themes** | Light, dark and automatic, responsive from phone to desktop |
| 🌐 **Languages** | Bangla and English, switchable in Settings (more languages can be added) |

## ☁️ Where your data lives

- **Without signing in:** data stays in your device's browser and the app works offline.
- **With Google sign-in (optional):** your backup is saved to the hidden app folder in your own Google Drive. Sign in with the same account on a new phone or browser and everything comes back. Each user's data is separate, and nobody can see anyone else's.
- The app syncs once when you open it, then again after every change you make.

> **Limitations:** the app has no server, so the Google sign-in token has to be renewed roughly every hour. When that fails you will see "⚠ sync pending" at the top, and tapping it reconnects. If you use the app without signing in, clearing your browser data will erase your records. Sign in, or download a JSON backup regularly.

## 📲 Add it to your home screen

**Android (Chrome):** open the link, tap ⋮, then **Add to Home screen** or **Install app**

**iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**

**PC (Chrome/Edge):** click the **Install** icon at the right end of the address bar

## 🔐 Privacy

- No ads, no analytics, no tracking.
- The developer runs no server or database, so your records cannot be seen by the developer.
- Google sign-in requests only the app's own Drive folder (`drive.appdata`) and your email address (`userinfo.email`). The app has no access to any other file in your Drive.
- Details: [Privacy Policy](privacy.html) · [Terms of Service](terms.html) (available in Bangla and English)

## 🛠️ Host it yourself

The app is a single file (`index.html`) with no build step.

1. Fork or download this repository.
2. In GitHub go to **Settings → Pages**, choose **Deploy from a branch → main → /(root)** and save.
3. To enable Google sign-in, in the [Google Cloud Console](https://console.cloud.google.com):
   - Enable the Google Drive API.
   - Set up the OAuth consent screen.
   - Create an OAuth Client ID of type **Web application** and add your site's domain (for example `https://username.github.io`) under Authorized JavaScript origins.
   - Put your Client ID in the `const CID='...'` line near the top of `index.html`. A Client ID is not a secret.
4. Without a Client ID the app still works fully, just without Google sign-in.

## 📁 Files

| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `privacy.html`, `terms.html` | Privacy policy and terms of service |
| `manifest.json`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Home screen icons and settings |
| `fonts.css` | The app's fonts (Hind Siliguri, Baloo Da 2) embedded, so it looks the same offline |
| `sw.js` | Service worker, lets the app open without an internet connection |

## 📄 License

Released under the [MIT License](LICENSE). You may use, modify and share the code, as long as you keep the original copyright notice.

**Fonts:** Hind Siliguri and Baloo Da 2, used under the SIL Open Font License 1.1.

## 👤 Developer

**TI**
