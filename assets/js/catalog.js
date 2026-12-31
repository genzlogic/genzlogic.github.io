/*
 * GenzLogic central app catalog
 * ------------------------------------------------------------
 * This is the single source of truth for every app on the site.
 * The home page grid, search, filters, every page in /apps/ and
 * sitemap.xml are all generated from this file by:
 *
 *     node tools/build.mjs
 *
 * Rules for editing:
 *  - status must be one of: "Available", "Coming Soon", "In Development".
 *  - Only add a store URL, email or privacy link that you have verified.
 *    Leave a field as "" (or omit it) when it is not known; the site hides
 *    anything that is empty instead of showing a placeholder.
 *  - featured: true puts an Available app in the home page "Out now" section,
 *    which shows up to 6 apps. Free places are filled in catalog order.
 *  - Icons live in assets/img/apps/<id>-512.webp, <id>-192.webp, <id>-192.png
 *    and the social preview in assets/img/apps/<id>-og.jpg (1200x630).
 *  - "verified" notes where each fact came from so it can be re-checked.
 */
(function (root) {
  var studio = {
    name: "GenzLogic",
    url: "https://genzlogic.github.io/",
    // Published as the contact address on the Bill Alarm and GenzCalc sites.
    supportEmail: "mobileappbucket@gmail.com"
  };

  var categories = ["Business", "Finance", "Lifestyle", "Utilities", "Games"];
  var statuses = ["Available", "Coming Soon", "In Development"];

  var apps = [
    {
      id: "mypgrent",
      featured: true,
      name: "MyPGRent",
      aliases: ["My PG Rent", "PG management", "rent"],
      category: "Business",
      status: "Available",
      platforms: ["iOS", "Android"],
      tagline: "Rent, sorted for everyone under one roof.",
      summary: "Invoices, UPI payment approvals, maintenance tickets and building notices for PG and rental landlords and their residents.",
      description: "MyPGRent keeps a PG or rental building in one place instead of spread across calls and chats. Landlords get a portfolio overview of occupancy, collections and pending dues. Residents get a digital pass, itemised dues and a simple way to report repairs.",
      features: [
        { title: "Landlord dashboard", text: "Occupancy, total collected and pending dues, with property, room, bed and tenant counts." },
        { title: "Rent cycles", text: "Automated billing, dues tracking, collection rates and expense logging." },
        { title: "Digital resident pass", text: "Room, bed, rent and emergency contacts in a shareable pass, with house rules and Wi-Fi details." },
        { title: "UPI payments", text: "Residents pay through their own UPI or bank app and submit a reference for the landlord to approve. Receipts stay in a ledger." },
        { title: "Properties, rooms and beds", text: "Multiple properties with floors, rooms and bed-level allocation and occupancy." },
        { title: "Maintenance tickets", text: "Complaints with photos and priority, tracked through each stage with landlord responses." }
      ],
      officialSite: "https://genzlogic.github.io/myPgRent/",
      privacyUrl: "https://genzlogic.github.io/myPgRent/privacy.html",
      supportEmail: "",
      store: {
        appStore: "https://apps.apple.com/us/app/id6811552828",
        googlePlay: "https://play.google.com/store/apps/details?id=com.mobileappbucket.mypgrent"
      },
      verified: "Status and both store links from genzlogic.github.io/myPgRent (Oct 2026)."
    },
    {
      id: "scanora",
      name: "Scanora One",
      aliases: ["Scanora", "scanner", "QR code", "OCR", "document scanner"],
      category: "Utilities",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Scan what you have. Create what you need.",
      summary: "Turn paper into digital files and everyday information into scannable QR codes, in one app.",
      description: "Scanora One turns receipts, notes, forms, certificates and bills into clean digital documents, and creates QR codes for links, contacts, Wi-Fi and more. Everything you scan or create is kept in a searchable history.",
      features: [
        { title: "Document scanning", text: "Auto-crop, perspective correction and text extraction (OCR) for receipts, notes, forms and bills." },
        { title: "QR code creator", text: "Eleven code types including URL, contact, Wi-Fi, email, SMS, location, phone and calendar event." },
        { title: "Dashboard", text: "Totals, categories and quick actions for everything you have scanned and created." },
        { title: "History", text: "Search and filter past scans and codes." }
      ],
      officialSite: "https://genzlogic.github.io/Scanora/",
      privacyUrl: "https://genzlogic.github.io/Scanora/privacy.html",
      supportEmail: "support@scanoraone.app",
      store: {
        appStore: "https://apps.apple.com/us/app/scanora-one/id6805592173",
        googlePlay: ""
      },
      verified: "Status, App Store link and support email from genzlogic.github.io/Scanora (Oct 2026)."
    },
    {
      id: "bdaybell",
      featured: true,
      name: "BdayBell",
      aliases: ["Birthday Reminder", "birthdays", "anniversaries", "wishes"],
      category: "Lifestyle",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Never forget a birthday again.",
      summary: "A private, offline birthday reminder that keeps birthdays and anniversaries in one calendar.",
      description: "BdayBell (our birthday reminder app) keeps birthdays and anniversaries together so you can reach people on the right day. It works offline and doesn't need an account.",
      features: [
        { title: "Today, this week, next", text: "A dashboard of who is celebrating soon, with a running count." },
        { title: "Calendar", text: "A monthly view of birthdays and anniversaries for planning gifts and calls." },
        { title: "Person pages", text: "Age, star sign and a countdown to each person's next celebration." },
        { title: "Wishes", text: "Birthday and anniversary messages sorted by relationship, ready to copy, share or send on WhatsApp." },
        { title: "Private by design", text: "Offline first, with no account required." }
      ],
      officialSite: "https://genzlogic.github.io/BDayBell/",
      privacyUrl: "https://genzlogic.github.io/BDayBell/privacy.html",
      supportEmail: "",
      store: {
        appStore: "https://apps.apple.com/us/app/bdaybell/id6815103690",
        googlePlay: ""
      },
      verified: "App Store link from genzlogic.github.io/BDayBell; listing confirmed on the App Store (Oct 2026). Replaces the earlier 'Birthday Reminder' entry."
    },
    {
      id: "bill-alarm",
      featured: true,
      name: "Bill Alarm",
      aliases: ["BillAlarm", "bill reminder", "due date", "credit card"],
      category: "Finance",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Never miss a due date again.",
      summary: "Track credit card, electricity, internet and mobile bills, with reminders that repeat until each one is paid.",
      description: "Bill Alarm puts all your bills in one place and keeps reminding you until each is due. No account or sign-up is needed, and your data stays on your iPhone.",
      features: [
        { title: "All bills in one place", text: "The total due over the next 60 days and a timeline of every due date." },
        { title: "Next bill first", text: "Total and minimum amount for the next bill, with one-tap pay or mark as paid." },
        { title: "Repeating reminders", text: "Alerts at 9 AM and 6 PM daily, starting 8 days before the due date." },
        { title: "Quick bill entry", text: "Pick a bill type, enter the amount and date, and set regular bills to repeat monthly." },
        { title: "Stays on your phone", text: "Nothing is sent to servers, and cards only ask for the last 4 digits." }
      ],
      officialSite: "https://genzlogic.github.io/BillAlarm/",
      privacyUrl: "https://genzlogic.github.io/BillAlarm/privacy.html",
      supportEmail: "mobileappbucket@gmail.com",
      store: {
        appStore: "https://apps.apple.com/app/id6821720479",
        googlePlay: ""
      },
      verified: "Status, App Store link and support email from genzlogic.github.io/BillAlarm (Oct 2026)."
    },
    {
      id: "heypdf",
      featured: true,
      name: "HeyPDF",
      aliases: ["Hey PDF", "PDF editor", "PDF scanner", "merge PDF", "compress PDF", "sign PDF"],
      category: "Utilities",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Every PDF tool, right on your iPhone.",
      summary: "Merge, split, compress, edit, sign, scan and convert PDFs, with most tools working offline on your iPhone.",
      description: "HeyPDF brings 30 PDF tools together in one app. 25 of them run entirely on your iPhone, so those files are never uploaded. The online conversions always ask first, and your originals are never changed.",
      features: [
        { title: "Organize", text: "Merge, split, reorder, rotate, extract and remove pages." },
        { title: "Scan and OCR", text: "Turn paper into clean PDFs and make scans searchable." },
        { title: "Edit and sign", text: "Change text, add highlights, page numbers and watermarks, and sign anywhere on the page." },
        { title: "Convert", text: "Turn images and Office files into PDFs, or PDFs into Word, PowerPoint, Excel and JPG." },
        { title: "Protect", text: "Add a password, redact sensitive details or compare two versions." },
        { title: "Private by design", text: "No ads, no trackers and no watermark. Uploaded files are deleted within 1 hour." }
      ],
      officialSite: "https://genzlogic.github.io/heypdf/",
      privacyUrl: "https://genzlogic.github.io/heypdf/privacy.html",
      supportEmail: "heypdf.app@gmail.com",
      store: {
        appStore: "https://apps.apple.com/us/app/heypdf-pdf-editor-scanner/id6837716832",
        googlePlay: ""
      },
      verified: "Status and features from the App Store listing and product site, bundle com.mobileappbucket.heypdf (Dec 2026)."
    },
    {
      id: "voice-recorder",
      name: "Voice Recorder",
      aliases: ["Voice Recorder: Free Audio App", "Private Memo", "audio recorder", "voice memo", "audio memo", "lecture", "dictaphone"],
      category: "Utilities",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Record anything. Keep it private.",
      summary: "A simple, offline voice recorder for lectures, meetings, interviews and ideas. No account, no ads and no tracking.",
      description: "Voice Recorder captures lectures, meetings, interviews and ideas in one tap. Recordings stay on your phone unless you choose to share them, and there's nothing to sign up for.",
      features: [
        { title: "One-tap recording", text: "Tap record and the timer starts as soon as audio is captured." },
        { title: "Records while locked", text: "Lock your phone and recording continues until you tap Stop." },
        { title: "Organized library", text: "Rename, tag, find and play back your recordings, or share a copy." },
        { title: "Recovers recordings", text: "If the app closes mid-recording, it offers to recover the unfinished file." },
        { title: "Private and offline", text: "No account, no ads and no tracking." }
      ],
      officialSite: "https://genzlogic.github.io/AudioRecording/",
      privacyUrl: "https://genzlogic.github.io/AudioRecording/privacy.html",
      supportEmail: "mobileappbucket@gmail.com",
      store: {
        appStore: "https://apps.apple.com/us/app/voice-recorder-free-audio-app/id6842614111",
        googlePlay: ""
      },
      verified: "Status and features from the App Store listing and product site, bundle com.mobileappbucket.voicerecorder (Dec 2026)."
    },
    {
      id: "gps-speedometer",
      featured: true,
      name: "GPS SpeedoMeter",
      aliases: ["GPS Speedometer", "HUD Track", "speed tracker", "trip logger", "heads-up display", "km/h", "mph"],
      category: "Utilities",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Know your speed. Every trip.",
      summary: "Live GPS speed, a mirrored heads-up display and a saved route for every drive, ride and walk.",
      description: "GPS SpeedoMeter shows your live speed, mirrors it onto your windshield as a heads-up display and records the route of each trip. Trips are stored on your device, with no account needed.",
      features: [
        { title: "Live speed", text: "Current, average and top speed in a large, clear display." },
        { title: "Mirrored HUD", text: "Flip the display so your speed reflects the right way round on the windshield." },
        { title: "Speed warning", text: "Set your own limit and get an alert when you go over it." },
        { title: "Trip recording", text: "Record speed, distance and route, even with the screen locked." },
        { title: "History and replay", text: "Browse past trips and replay any route on a map." },
        { title: "On-device", text: "No account, no ads and no tracking. Trips stay on your phone." }
      ],
      officialSite: "https://genzlogic.github.io/GPSSpeedoMeter/",
      privacyUrl: "https://genzlogic.github.io/GPSSpeedoMeter/privacy.html",
      supportEmail: "mobileappbucket@gmail.com",
      store: {
        appStore: "https://apps.apple.com/us/app/gps-speedometer-hud-track/id6843665163",
        googlePlay: ""
      },
      verified: "Status and features from the App Store listing and product site, bundle com.mobileappbucket.speedometer (Dec 2026). The product site has a Google Play link, but that listing returned 404."
    },
    {
      id: "ticket-wallet",
      name: "Ticket Wallet",
      aliases: ["Ticket Wallet App", "travel", "flight", "train", "bus", "PNR", "boarding pass", "itinerary"],
      category: "Utilities",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Never miss a departure.",
      summary: "Keep flight, train and bus tickets in one place, with a live countdown to your next journey.",
      description: "Ticket Wallet keeps your flight, train and bus tickets together, so you're not digging through screenshots, emails and PDFs at the station or the gate.",
      features: [
        { title: "Next departure first", text: "A live countdown, with PNR, seat and class on the ticket card." },
        { title: "Scan and show", text: "Add tickets from a barcode or QR code, then open the code full-screen at maximum brightness." },
        { title: "Multi-city trips", text: "Combine flights, trains and buses, with layover times and connection warnings." },
        { title: "Reminders", text: "Departure reminders for each trip." },
        { title: "Search and share", text: "Find any ticket and share the details with your travel companions." }
      ],
      officialSite: "",
      privacyUrl: "https://genzlogic.github.io/apps/ticket-wallet/privacy/",
      termsUrl: "https://genzlogic.github.io/apps/ticket-wallet/terms/",
      supportEmail: "",
      store: {
        appStore: "https://apps.apple.com/us/app/ticket-wallet-app/id6832074833",
        googlePlay: ""
      },
      verified: "Status and features from the App Store listing, bundle com.mobileappbucket.Ticket-Wallet (Dec 2026). Policy and terms written from the app's source code (Dec 2026)."
    },
    {
      id: "genzcalc",
      name: "GenzCalc",
      aliases: ["calculator", "EMI", "SIP", "BMI", "unit converter"],
      category: "Utilities",
      status: "Coming Soon",
      platforms: ["iOS"],
      tagline: "Every calculator. One app.",
      summary: "An offline all-in-one calculator for finance, health, business, education, travel, home, vehicles and unit conversions.",
      description: "GenzCalc brings loans, SIPs, BMI, discounts and many more calculations into one offline app, with results that update as you type.",
      features: [
        { title: "Ten categories", text: "Finance, health, business, education, travel, home, vehicles, construction, units and everyday maths." },
        { title: "Instant results", text: "Answers update as you type, with a clear breakdown of inputs and outputs." },
        { title: "Formulas explained", text: "See how results such as EMI are worked out." },
        { title: "Favourites and history", text: "Pin calculators to Quick Access and revisit saved calculations." },
        { title: "Share results", text: "Copy or share a result or the full breakdown." }
      ],
      officialSite: "https://genzlogic.github.io/genzcalc/",
      privacyUrl: "https://genzlogic.github.io/genzcalc/privacy.html",
      supportEmail: "mobileappbucket@gmail.com",
      store: { appStore: "", googlePlay: "" },
      verified: "'Coming soon to iPhone' per genzlogic.github.io/genzcalc (Oct 2026). Add the App Store link and set status to Available at launch."
    },
    {
      id: "focuslock",
      name: "FocusLock",
      aliases: ["Focus Lock", "app blocker", "screen time", "focus", "block apps", "distraction"],
      category: "Utilities",
      status: "Coming Soon",
      platforms: ["iOS"],
      tagline: "Block distractions. Stay on track.",
      summary: "Block distracting apps in one tap, on a schedule or after a daily limit, with a shield screen that helps you pause before opening them.",
      description: "FocusLock helps you take back your attention on iPhone. Pick the apps that pull you away, block them right now or on a schedule, and set daily limits. When you try to open a blocked app, a custom shield screen steps in, and you choose how strict it should be.",
      features: [
        { title: "Quick Block", text: "Start a focus session in one tap and block your chosen apps right away." },
        { title: "Block Groups", text: "Group apps, such as social or games, and block them together." },
        { title: "Schedules", text: "Block apps automatically at set times, like work hours or bedtime." },
        { title: "Daily limits", text: "Set how long you want to spend on an app each day." },
        { title: "Custom shield screen", text: "A calm screen appears when you open a blocked app, with Flexible or Strict friction and optional temporary access." },
        { title: "Progress", text: "See how your focus is going over time." }
      ],
      officialSite: "",
      privacyUrl: "https://genzlogic.github.io/privacy/focuslock/",
      supportEmail: "",
      store: { appStore: "", googlePlay: "" },
      verified: "Features from the FocusLock build stages. App Store ID 6823885039 (bundle com.mobileappbucket.FocusLock) not live yet: when it is, set store.appStore to https://apps.apple.com/app/id6823885039 and status to Available."
    },
    {
      id: "lumi",
      name: "Lumi",
      aliases: ["Lumi: Sun Moon Logic Puzzle", "sun moon puzzle", "logic puzzle", "binary puzzle", "binairo", "takuzu", "brain teaser"],
      category: "Games",
      status: "Coming Soon",
      platforms: ["iOS", "Android"],
      tagline: "Sun, moon and pure logic.",
      summary: "A calm, offline logic puzzle with two symbols and three simple rules. No guessing, no ads and no account.",
      description: "Lumi is a calm logic puzzle you never have to guess. Fill the grid so every row and column holds the same number of each symbol, never place three in a row, and follow the = and × signs. Every puzzle has exactly one answer, and logic always gets you there.",
      features: [
        { title: "Hints that teach", text: "Each hint shows the next move and the rule that proves it, so you get better at solving." },
        { title: "2,150 puzzles", text: "4×4, 6×6 and 8×8 boards from easy to hard, then an endless mode." },
        { title: "Daily puzzle", text: "A new puzzle every day, with streaks and a calendar of past days." },
        { title: "Learn path", text: "Five short lessons on real solving techniques, each with practice puzzles." },
        { title: "Your style", text: "Five symbol sets, from Ember and Frost to Sun and Moon, plus light and dark themes and a Zen mode that hides the timer." },
        { title: "Private and offline", text: "Every puzzle works offline. No ads, no account and no tracking." }
      ],
      officialSite: "https://genzlogic.github.io/lumigame/",
      privacyUrl: "https://genzlogic.github.io/lumigame/privacy.html",
      supportEmail: "mobileappbucket@gmail.com",
      store: { appStore: "", googlePlay: "" },
      verified: "'Coming soon to iPhone, iPad and Android' per genzlogic.github.io/lumigame; features from the Lumi store listing doc (Dec 2026). App Store ID 6851304584 and Play package com.mobileappbucket.lumi not live yet: when they are, set store.appStore to https://apps.apple.com/app/id6851304584, store.googlePlay to https://play.google.com/store/apps/details?id=com.mobileappbucket.lumi, and status to Available."
    },
    {
      id: "gps-alarm",
      name: "GPS Alarm",
      aliases: ["GPS Alarm: Station Wake-Up", "location alarm", "station alarm", "train", "bus", "metro", "commute", "place reminder", "geofence", "tasks"],
      category: "Utilities",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Wake up before your stop.",
      summary: "A location alarm that rings before you reach your stop, and reminds you of tasks when you arrive at a place.",
      description: "Sleep on the train or bus, and GPS Alarm rings before you reach your stop. You can also save places such as your grocery store or office, and get a reminder of what to do when you arrive or leave.",
      features: [
        { title: "Trip alarm", text: "Choose your stop and how early to ring, from 100 m to 20 km before." },
        { title: "Live distance", text: "See the distance and time left while you travel." },
        { title: "Tasks at a place", text: "Get a reminder when you arrive, when you leave or both, until the task is done." },
        { title: "Tasks at a time", text: "Add a date and time, and repeat every day, week, month or year." },
        { title: "Alarm check", text: "Shows what could stop an alarm on your phone, and helps you fix it." },
        { title: "Private, in two languages", text: "No account and no ads. Available in English and Hindi." }
      ],
      officialSite: "https://genzlogic.github.io/gpsAlarmWebsite/",
      privacyUrl: "https://genzlogic.github.io/gpsAlarmWebsite/privacy.html",
      termsUrl: "https://genzlogic.github.io/gpsAlarmWebsite/terms.html",
      contactUrl: "https://genzlogic.github.io/gpsAlarmWebsite/contact.html",
      supportEmail: "mobileappbucket@gmail.com",
      store: { appStore: "https://apps.apple.com/us/app/gps-alarm-location-reminder/id6852520672", googlePlay: "" },
      verified: "Features from store/listing.json and links from the official website (Dec 2026). App Store release confirmed 30 Dec 2026, bundle com.mobileappbucket.gpsalarm. Not on Google Play yet: when it is, add Android to platforms and the store link."
    },
    {
      id: "gps-map-camera",
      name: "GPS Map Camera",
      aliases: ["timestamp camera", "geotag", "photo stamp", "location stamp", "site photos", "field report", "inspection", "survey"],
      category: "Utilities",
      status: "In Development",
      platforms: ["iOS", "Android"],
      tagline: "Every photo, with its time and place.",
      summary: "A camera that stamps the date, time, GPS coordinates and address on your photos as you take them.",
      description: "Point, shoot, and GPS Map Camera adds the date, time and place to your photo. Use it for site work, inspections, deliveries or travel, and find each photo again by project or on the map.",
      features: [
        { title: "Live stamp", text: "See the date, time, coordinates and address on screen before you take the photo." },
        { title: "10 stamp designs", text: "Change the fields, formats, colours and position, or add your own text." },
        { title: "Projects", text: "Group photos by job or site, number them automatically, and mark them Before, During or After." },
        { title: "Photos on a map", text: "See where your photos were taken, and tap a place to open them." },
        { title: "Works offline", text: "Take and stamp photos without internet. Addresses and the map need a connection." },
        { title: "No account", text: "No sign-up and no cloud. Your photos stay on your device unless you share them." }
      ],
      officialSite: "https://genzlogic.github.io/gpsmapcamera/",
      privacyUrl: "https://genzlogic.github.io/gpsmapcamera/privacy.html",
      termsUrl: "https://genzlogic.github.io/gpsmapcamera/terms.html",
      contactUrl: "https://genzlogic.github.io/gpsmapcamera/support.html",
      supportEmail: "mobileappbucket@gmail.com",
      store: { appStore: "", googlePlay: "" },
      verified: "Features from AppStoreContent/listing in the TimestampGPSCamera project, links from the official website (Dec 2026). Bundle com.mobileappbucket.gpsmapcamera still in development (Dec 2026): add the store links and set status to Available at launch."
    },
    {
      id: "block-puzzle",
      name: "Block Puzzle",
      aliases: ["Block Puzzle: Flower Garden", "flower garden", "blocks", "brain game", "logic game", "offline"],
      category: "Games",
      status: "Coming Soon",
      platforms: ["iOS", "Android"],
      tagline: "Clear lines, grow a garden.",
      summary: "A relaxing block puzzle where seeds bloom into flowers, with 550 levels, a daily puzzle and a classic mode.",
      description: "Drag the pieces onto the board and fill a row or column to clear it. Seeds bloom into flowers as you play, and there's no timer, so you can take your time.",
      features: [
        { title: "550 levels", text: "A new garden every ten levels, with ice to break, chests to open and snails to catch." },
        { title: "Special blocks", text: "Earn bombs, rockets and rainbow flowers, then set them off together." },
        { title: "Daily puzzle", text: "Solve a new puzzle every day and build your streak." },
        { title: "Classic mode", text: "Play without levels and beat your own best score. Your game is saved." },
        { title: "Trophies", text: "Win 18 trophies in bronze, silver and gold." },
        { title: "Play offline", text: "Free to play, with optional video ads for rewards such as continuing a lost game." }
      ],
      officialSite: "https://genzlogic.github.io/blockpuzzlewebsite/",
      privacyUrl: "https://genzlogic.github.io/blockpuzzlewebsite/privacy.html",
      termsUrl: "https://genzlogic.github.io/blockpuzzlewebsite/terms.html",
      contactUrl: "https://genzlogic.github.io/blockpuzzlewebsite/contact.html",
      supportEmail: "mobileappbucket@gmail.com",
      store: { appStore: "", googlePlay: "" },
      verified: "Features from appstore/listing.md, links from the official website (Dec 2026). App Store ID 6852829414 (bundle com.mobileappbucket.blockPuzzle) not live yet: when it is, set store.appStore to https://apps.apple.com/app/id6852829414 and status to Available."
    },
    {
      id: "cube-sort",
      name: "Cube Sort",
      aliases: ["CubeSort", "color sort", "colour sort", "blocks", "brain game", "sorting puzzle", "offline"],
      category: "Games",
      status: "Coming Soon",
      platforms: ["iOS", "Android"],
      tagline: "Sort the colours. Clear the board.",
      summary: "A colour sorting puzzle with 300 levels, a daily challenge and 40 themes to collect.",
      description: "Move the blocks between columns until every colour is together, and clear the board. It's easy to learn, and new twists such as ice, bombs and gates arrive one at a time.",
      features: [
        { title: "300 levels, 12 worlds", text: "Travel from Sunny Meadow to Cube Castle, with a boss every 25 levels." },
        { title: "Daily challenge", text: "Play a new challenge every day, with small tasks, a lucky spin and gifts." },
        { title: "40 themes", text: "Earn coins by playing and give your board a new look." },
        { title: "Help when you're stuck", text: "Undo a move, ask for a hint, shuffle the board or add a column." },
        { title: "Made for everyone", text: "Every colour has its own symbol, and you can turn timers off." },
        { title: "Private and offline", text: "No account, no ads and no tracking. Your progress stays on your device." }
      ],
      officialSite: "https://genzlogic.github.io/cubesortwebsite/",
      privacyUrl: "https://genzlogic.github.io/cubesortwebsite/privacy.html",
      termsUrl: "https://genzlogic.github.io/cubesortwebsite/terms.html",
      contactUrl: "https://genzlogic.github.io/cubesortwebsite/contact.html",
      supportEmail: "mobileappbucket@gmail.com",
      store: { appStore: "", googlePlay: "" },
      verified: "Status, features and links from the official website (Dec 2026). Bundle com.mobileappbucket.cubesort not live yet: add the store links and set status to Available at launch."
    },
    {
      id: "numblix",
      name: "Numblix",
      aliases: ["number puzzle", "sliding puzzle", "15 puzzle"],
      category: "Games",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Slide. Plan. Solve.",
      summary: "A relaxing, offline sliding number puzzle with 3×3, 4×4 and 5×5 boards, a journey mode and daily challenges.",
      description: "Numblix is a sliding number puzzle where every move matters. Slide the tiles into the empty space, plan ahead and put the board in order. Start with simple 3×3 puzzles and work up to larger boards.",
      features: [
        { title: "Three board sizes", text: "Play 3×3, 4×4 and 5×5 sliding number puzzles." },
        { title: "Journey mode", text: "Progress through levels that get more challenging as you go." },
        { title: "Daily challenges", text: "A fresh puzzle challenge every day." },
        { title: "Themes", text: "Forest, Ocean, Candy, Space, Classic Wood and Ice." },
        { title: "Achievements and progress", text: "Earn XP, unlock achievements and follow your streaks and best results." },
        { title: "Fully offline", text: "No internet connection needed." }
      ],
      officialSite: "",
      privacyUrl: "https://erashu.github.io/numblix-privacy/",
      supportEmail: "",
      store: {
        appStore: "https://apps.apple.com/us/app/numblix/id6804779153",
        googlePlay: ""
      },
      verified: "Status, features and privacy link from the App Store listing, bundle com.mobileappbucket.Numblix (Dec 2026)."
    },
    {
      id: "merge-realms",
      featured: true,
      name: "MergeRealms",
      aliases: ["Merge Realms", "MergeRealms: Lost Garden", "Lost Garden", "merge game", "number puzzle"],
      category: "Games",
      status: "Available",
      platforms: ["iOS"],
      tagline: "Solve puzzles. Restore the garden.",
      summary: "A number puzzle adventure where every level you complete helps bring a forgotten garden back to life.",
      description: "MergeRealms: Lost Garden is a puzzle adventure with a world that changes as you play. Plan your moves, complete each level's objective and watch the garden transform, from the Forgotten Path to the Golden Garden.",
      features: [
        { title: "Restore the garden", text: "Each completed level brings back more of the garden." },
        { title: "Puzzles with purpose", text: "Every Journey level has an objective, so think ahead and manage your moves." },
        { title: "Five areas", text: "Forgotten Path, Mossy Grove, Crystal Pond, Bloom Valley and Golden Garden." },
        { title: "Daily puzzles", text: "Extra puzzles and daily challenges with rewards and streaks." },
        { title: "Classic mode", text: "Traditional number puzzles on different board sizes." },
        { title: "Leaderboards", text: "Game Center leaderboards for 3×3, 4×4 and 5×5 Classic boards." }
      ],
      officialSite: "",
      privacyUrl: "",
      supportEmail: "",
      store: {
        appStore: "https://apps.apple.com/us/app/mergerealms-lost-garden/id6804588971",
        googlePlay: ""
      },
      verified: "Status and features from the App Store listing 'MergeRealms: Lost Garden', bundle com.mobileappbucket.mergerealms (Dec 2026). Not the same app as 'Merge Realms: Match & Merge' by another developer. Privacy policy URL not found."
    }
  ];

  var catalog = { studio: studio, categories: categories, statuses: statuses, apps: apps };
  root.GENZLOGIC_CATALOG = catalog;
  if (typeof module !== "undefined" && module.exports) module.exports = catalog;
})(typeof window !== "undefined" ? window : globalThis);
