# Money Bag — Update Log

সব গুরুত্বপূর্ণ update-এর তালিকা। নতুন version সবার উপরে।

## v1.3.1 — Premium final: Color G, account deck ও একই logo সব জায়গায়
- Soft text: সাদা লেখা চোখে বেশি লাগত, তাই dark mode-এ pure white কমিয়ে soft silver/off-white করা হয়েছে (hero, account card, button, splash সহ); secondary লেখা muted, contrast পড়ার মতো রাখা; light mode-ও check করা; service worker cache `mb-v14`
- APK install fix: `classes.dex` root-এ ও `resources.arsc` uncompressed/aligned করে repack+sign — Android 10-এ install না হওয়ার সমস্যা ঠিক করা হয়েছে
- Google login crash fix: full dependency dex (আগের manual dex-এ অনেক class বাদ ছিল), login cancel/fail হলে app বন্ধ না হয়ে message দেখায়; confirm dialog fix
- Final theme **Color G — Midnight Blue + Sky + Silver**: simple minimal flat premium design পুরো app-এ (home, transactions, add/edit, বাকি/ঋণ, report, settings, onboarding/login, empty state), light ও dark দুই theme-এই
- Compact dashboard: মোট balance, account deck, budget, quick add, সাম্প্রতিক লেনদেন ও floating bottom navigation এক screen-এই ধরে
- Account deck: wallet pocket-এর মতো stacked card — উপরেরটা পুরো, নিচেরগুলো অগোছালো কিনার উঁকি দিয়ে নাম+balance দেখা যায়; swipe করলে উপরেরটা নিচে যায়, পরেরটা উপরে আসে; dots; top card tap করলে সেই account-এর লেনদেন
- **একই master logo সব জায়গায়**: Android app icon/adaptive icon, splash, web/PWA icon, favicon, Apple touch icon, header/login/onboarding, privacy/terms, GitHub social preview ও release banner — আলাদা logo variant কোথাও নয়; logo-র পাশে সাদা box নেই
- প্রথমবার ঢুকলে পুরোনো logo দেখানোর cache fix: versioned logo file (`-v131`), service worker cache `mb-v14`, activate হলে পুরোনো cache মুছে যায়
- **শর্টকাট বেছে নাও fix:** প্রতিটি row-তে category icon + নাম + চালু/বন্ধ অবস্থা স্পষ্ট দেখা যায় (আগে শুধু বন্ধ/চালু দেখাত, কোনটা কোন category বোঝা যেত না); যত খুশি শর্টকাট যোগ করা যায়, home-এ স্লাইড করে সব দেখা যায়, আগে-পরে সাজানো যায় (drag / ↑ ↓), scrollable sheet, Save/Close
- Feature, data, backup, Google login, PIN, Bangla/English ও offline অপরিবর্তিত

## v1.3.0 — Premium redesign
- নতুন approved logo (layered wallet, সাদা রেখার ঠিক মাঝখানে M) সব জায়গায়: Android app icon, splash screen, web/PWA icon, favicon, Apple touch icon, app-এর ভিতরের header/login/onboarding, privacy/terms page, GitHub social preview ও release banner
- বড় app-এর মতো rich premium interface: gradient balance card ও sparkline chart, রঙিন category icon tile, polished card, মাঝখানে বড় `+` সহ bottom navigation
- Home, transactions, add/edit sheet, বাকি/ঋণ, report, settings, onboarding ও empty state — সব screen নতুন style-এ
- Light ও dark — দুই theme-ই premium
- Emoji icon-এর বদলে consistent line icon
- v1.2.0-এর সব feature ও পুরোনো data/backup compatibility অপরিবর্তিত

## v1.2.0 — সহজ ব্যবহার আপডেট (Phase 1 + Phase 2)
- 3-tap transaction: amount autofocus, last account/category, expense default, আজকের তারিখ, optional note, amount shortcut
- Home quick-add shortcut; বেছে নেওয়া ও লুকানো যায়
- Frequent account/category আগে, note থেকে category suggestion
- Save/delete Undo, সহজ edit ও transaction duplicate
- Note/category/account/amount search, month/type/account/category filter ও result total
- বাকি/ঋণে একই record-এ আরও amount যোগ, addition history, edit/delete, due date, original + added + paid/received + remaining
- Backup/sync status, last backup time, error ও Retry; guest JSON backup reminder
- Simple home: মোট balance, আজকের খরচ, মাসের বাকি বাজেট
- Due/loan, recurring ও budget 80%/100% reminder; আলাদা toggle, Android notification ও web/in-app fallback
- Plain-language report insight, top expense category ও category transaction drill-down
- Onboarding ও empty-state action button
- Android fingerprint/face unlock (support থাকলে), PIN fallback ও lock timing preference
- পুরোনো local data ও JSON backup restore backward-compatible; Google Drive appdata backup, offline, Bangla/English ও PIN আগের মতো

## v1.0.1 — Google Sign-In Fix
- Android APK-তে Google login-এর Error 400: invalid_request / Access blocked সমস্যার fix
- Embedded WebView-এর ভিতরে web Google OAuth বন্ধ; Android-এ Google Play services native AuthorizationClient
- শুধু Drive appdata ও email scope; client secret APK-তে নেই, access token log/native storage-এ রাখা হয় না
- Web/PWA login ও offline local data আগের মতো
- একই Google Cloud project-এ Android OAuth client প্রয়োজন (package `io.github.tikabbo.moneybag`)

## v1.0.0 — First Android Release
- প্রথম Android APK release
- Existing Money Bag web app offline ব্যবহারের জন্য APK-তে bundled
- Native Android WebView wrapper, local data storage, portrait layout, app icon ও splash screen
- JSON/CSV import Android file picker দিয়ে, export Downloads folder-এ
- Internet permission শুধু optional Google Drive sync ও online export-এর জন্য
