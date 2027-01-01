/**
 * ============================================================================
 *  PROJECTS — single typed source for cards, filters, and detail pages.
 *
 *  Images live in /public/projects/<slug>/. When `screenshots` is empty the UI
 *  renders a gradient phone mockup instead, so a project never looks broken.
 *  To add screenshots later, drop files into /public/projects/<slug>/ and list
 *  them in `screenshots`.
 * ============================================================================
 */

export type ProjectCategory = "mobile" | "ai" | "games" | "faith" | "education" | "tools";
export type ProjectStatus = "live" | "beta" | "in-development";

export interface ProjectLinks {
  live?: string;
  github?: string;
  playStore?: string;
  appStore?: string;
  apkPure?: string;
  apk?: string;
  /** Mac installer download. */
  dmg?: string;
  caseStudy?: string;
}

export interface Project {
  slug: string;
  name: string;
  eyebrow: string;
  tagline: string;
  /** Longer overview paragraph for the detail page. */
  overview: string;
  problem: string;
  /** "What I built" paragraph. */
  solution: string;
  features: string[];
  tech: string[];
  categories: ProjectCategory[];
  status: ProjectStatus;
  /** Accent colour for the card glow and mockup gradient. */
  color: string;
  /** Second gradient stop for the placeholder mockup. */
  colorTo?: string;
  icon?: string;
  screenshots: string[];
  /** "desktop" shows wide window screenshots instead of phone frames. */
  platform?: "mobile" | "desktop";
  links: ProjectLinks;
  competitions?: { name: string; url?: string }[];
  /** Traction numbers shown as badges, e.g. "120+ downloads". */
  metrics?: string[];
  origins?: string;
}

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  beta: "Beta",
  "in-development": "In development",
};

export const projects: Project[] = [
  {
    slug: "lumicare",
    name: "LumiCare",
    eyebrow: "Health · Pregnancy to newborn care · On-device AI",
    tagline: "Care from pregnancy to the newborn weeks, built to work offline.",
    overview:
      "LumiCare and MamaCare are two halves of one product. MamaCare follows a mother through pregnancy and the months after birth. LumiCare takes over when the baby arrives, with a guided eye-photo check for newborn jaundice, records on the phone, care contacts and follow-up reminders. It was built with Favour Oni for the MTN PachiPanda Challenge, and it won. I was the lead engineer.",
    problem:
      "Mothers and community health workers often have a weak connection or none. Pregnancy advice, baby records and newborn concerns like jaundice still need clear guidance, good notes and timely follow-up with a professional.",
    solution:
      "I built the mobile app in React Native and Expo. Every eye photo is checked on the phone by a bundled ONNX model: a YOLOv8 segmentation model finds the sclera, a yellow-pixel index is computed from the mask, and a ported linear classifier maps it to an evaluation-only display state. Records live in an encrypted on-device SQLite database, with PDF exports, referral sharing, and follow-up reminders.",
    features: [
      "MamaCare: pregnancy and fetal development, week by week",
      "MamaCare: baby milestones, growth, daily routines and health reminders",
      "MamaCare: BMI and wellness tools, emergency contacts and baby expenses",
      "Guided eye-photo workflow from the camera or gallery",
      "On-device ONNX Runtime inference (YOLOv8 sclera segmentation)",
      "Offline-first records with SQLCipher-configured SQLite",
      "PDF export and referral sharing",
      "Follow-up reminders with native notifications",
      "Newborn jaundice education and danger-sign guidance",
      "Language selector with 20 options, including Yoruba, Igbo and Hausa",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Expo Router", "ONNX Runtime", "YOLOv8", "SQLite", "SQLCipher", "Firebase", "Python"],
    categories: ["mobile", "ai"],
    status: "beta",
    color: "#0EA5E9",
    colorTo: "#F59E0B",
    icon: "/projects/lumicare/icon.webp",
    screenshots: [
      "/projects/lumicare/screen-1-welcome.webp",
      "/projects/lumicare/screen-2-home.webp",
      "/projects/lumicare/screen-3-scan.webp",
      "/projects/lumicare/screen-4-guide.webp",
      "/projects/lumicare/screen-5-reminders.webp",
      "/projects/lumicare/screen-6-referrals.webp",
    ],
    links: { github: "https://github.com/tejHacks/lumicare-mobile" },
    competitions: [{ name: "1st place, MTN PachiPanda Challenge 3.0" }, { name: "Rice360 Innovation Challenge Award" }, { name: "Optica Amplify Award" }],
    origins:
      "LumiCare is an engineering-evaluation prototype. It is not a medical device, and its model is not clinically validated.",
  },
  {
    slug: "hagah",
    name: "Hagah",
    eyebrow: "Faith · Declarations · Word Study",
    tagline:
      "Meditate on the Word, declare it, and hear it read aloud.",
    overview:
      "Hagah (Hebrew for \"to meditate\", Joshua 1:8) helps you keep the Word in your mouth day and night. Each day brings a scripture and a declaration that Hagah reads aloud. The full King James Bible has Strong's word study and a Listen button that reads any chapter to you. The War Room meets a battle like fear or anxiety with Scripture to speak out loud, reading plans take you through books a day at a time, and a Verse of the Day widget and daily streak keep the habit going. Live on Google Play.",
    problem:
      "Reading Scripture once is easy. Returning to it, speaking it, studying it, and carrying it through the day is harder. Hagah creates a practical rhythm around repeated meditation.",
    solution:
      "React Native and Expo with an on-device SQLite Bible (31,102 verses with Strong's numbers and full-text search). Version 1.1 repaired 3,465 verses that had lost their last words, replaced paraphrased scripture with exact KJV text pulled from the database by a script, added text-to-speech for whole chapters, a streak system and a calm light and dark design.",
    features: [
      "Daily scripture and declaration, read aloud five times",
      "Full KJV Bible with Strong's Hebrew and Greek word study",
      "Listen: any chapter read aloud, verse by verse",
      "War Room: pick a battle (fear, anxiety, doubt…) and fight it with Scripture",
      "Reading plans such as Psalms in 30 Days, with no falling behind",
      "Verse of the Day home-screen widget on iOS and Android",
      "Declare the Word: 63 first-person KJV verses by theme",
      "Daily streak for meditating, declaring and reading",
      "Pins, shareable cards and morning, afternoon and night reminders",
      "Light and dark mode, 44 tests",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Strong's Concordance", "KJV", "Text-to-Speech", "Push Notifications", "Sharing"],
    categories: ["mobile", "faith"],
    status: "live",
    color: "#C9923A",
    icon: "/projects/hagah/logo.webp",
    screenshots: [
      "/projects/hagah/screen-1.webp",
      "/projects/hagah/screen-2.webp",
      "/projects/hagah/screen-3.webp",
      "/projects/hagah/screen-4.webp",
      "/projects/hagah/screen-5.webp",
      "/projects/hagah/screen-6.webp",
      "/projects/hagah/screen-7.webp",
      "/projects/hagah/screen-8.webp",
    ],
    links: {
      playStore: "https://play.google.com/store/apps/details?id=com.olateju.hagahapp",
      github: "https://github.com/tejHacks/hagahmobileapp",
    },
    metrics: ["120+ downloads", "Africa · Europe · Asia"],
  },
  {
    slug: "kairos",
    name: "Kairos",
    eyebrow: "Faith · Prayer · Spiritual Discipline",
    tagline:
      "Reminds you to pray, every day, at the hours you choose.",
    overview:
      "Kairos (Greek for \"the appointed time\") reminds you to pray and helps you keep a rhythm of prayer, fasting and Scripture. Set your prayer hours and Kairos reminds you each day with a verse on prayer. It also has a timed prayer altar, seven kinds of fast, a prayer journal and daily KJV verses and psalms. Used by 100+ people.",
    problem:
      "Prayer can easily become something we intend to do rather than something we consistently practice. Kairos turns spiritual disciplines into simple, repeatable routines without making the experience feel mechanical.",
    solution:
      "Prayer plans ranging from short 5-minute sessions to longer guided sessions, customizable prayer schedules, fasting plans, journaling, testimonies, pinned prayer points, offline Scripture, meditation content, and notification-driven routines.",
    features: [
      "Daily prayer reminders at the hours you choose, each with a KJV verse",
      "Plan screen with a live next-prayer countdown and quick-pick times",
      "Timed prayer sessions at the altar",
      "Seven kinds of fast with reminders",
      "Scribe journal: a timeline by month with search and tag filters, and PDF export",
      "Daily wisdom from Christian preachers, each quote with its book or sermon",
      "Verse of the day, today's psalm and themes, all in the KJV",
      "Gold-accented light and dark mode, following your phone",
      "20 tests, including reminder scheduling and colour contrast",
    ],
    tech: ["React Native", "Expo", "TypeScript", "SQLite", "Push Notifications", "AsyncStorage", "Prayer Plans", "Fasting", "Journaling"],
    categories: ["mobile", "faith"],
    status: "live",
    color: "#3B82F6",
    icon: "/projects/kairos/icon.webp",
    screenshots: [
      "/projects/kairos/kairos-altar.webp",
      "/projects/kairos/kairos-plan.webp",
      "/projects/kairos/kairos-meditate.webp",
      "/projects/kairos/kairos-scribe.webp",
      "/projects/kairos/kairos-fast.webp",
    ],
    links: {
      github: "https://github.com/tejHacks/kairos-mobile-app",
      apkPure: "https://apkpure.com/p/com.olateju.kairos",
    },
    metrics: ["100+ users"],
  },
  {
    slug: "momo",
    name: "MoMo redesign",
    eyebrow: "FinTech · React Native · Independent concept",
    tagline: "A cleaner take on MTN's MoMo PSB app, where you can follow every payment until it arrives.",
    overview:
      "An independent redesign of the MoMo PSB app, built as a working Expo app rather than a set of mockups. You can create an account, send money, scan to pay, and get a receipt or statement. It is not an MTN product. The customers and balances are made up, and no real money moves.",
    problem:
      "When a transfer is delayed, people need to know where their money is. Receipts are easy to fake, and a statement for a visa or a loan should be easy to get and easy to check.",
    solution:
      "Every payment shows its steps, from leaving your account to arriving or coming back. Receipts and statements carry a code that can be checked in the app, and a statement is made by tapping the months you need. Home keeps to the balance, payments on their way and the services people use most.",
    features: [
      "Onboarding, sign-up and log-in, with Face ID or a PIN on phones",
      "Payments you can follow step by step, including ones that come back",
      "Scan a QR code to pay, or show your own to be paid",
      "Statements for any run of months, as a PDF or spreadsheet",
      "Receipts with a code anyone can check",
      "Airtime, data, electricity, TV, savings, a virtual card and transfers to Africa",
    ],
    tech: ["React Native", "Expo SDK 58", "Expo Router", "TypeScript", "Reanimated", "Expo Camera", "Firebase Hosting"],
    categories: ["mobile"],
    status: "in-development",
    icon: "/projects/momo/icon.webp",
    color: "#004F71",
    colorTo: "#FFCB05",
    screenshots: [
      "/projects/momo/screen-01-welcome.webp",
      "/projects/momo/screen-02-home.webp",
      "/projects/momo/screen-03-receipt.webp",
      "/projects/momo/screen-04-scan.webp",
      "/projects/momo/screen-05-statement.webp",
      "/projects/momo/screen-06-services.webp",
    ],
    links: {},
  },
  {
    slug: "seizeup",
    name: "SeizeUp",
    eyebrow: "HealthTech · React Native · Firebase",
    tagline: "An offline-first companion for people living with epilepsy and the people who support them.",
    overview:
      "SeizeUp helps people with epilepsy record seizures, keep up with medicines and have their emergency plan ready, with or without internet. Caregivers can join a trusted circle and report what they saw. It is a prototype, built for interviews with patients, caregivers and clinicians before any pilot. It does not diagnose, predict or detect seizures.",
    problem:
      "Seizures are hard to describe afterwards, especially to a doctor weeks later. Records end up in notebooks and chat threads, caregivers don't always know what to do, and a connection can't be relied on when it matters.",
    solution:
      "Everything lives in an encrypted SQLite database on the phone, so the timer, first-aid steps and epilepsy passport work offline. Online features are optional. Backups and caregiver updates are encrypted on the phone with a key derived from a code only the user holds, so Firebase stores data it cannot read. Each caregiver's update is built from their own permissions, and what they report waits for the user to review before it enters the journal.",
    features: [
      "Seizure timer that survives the app closing, with first aid and a call-for-help alert",
      "Say or type what happened and get a draft entry to check",
      "Medication reminders, dose history and refill estimates",
      "Epilepsy passport with a personal action plan, readable from the app's lock screen",
      "Trusted circle: per-person permissions and caregiver observations",
      "Optional end-to-end encrypted backup with a recovery code",
      "PDF reports for appointments, and insights that never claim to predict",
    ],
    tech: ["React Native", "Expo SDK 58", "Expo Router", "TypeScript", "SQLite (SQLCipher)", "Firebase Auth", "Firestore", "Maestro"],
    categories: ["mobile", "ai"],
    status: "in-development",
    icon: "/projects/seizeup/icon.webp",
    color: "#5B3FA8",
    colorTo: "#B9A2F2",
    screenshots: [
      "/projects/seizeup/screen-01-home.webp",
      "/projects/seizeup/screen-02-journal.webp",
      "/projects/seizeup/screen-03-circle.webp",
      "/projects/seizeup/screen-04-details.webp",
    ],
    links: {},
  },
  {
    slug: "bao",
    name: "Bao",
    eyebrow: "Education · Languages · Mandarin",
    tagline: "Learn Mandarin one bite at a time.",
    overview:
      "A Mandarin course in three-minute lessons. 4,241 words from 你好 to HSK 5, six new words per lesson, with pinyin coloured by tone, the phone's own Mandarin voice, and a spaced review that brings back what you are about to forget. Fully offline.",
    problem:
      "Most Mandarin apps either teach a few hundred words or bury beginners in dictionary entries, and few make tones visible, which is what learners struggle with most.",
    solution:
      "A data pipeline that turns the HSK 3.0 word lists into a clean course: ordered by how common each word is, the everyday reading picked for words with several (了 le, not liǎo), meanings trimmed to quiz length. Lessons mix five kinds of question and a matching round, missed questions come back at the end, and every word goes into a six-box review.",
    features: [
      "4,241 words across HSK 1 to 5, 708 bite-sized lessons",
      "Tone-coloured pinyin everywhere",
      "Five question types plus a match round; misses come back",
      "Spaced review with six boxes and a weak-words mode",
      "Search by characters, pinyin (with or without tones) or English",
      "Streaks, daily XP goal and weekly chart, all offline",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "Reanimated 4", "react-native-svg", "expo-speech", "Expo Router", "Python", "Jest"],
    categories: ["education", "mobile"],
    status: "in-development",
    icon: "/projects/bao/icon.webp",
    color: "#E5484D",
    colorTo: "#F5B83D",
    screenshots: [
      "/projects/bao/screen-03-path.webp",
      "/projects/bao/screen-04-new-word.webp",
      "/projects/bao/screen-05-question.webp",
      "/projects/bao/screen-06-match.webp",
      "/projects/bao/screen-07-done.webp",
      "/projects/bao/screen-08-review.webp",
      "/projects/bao/screen-10-word.webp",
      "/projects/bao/screen-11-me.webp",
      "/projects/bao/screen-01-welcome.webp",
    ],
    links: { github: "https://github.com/tejHacks/bao" },
  },
  {
    slug: "quanta",
    name: "Quanta",
    eyebrow: "Education · Science · Animation",
    tagline: "Quantum physics, one planet at a time.",
    overview:
      "A beginner's guide to quantum mechanics told as a tiny solar system. Eight planets, eight big ideas: atoms, photons, the double slit, energy levels, uncertainty, superposition, entanglement and tunnelling. Land on a planet, play with an animated experiment on every card, then take a quick check to earn stars. No maths needed.",
    problem:
      "Quantum ideas are usually taught with equations first, which loses most curious beginners before they see how strange and beautiful the subject is.",
    solution:
      "An animated solar system home with tilted orbits and depth ordering, SVG planets with drifting bands, rings and glows, and 14 interactive experiments built with Reanimated: fire electrons one at a time through two slits and watch the pattern build, switch a detector on, zap an electron up the energy ladder, shine colours on metal, measure an entangled twin. Fully offline, with progress kept on the device.",
    features: [
      "Animated solar system: tap a planet to fly there",
      "8 planets, 25 lesson cards, each with its own live experiment",
      "Double slit that builds a real interference pattern dot by dot",
      "Photoelectric effect, element spectra, quantum coin and tunnelling sims",
      "3-question quick check and stars on every planet",
      "Offline, no account, no maths",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "Reanimated 4", "react-native-svg", "Expo Router", "Jest"],
    categories: ["education", "mobile"],
    status: "in-development",
    icon: "/projects/quanta/icon.webp",
    color: "#8B7CFF",
    colorTo: "#22D3EE",
    screenshots: [
      "/projects/quanta/screen-02-home.webp",
      "/projects/quanta/screen-03-planet.webp",
      "/projects/quanta/screen-04-double-slit.webp",
      "/projects/quanta/screen-05-cloud.webp",
      "/projects/quanta/screen-06-result.webp",
      "/projects/quanta/screen-01-intro.webp",
    ],
    links: { github: "https://github.com/tejHacks/quanta" },
  },
  {
    slug: "9tofit",
    name: "9tofit",
    eyebrow: "Fitness · Home Workouts · Nigerian Meals",
    tagline: "Get jacked at home with no equipment, and eat Naija food that builds you up.",
    overview:
      "9tofit is a home gym for Nigerians: three bodyweight programs that add reps every week, a workout player that counts every set and rest for you, and meal plans built from 47 home-cooked Nigerian foods like akara, ewa agoyin, okpa, egusi and garri soakings. The headline program, The Army Guy, is an 8-week plan modelled on US Navy SEAL screening and training, with fitness tests in weeks 1, 4 and 8 and a home version of Murph to finish.",
    problem:
      "Gym memberships and equipment are out of reach for many young Nigerians, and most fitness apps assume dumbbells and a Western diet. People who want to gain weight or get fit at home end up with random YouTube workouts and no plan for what to eat.",
    solution:
      "React Native and Expo with expo-router. Programs are data: each one repeats a weekly set of day templates with per-week progression and special days such as fitness tests, built into concrete sessions at runtime. The workout player uses timestamp-based countdowns for rests and timed holds, haptics and keep-awake. Meal plan totals are computed from a typed food list, and tests check that every plan stays within 15% of its calorie target and that Murph adds up to exactly 100, 200 and 300 reps.",
    features: [
      "Starter Pack, Agege Bulk and The Army Guy: 4- to 8-week programs that add reps every week",
      "The Army Guy: SEAL-style tests (2-minute push-ups and sit-ups, pull-ups, 1.5-mile run), the Pyramid, the Grinder, rucking and home Murph",
      "Workout player with rest timers, timed holds, haptics and challenge checklists",
      "30 no-equipment exercises using a table, chair, towel or door, each with steps, tips and easier or harder versions",
      "Three Nigerian meal plans (gain, lean, Army Guy fuel) with calories, protein and a ₦ cost guide",
      "Weight log with a chart, test results graded against SEAL standards, and a training streak",
      "Onboarding that sets your program and meal plan from your goal",
      "Light and dark mode (or follow the phone), switched live without restarting",
      "Offline, no account; 13 tests",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Expo Router", "AsyncStorage", "Haptics", "Fitness", "Nutrition"],
    categories: ["mobile"],
    status: "in-development",
    color: "#1DB954",
    colorTo: "#0F7A38",
    icon: "/projects/9tofit/icon.webp",
    screenshots: [
      "/projects/9tofit/9tofit-onboarding.webp",
      "/projects/9tofit/9tofit-today.webp",
      "/projects/9tofit/9tofit-today-light.webp",
      "/projects/9tofit/9tofit-army-guy.webp",
      "/projects/9tofit/9tofit-chop.webp",
      "/projects/9tofit/9tofit-exercise.webp",
    ],
    links: {
      github: "https://github.com/tejHacks/9tofit",
    },
  },
  {
    slug: "bizdesk",
    name: "BizDesk",
    eyebrow: "Flutter · Laravel · Point of sale",
    tagline: "Sales, stock, customers and profit for small businesses, in your pocket.",
    overview:
      "BizDesk is a point-of-sale and business manager for small shops. Ring up sales with a searchable product grid, take Cash, Card or Transfer, share numbered receipts on WhatsApp, track stock with low-stock alerts, keep a customer book, log expenses and see real net profit. The app works fully offline, and a Laravel API with a web dashboard lets owners see every till's numbers from a browser.",
    problem:
      "Most small shops track sales in a notebook, so they rarely know their real profit, what is about to run out, or which customers buy the most. Point-of-sale systems are expensive and need constant internet.",
    solution:
      "A Flutter app and a Laravel 13 backend that share the same rules. Money is stored as integers in kobo or cents, so totals never drift. Receipts snapshot each product's name, price and cost, so editing a product never rewrites history. The API is multi-business with Sanctum tokens and strict tenant isolation (another business's record is a 404), and POST /sales runs in a transaction with row locks so two tills can never oversell the same stock (409 insufficient_stock). Owners get a web dashboard with revenue, gross and net profit, low stock, top sellers and a 7-day chart.",
    features: [
      "Point of sale: product grid, categories, cart, discounts, Cash / Card / Transfer",
      "Numbered receipts (INV-00001…) to share on WhatsApp; voiding a sale restores stock",
      "Products and stock with per-product low-stock alerts",
      "Customer book with purchase history and total spent",
      "Expenses and reports: revenue, cost of goods, gross and net profit, top 5 sellers",
      "Laravel 13 REST API: Sanctum auth, multi-business isolation, row-locked sales, rate limits",
      "Owner web dashboard with period filters",
      "Offline-first, light and dark mode; 11 app tests and 16 API tests",
    ],
    tech: ["Flutter", "Dart", "Laravel", "Sanctum", "REST API", "SQLite", "MySQL / Postgres"],
    categories: ["mobile", "tools"],
    status: "in-development",
    color: "#0F766E",
    colorTo: "#134E4A",
    screenshots: [
      "/projects/bizdesk/bizdesk-02-dashboard.webp",
      "/projects/bizdesk/bizdesk-03-sell.webp",
      "/projects/bizdesk/bizdesk-05-receipt.webp",
      "/projects/bizdesk/bizdesk-06-products.webp",
      "/projects/bizdesk/bizdesk-09-reports.webp",
      "/projects/bizdesk/bizdesk-11-dashboard-dark.webp",
    ],
    links: { github: "https://github.com/tejHacks/bizdesk-app" },
  },
  {
    slug: "sixdots",
    name: "Six Dots",
    eyebrow: "Accessibility · Education · React Native",
    tagline: "Every braille symbol in your pocket, with a dot-by-dot writer and an English to braille translator.",
    overview:
      "Six Dots is a braille reference and learning app. It shows every Unified English Braille symbol: the alphabet, numbers, punctuation, signs, indicators, grade 2 wordsigns and contractions, and all 64 patterns a six-dot cell can make. Tap any symbol for a large numbered cell, its Unicode code point and every other meaning the same cell has.",
    problem:
      "Braille charts are usually a flat image of the alphabet. They don't explain indicators, contractions or why one cell can mean three different things, and they can't check what you've learned.",
    solution:
      "All the braille data lives in one typed table, and the cells are drawn from dot numbers, so every screen, the translator and the quizzes share one source. The Write tab turns the six dots into toggles and looks up every meaning of the pattern. The translator produces uncontracted UEB with capital, capital-word, number and grade 1 indicators in the right places, and outputs Unicode braille you can paste anywhere. Every cell has a screen reader label, and the tests check the output against the Unicode braille block.",
    features: [
      "About 200 symbols in 10 groups, plus all 64 cells",
      "Detail page with numbered dots, Unicode and other meanings",
      "Write: tap dots to build a cell and see what it means",
      "Translate English to grade 1 UEB, copy as Unicode braille",
      "Read braille and find the cell quizzes with streaks",
      "Screen reader labels, haptics, light and dark, fully offline",
    ],
    tech: ["React Native", "Expo SDK 58", "Expo Router", "TypeScript", "expo-haptics", "Jest"],
    categories: ["education", "mobile"],
    status: "in-development",
    icon: "/projects/sixdots/icon.webp",
    color: "#14213D",
    colorTo: "#F4C56A",
    screenshots: [
      "/projects/sixdots/screen-01-alphabet.webp",
      "/projects/sixdots/screen-04-symbol.webp",
      "/projects/sixdots/screen-05-write.webp",
      "/projects/sixdots/screen-06-translate.webp",
      "/projects/sixdots/screen-07-practice.webp",
      "/projects/sixdots/screen-02-contractions.webp",
      "/projects/sixdots/screen-03-all-cells.webp",
      "/projects/sixdots/screen-08-dark.webp",
    ],
    links: {},
  },
  {
    slug: "cleanup",
    name: "Cleanup",
    eyebrow: "macOS · SwiftUI · Developer tools",
    tagline: "Finds the gigabytes your dev projects leave behind, and clears them on a schedule.",
    overview:
      "Cleanup is a native Mac app that finds what is eating your disk, mostly developer leftovers: node_modules, iOS and Android build folders, old Gradle versions, Xcode DerivedData, npm and Homebrew caches, forgotten installers and Android emulators. On my own Mac it found over 140 GB. Pick what to clear, or let it check on a set day and clean stale, rebuildable folders by itself.",
    problem:
      "Building mobile apps fills a laptop fast. Every React Native or Flutter project carries gigabytes of node_modules and build output, Gradle keeps every version it ever downloaded, and Xcode never throws anything away. Generic cleaners don't know which of these are safe to remove, and doing it by hand means hunting through hidden folders.",
    solution:
      "A SwiftUI app with a scanner that only flags a folder when the files next to it prove it can be rebuilt: node_modules needs a package.json, build needs a pubspec.yaml, build.gradle or an Xcode project. Sizes are counted like du, so hard-linked npm files are counted once. Anything on your PATH, like a Flutter SDK, is protected. Everything goes to the Trash rather than being deleted. A LaunchAgent runs it daily, weekly or monthly, either sending a notification to review or cleaning stale folders automatically, and the same binary has command-line modes for reports and scripted cleans.",
    features: [
      "Eight categories: dependencies, build outputs, Xcode, old Gradle versions, package caches, app caches, Downloads, emulators",
      "Rebuildable-only rules: a folder counts only when the files beside it prove it can be regenerated",
      "Honest sizes counted like du, with hard links counted once",
      "Protects tools on your PATH, such as the Flutter SDK you use",
      "Moves to the Trash, never straight to deletion",
      "Scheduled clean with a LaunchAgent: ask first, or clean stale items automatically",
      "Menu bar extra with free space; command-line scan report and --trash mode",
    ],
    tech: ["Swift", "SwiftUI", "macOS", "LaunchAgents", "UserNotifications", "XcodeGen"],
    categories: ["tools"],
    status: "beta",
    color: "#14B8A6",
    colorTo: "#0B4F5C",
    icon: "/projects/cleanup/icon.webp",
    platform: "desktop",
    screenshots: [
      "/projects/cleanup/cleanup-01-overview.webp",
      "/projects/cleanup/cleanup-03-builds.webp",
      "/projects/cleanup/cleanup-02-dependencies.webp",
      "/projects/cleanup/cleanup-04-caches.webp",
    ],
    links: {
      github: "https://github.com/tejHacks/cleanup",
      dmg: "https://github.com/tejHacks/cleanup/releases/download/v1.0.0/Cleanup-1.0.0.dmg",
    },
  },
  {
    slug: "rustic",
    name: "Rustic",
    eyebrow: "Rust · WebAssembly · React",
    tagline: "Learn Rust from your first line to writing your own small language, with exercises that check your code.",
    overview:
      "An interactive Rust course with 29 lessons, 90 exercises and 7 projects. Each lesson explains one idea in plain English with examples you can run and change, then gives you exercises that are checked for you. Every group of lessons ends in a project, from a shop receipt to a thread pool and a small programming language.",
    problem:
      "Rust's hard ideas, like ownership, borrowing and lifetimes, only click when you break the code and read the error. Most tutorials leave you to set that up yourself, and few explain Rust to someone who already thinks in React.",
    solution:
      "A Rust workspace with an Axum server that compiles and runs lessons on your own computer, and a React app on top. A server that runs anyone's code shouldn't be public, so the hosted site has none: lessons are static files, search runs in the browser, and code goes to the official Rust Playground's sandbox. In Life, React reads the cells straight from WebAssembly memory on every frame instead of copying the board.",
    features: [
      "29 lessons in plain English, with examples you can edit and run",
      "90 exercises, with checks that show what was expected and what your code gave",
      "Hints one at a time, then a full solution",
      "7 projects, including an expense tracker, a tiny file system, a thread pool and your own language",
      "Examples that are broken on purpose, to teach you to read the compiler's errors",
      "Life: Conway's Game of Life in Rust and WebAssembly, with a board you can draw on",
      "Seek: a multi-threaded text search, as a command and a library",
      "Automated tests run every example, solution and starting point in the course",
    ],
    tech: ["Rust", "WebAssembly", "Axum", "Tokio", "React", "TypeScript", "Vite", "Firebase Hosting"],
    categories: ["education", "tools"],
    status: "live",
    icon: "/projects/rustic/icon.webp",
    color: "#B5421A",
    colorTo: "#131A18",
    platform: "desktop",
    screenshots: [
      "/projects/rustic/screen-1-lesson-page.webp",
      "/projects/rustic/screen-2-exercise.webp",
      "/projects/rustic/screen-3-lang-project.webp",
      "/projects/rustic/screen-4-life-game.webp",
    ],
    links: { live: "https://rustic-olateju.web.app", github: "https://github.com/tejHacks/rustic" },
  },
  {
    slug: "favourite-books-world",
    name: "Favourite Books World",
    eyebrow: "Client work · React Native · Firebase",
    tagline: "A staff operations app and website for a Nigerian book publishing company.",
    overview:
      "Favourite Books World is a book publishing company. I built the software that runs its office: a staff app for Android and iOS, and the public website, both on one Firebase project. Books move through the pipeline from manuscript to published, staff get tasks and file daily reports, and HR, finance and website enquiries all live in one place.",
    problem:
      "The office ran on WhatsApp threads, paper registers and memory. Nobody could see at a glance where each book was, who was working on what, who had paid, or which authors had reached out through the website.",
    solution:
      "An Expo app with role-based access (admin, manager, sub-agent, staff) enforced by Firestore security rules, not just the UI. Each book moves through Manuscript, Editing, Typesetting, Graphics, Corrections, Printing and Published, with its ISBN, registration status, fee and payments. Tasks are assigned with due dates and priorities and move from To do to Done with comments. HR covers attendance sign-in, salaries and a monthly performance score; finance tracks income, expenditure, credit and bills. The website's Reach out form drops enquiries straight into the app's inbox, a Cloud Function emails each one to the office, and one tap turns an enquiry into a book.",
    features: [
      "Books pipeline: manuscript to published, with ISBN and payments",
      "Tasks with due dates, priorities, statuses and comments",
      "Roles: admin, manager, sub-agent and staff, enforced in Firestore rules",
      "Attendance, salaries and monthly performance scores",
      "Finance: income, expenditure, credit and bills with monthly totals",
      "Daily reports, announcements and a shared documents library",
      "Public website with an enquiry form that feeds the staff app",
      "Email alert for every new enquiry, via a Cloud Function",
    ],
    tech: ["React Native", "Expo SDK 58", "Expo Router", "TypeScript", "Firebase Auth", "Firestore", "Cloud Functions", "Firebase Hosting", "Jest"],
    categories: ["mobile", "tools"],
    status: "beta",
    icon: "/projects/favourite-books-world/icon.webp",
    color: "#7C2D12",
    colorTo: "#EA580C",
    screenshots: [
      "/projects/favourite-books-world/screen-02-home.webp",
      "/projects/favourite-books-world/screen-03-books.webp",
      "/projects/favourite-books-world/screen-04-book-detail.webp",
      "/projects/favourite-books-world/screen-05-tasks.webp",
      "/projects/favourite-books-world/screen-10-attendance.webp",
      "/projects/favourite-books-world/screen-13-finance.webp",
      "/projects/favourite-books-world/screen-15-enquiries.webp",
    ],
    links: { live: "https://favourite-books-world.web.app" },
  },
  {
    slug: "laravel-api-lab",
    name: "Laravel API Lab",
    eyebrow: "Laravel · APIs · Education",
    tagline: "Learn to build APIs with Laravel 13, then try them on a real one without leaving the page.",
    overview:
      "A website that teaches API building from the first route to versioning, caching and testing. It has 18 lessons with quizzes, a working Books API built the way the lessons teach, and a playground for sending live requests to it.",
    problem:
      "Most API tutorials stop at code you read. You finish without having seen a 403 from a policy, a 422 from validation or a rate limit, which is what you meet on the first day of real work.",
    solution:
      "I wrote the lessons in Markdown and built a small engine that turns them into pages with quizzes, search and progress. Next to them runs a real API with token sign-in, read-only tokens, owner-only edits, rate limits, caching and two versions side by side. The playground has 19 ready-made requests, and you can change any of them.",
    features: [
      "18 lessons and 41 quiz questions, with each answer explained",
      "A Books API with Sanctum tokens, abilities and owner-only writes",
      "Search, filters, safe sorting and pagination",
      "Two API versions running side by side",
      "A request playground that shows status, headers and JSON",
      "Progress tracking without signing up",
      "Light and dark mode",
      "23 feature tests",
    ],
    tech: ["Laravel 13", "PHP 8.3", "Sanctum", "SQLite", "REST APIs", "Blade"],
    categories: ["education", "tools"],
    status: "beta",
    color: "#0E7490",
    platform: "desktop",
    screenshots: ["course", "lesson", "quiz", "playground", "create", "validation", "dark"].map((s) => `/projects/laravel-api-lab/${s}.webp`),
    links: { github: "https://github.com/tejHacks/laravel-api-lab" },
  },
  {
    slug: "speaker-diarization",
    name: "Speaker Diarization",
    eyebrow: "Machine learning · Audio · Final-year project",
    tagline: "A model that learns to tell who is speaking in a recording.",
    overview:
      "My final-year project in Computer Science. Speaker diarization means working out who spoke when. You upload a recording and mark who is speaking, then the app trains a model on those voices, charts the conversation and cuts it into separate audio files for each speaker.",
    problem:
      "A recording of a meeting or an interview is one long track. Turning it into notes means knowing who said what, and doing that by hand means listening to all of it, often more than once.",
    solution:
      "The audio is turned into MFCCs, a compact description of how each moment sounds. A convolutional layer picks out short patterns and an LSTM follows them over time to learn which speaker each moment belongs to. K-means runs on the same audio as a simpler method to compare with. A Streamlit app shows the waveform, the speech and the speaker timeline.",
    features: [
      "Finds speech and skips silence",
      "CNN-LSTM speaker model, trained on the recording you upload",
      "K-means baseline to compare against",
      "Waveform, speech and speaker timeline charts",
      "Download each speaker’s segments as WAV files",
    ],
    tech: ["Python", "TensorFlow", "Keras", "librosa", "scikit-learn", "Streamlit"],
    categories: ["ai"],
    status: "beta",
    color: "#7C3AED",
    platform: "desktop",
    screenshots: ["charts", "upload", "segments"].map((s) => `/projects/speaker-diarization/${s}.webp`),
    origins: "This is a student research project. It learns from labels you give it, and it has only been tried on short recordings.",
    links: { github: "https://github.com/tejHacks/speaker-diarize-latest" },
  },
  {
    slug: "folio",
    name: "Folio",
    eyebrow: "iOS · SwiftUI · PDFKit",
    tagline: "A tiny PDF book reader that remembers your page.",
    overview:
      "Folio is a 1.3 MB iPhone app for reading PDF books. It keeps a library with cover thumbnails, opens every book where you stopped, and has a night mode for reading in the dark. No account, no network, no tracking.",
    problem:
      "Most PDF apps are document editors with subscriptions and sign-ins. For reading books on a phone you only need a shelf, your place in each book, and pages that are easy on the eyes at night.",
    solution:
      "SwiftUI with Apple's PDFKit and no third-party code. Books are copied into the app's own folder; covers are rendered from the first page and cached. Reading position is saved on every page change and restored when the book opens. Night mode inverts the page and rotates the hue so photos keep natural colours. Books arrive through the Files picker, \"Open in Folio\" from any app's Share sheet, or by dragging PDFs onto the app in Finder over USB.",
    features: [
      "Library with cover thumbnails, search and a Continue reading card",
      "Opens every book on the page where you stopped",
      "Night mode and a keep-screen-on option",
      "Page slider to jump anywhere in a long book",
      "Import from Files, the Share sheet, or Finder file sharing",
      "Rejects files that aren't real PDFs; duplicate names get a number",
      "6 XCTest tests for import, progress, ordering and delete",
    ],
    tech: ["Swift", "SwiftUI", "PDFKit", "iOS", "XCTest", "XcodeGen"],
    categories: ["mobile", "tools"],
    status: "beta",
    color: "#0F766E",
    colorTo: "#12343D",
    icon: "/projects/folio/icon.webp",
    screenshots: [
      "/projects/folio/folio-library.webp",
      "/projects/folio/folio-reader.webp",
      "/projects/folio/folio-night.webp",
    ],
    links: { github: "https://github.com/tejHacks/folio-mobile" },
  },
  {
    slug: "swiftlab",
    name: "SwiftLab",
    eyebrow: "Flutter · Education · Developer tool",
    tagline: "Learn Swift 6 from zero to advanced, then get interview-ready, offline.",
    overview:
      "A course in your pocket: 41 Swift 6 lessons in 8 modules, from variables to actors, macros and SwiftData, each with highlighted code and an end-of-lesson quiz. An interview section has 62 questions with model answers and a flashcard drill. Everything works offline.",
    problem:
      "I was relearning Swift and wanted one place to learn it properly and prepare for interviews, on my phone, without video courses or a connection.",
    solution:
      "A Flutter app with lessons stored as structured content in the app bundle, a syntax highlighter for Swift, a quiz engine with 88 questions, and an interview bank you can filter by level and topic, search, and drill as flashcards. Progress is saved on the device. Light and dark themes.",
    features: [
      "41 lessons in 8 modules, about 5½ hours of reading",
      "Highlighted Swift code in every lesson",
      "88 quiz questions and quick quizzes",
      "62 interview questions with model answers",
      "Flashcard drill: answer out loud, reveal, score yourself",
      "Search, progress tracking, light and dark mode",
      "Fully offline",
    ],
    tech: ["Flutter", "Dart", "shared_preferences"],
    categories: ["mobile", "education"],
    status: "live",
    icon: "/projects/swiftlab/icon.webp",
    color: "#F05138",
    colorTo: "#F7A23B",
    screenshots: [
      "/projects/swiftlab/screen-1-learn.webp",
      "/projects/swiftlab/screen-2-lesson.webp",
      "/projects/swiftlab/screen-3-quiz.webp",
      "/projects/swiftlab/screen-4-interview.webp",
      "/projects/swiftlab/screen-5-flashcard.webp",
      "/projects/swiftlab/screen-6-lesson-dark.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/swiftlab-v1.0.0/SwiftLab-1.0.0.apk", github: "https://github.com/tejHacks/swfit-lab" },
  },
  {
    slug: "algo-x",
    name: "Algo-X",
    eyebrow: "Education · Algorithms · Data Structures",
    tagline: "Watch algorithms run, one step at a time, with your own numbers.",
    overview:
      "Algo-X teaches algorithms and data structures by letting you watch them work. Read a short lesson, step through it with your own data, then test yourself.",
    problem:
      "Algorithms are usually taught as static diagrams or blocks of code, so people memorise them without seeing what they do.",
    solution:
      "I built ten simulators that turn any input into a list of steps you can play, pause and rewind. The picture comes first, a plain sentence explains each step, and the controls stay within reach of your thumb. Sorting bars keep their identity, so you can follow one number all the way to its place.",
    features: [
      "Bubble, selection and insertion sort with your own numbers",
      "Linear and binary search",
      "Arrays, stacks, queues, linked lists and binary search trees",
      "Breadth-first and depth-first search on a graph you type in",
      "Big-O growth you can compare step by step",
      "Seven short lessons, each linked to its simulator",
      "A quiz that explains every answer and keeps your best score",
      "Light and dark mode",
      "26 Jest tests",
    ],
    tech: ["React Native", "Expo SDK 57", "TypeScript", "Reanimated", "react-native-svg", "Jest"],
    categories: ["mobile", "education"],
    status: "beta",
    color: "#5B3DF5",
    icon: "/projects/algo-x/icon.webp",
    screenshots: ["sorting", "learn", "graph", "tree", "big-o", "search", "lesson", "quiz", "lab"].map((s) => `/projects/algo-x/${s}.webp`),
    links: { github: "https://github.com/tejHacks/algo-x" },
  },
  {
    slug: "ayo-arena",
    name: "Ayo Arena",
    eyebrow: "Game · Board · Culture",
    tagline: "The Yorùbá seed-sowing classic, in your pocket.",
    overview:
      "Ayọ̀ (Oware), the board game played across Yorùbá land and West Africa, with the real rules and the feel of a carved wooden board. Play a computer that thinks up to seven moves ahead, or pass the phone to a friend.",
    problem:
      "Ayo is a game many of us grew up with, but it rarely shows up on our phones with the care it deserves, and you don't always have someone to play.",
    solution:
      "A pure TypeScript rules engine (sowing, chain captures, must-feed, no grand slam, cycle limit) with an alpha-beta minimax opponent at three levels, a wooden-board UI with seed-by-seed sowing, capture highlights and hints, and a record per difficulty.",
    features: [
      "The real rules: chain captures of 2s and 3s, must-feed, no grand slam",
      "Computer opponent at three levels, up to seven moves ahead",
      "Pass and play with a friend",
      "Seed-by-seed sowing, gold capture flashes and haptics",
      "Hints that pulse the suggested pit",
      "Record per difficulty with win streak and best margin",
      "20 Jest tests: every rule, 300 simulated games, AI strength, screen flows",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "Minimax AI", "Jest"],
    categories: ["games"],
    status: "beta",
    icon: "/projects/ayo-arena/icon.svg",
    color: "#92400E",
    colorTo: "#F59E0B",
    screenshots: [
      "/projects/ayo-arena/screen-1-menu.webp",
      "/projects/ayo-arena/screen-2-capture.webp",
      "/projects/ayo-arena/screen-3-hint.webp",
      "/projects/ayo-arena/screen-4-how-to-play.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/ayo-arena-v1.0.0/AyoArena-1.0.0.apk", github: "https://github.com/tejHacks/ayo-arena-mobile" },
  },
  {
    slug: "ankara-blocks",
    name: "Ankara Blocks",
    eyebrow: "Game · Puzzle · iOS & Android",
    tagline: "An endless block puzzle with 50 levels of Ankara designs.",
    overview:
      "A fast, addictive endless block-puzzle game for iOS and Android. Drag pieces onto an 8×8 board, clear rows and columns, and chain combos. Every game earns XP toward 50 levels, and each level unlocks a new Ankara-inspired design, with a fresh sound pack every five levels.",
    problem:
      "Block puzzles are everywhere, but few of them look or feel like home. Ankara Blocks brings West African pattern and colour to a genre people already love.",
    solution:
      "Gesture-driven drag-and-drop on a 60fps Reanimated board, combo and perfect-clear scoring, and a fair dealer that always hands you at least one piece that fits. Ten pattern families × five colourways give 50 designs, each checked in tests for colour contrast, plus ten generated sound packs and \"Victory at the Summit\" as the soundtrack.",
    features: [
      "Endless play with 50 levels, each unlocking a new Ankara design",
      "A new sound pack every five levels",
      "Combo streaks, perfect-clear bonus and level-up celebrations",
      "Fair dealing: at least one piece always fits",
      "Pick any unlocked design from the Designs gallery",
      "32 Jest tests covering the engine, levels and app flow",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "Reanimated", "Gesture Handler", "Jest"],
    categories: ["games"],
    status: "beta",
    icon: "/projects/ankara-blocks/icon.svg",
    color: "#E11D48",
    colorTo: "#F59E0B",
    screenshots: [
      "/projects/ankara-blocks/screen-1-game-L1.webp",
      "/projects/ankara-blocks/screen-2-levelup.webp",
      "/projects/ankara-blocks/screen-3-designs.webp",
      "/projects/ankara-blocks/screen-4-game-L26.webp",
      "/projects/ankara-blocks/screen-5-game-L44.webp",
      "/projects/ankara-blocks/screen-6-howto-levels.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/ankara-blocks-v1.0.0/AnkaraBlocks-1.0.0.apk", github: "https://github.com/tejHacks/ankara-blocks-mobile" },
  },
  {
    slug: "aidnow",
    name: "AidNow",
    eyebrow: "Mobile · Health · Emergency First Aid",
    tagline: "Know what to do in an emergency, wherever you are.",
    overview:
      "AidNow is an offline-first first-aid companion for the moments when someone collapses, seizes, chokes or bleeds and you need to act. It gives calm, step-by-step guidance for common emergencies (epilepsy and seizures, fainting, choking, CPR, severe bleeding, burns, allergic reactions, asthma attacks, stroke, heat stroke, low blood sugar and more), with one tap to call the right emergency number for the country you're in. Not medical advice: AidNow gives general first-aid guidance, is not a substitute for professional care, and its content is awaiting clinician review. In an emergency, always call your local emergency number first.",
    problem:
      "In an emergency most people freeze. First-aid knowledge is scattered, rarely remembered, and often unavailable when there's no signal. Seconds matter, and the right first steps can make a real difference.",
    solution:
      "Big, simple, step-by-step guides that work without internet; a seizure timer that flags when to call for help; a CPR metronome at 110 beats per minute; a local emergency-number lookup; and a medical ID the person can fill in ahead of time.",
    features: [
      "17 illustrated step-by-step guides: seizures, fainting, choking, CPR, bleeding, burns and more",
      "Seizure timer with a call-for-help alert at 5 minutes",
      "CPR metronome with haptic beats",
      "One-tap emergency call with country-aware numbers",
      "Medical ID: allergies, conditions, medications, emergency contacts",
      "Works fully offline",
      "Quick three-slide onboarding",
      "41 automated tests, including safety rules for every life-threatening guide",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "Expo Router", "Expo Haptics", "Expo Localization", "Jest", "React Native Testing Library"],
    categories: ["mobile", "ai"],
    status: "in-development",
    color: "#F43F5E",
    colorTo: "#991B1B",
    icon: "/projects/aidnow/icon.svg",
    screenshots: [
      "/projects/aidnow/screen-1-calm.webp",
      "/projects/aidnow/screen-2-home.webp",
      "/projects/aidnow/screen-3-seizure.webp",
      "/projects/aidnow/screen-4-cpr.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/aidnow-v1.0.0/AidNow-1.0.0.apk", github: "https://github.com/tejHacks/aidnow-mobile" },
  },
  {
    slug: "howmarket",
    name: "HowMarket",
    eyebrow: "React Native · Laravel · Community data",
    tagline: "How much is it at the market today?",
    overview:
      "HowMarket crowdsources real food prices from local markets (rice, garri, tomatoes, palm oil), so you know what things cost before you leave the house. Sign in, pick your area, see today's price at every market near you, and add the prices you see. Version one covers Ibadan, Lagos and Abuja markets, built to scale city by city.",
    problem:
      "Market prices change week to week and differ between markets a few kilometres apart. Most people only find out at the stall, and crowdsourced price apps fail when anyone can post anything.",
    solution:
      "A consensus engine instead of a free-for-all: recent reports only, robust outlier removal, a recency- and trust-weighted median, confidence levels that need several different people to agree, neighbour confirmations and flags, reporter trust scores, and a Laravel API that enforces the rules: one vote per person, no voting on your own report, 20 reports a day, and trust scores only the server can change. Other reporters show up only as anonymous ids.",
    features: [
      "Consensus prices that one wrong report can't move",
      "\"Verified\" only when 3+ people agree within 3 days",
      "Add today's price in seconds; confirm or flag others",
      "Per-market and area-wide prices with ranges",
      "Email accounts on a Laravel API; the sign-in token is kept in the phone's secure storage",
      "Demo mode with sample prices, no account needed",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "Laravel", "Sanctum", "REST API", "expo-secure-store"],
    categories: ["mobile"],
    status: "in-development",
    icon: "/projects/howmarket/icon.svg",
    color: "#EA580C",
    colorTo: "#B91C1C",
    screenshots: [
      "/projects/howmarket/screen-1-prices.webp",
      "/projects/howmarket/screen-2-item.webp",
      "/projects/howmarket/screen-3-add-price.webp",
      "/projects/howmarket/screen-4-login.webp",
      "/projects/howmarket/screen-5-profile.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/howmarket-v1.0.0/HowMarket-1.0.0.apk", github: "https://github.com/tejHacks/howmarket-mobile" },
  },
  {
    slug: "agrogain",
    name: "AgroGain",
    eyebrow: "Agritech · Inventory · Crop Health",
    tagline: "Run your agribusiness from your pocket: stock, sales, staff and crop health.",
    overview:
      "AgroGain helps Nigerian farmers and agro-traders run one or more businesses from a phone. It tracks products, stock and sales with revenue, profit and low-stock alerts, controls what each staff member can see and do, diagnoses crop diseases with a treatment plan that becomes daily tasks, and gives planting roadmaps for every state based on its rainfall zone. It works fully offline.",
    problem:
      "Most smallholder farms and agro-dealers keep records in notebooks or not at all, so they cannot see what they earn, what is running out or what their workers sold. When crops get sick, good advice is far away, and planting dates are guesswork.",
    solution:
      "React Native and Expo with expo-router and a typed, local-first store where every record belongs to a business. Sales validate stock and write movement history. Analytics are pure functions (period comparisons, 7-day series, top products, margins). The crop doctor matches symptoms against a library of 16 real diseases and pests across 7 crops, and has a single detector interface ready for a photo AI model behind a server. The advisory maps all 36 states and the FCT to agro-ecological zones and builds dated roadmaps for 8 crops.",
    features: [
      "Multiple businesses in one account, each with its own products, sales, staff and tasks",
      "Products, stock levels, restocking and full stock movement history",
      "Sales that update stock automatically and block overselling",
      "Revenue, profit, margin and sales count by period, with a 7-day chart and top products",
      "Staff roles with per-permission switches and a hand-the-phone mode",
      "Crop doctor: photo plus symptoms, then diagnosis, treatment and prevention",
      "Treatment plans and planting roadmaps turned into daily tasks with progress",
      "Crop advisory by state: rainfall zone, planting window and harvest date for 8 crops",
      "Offline, 12 tests",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Expo Router", "AsyncStorage", "Image Picker", "Analytics", "Agritech"],
    categories: ["mobile", "ai"],
    status: "in-development",
    color: "#1F6B3A",
    colorTo: "#E8B23A",
    icon: "/projects/agrogain/icon.webp",
    screenshots: [
      "/projects/agrogain/agrogain-dashboard.webp",
      "/projects/agrogain/agrogain-stock.webp",
      "/projects/agrogain/agrogain-crop-doctor.webp",
      "/projects/agrogain/agrogain-advisory.webp",
    ],
    links: {
      github: "https://github.com/tejHacks/agrogain",
    },
  },
  {
    slug: "cribdoc",
    name: "CribDoc",
    eyebrow: "Mobile · Edge AI · HealthTech",
    tagline: "Catch newborn jaundice early, even with no internet.",
    overview:
      "CribDoc screens a newborn's eye photo for signs of jaundice entirely on the phone with ONNX Runtime, so it works in homes and primary health centres with no internet. Around the scan it adds what care teams actually need: case records for every baby, referrals tracked until the baby is seen, roles for parents, health workers and admins, follow-up reminders and PDF reports.",
    problem:
      "Neonatal jaundice is common and usually manageable when it is caught early, but many clinics and homes don't have reliable internet or specialist equipment close by. A screening tool that depends on the cloud simply doesn't work where it is needed most.",
    solution:
      "A React Native app with a native ONNX Runtime setup (a config plugin links it and bundles the model on Android and iOS) and a pipeline built for speed: the photo is resized natively before decoding, the model loads in the background at launch, and the sclera mask is only computed inside detected boxes. The eye model is being trained on a new dataset; until it's calibrated the app shows no result at all, never a guess.",
    features: [
      "On-device eye-photo screening with ONNX Runtime, no internet needed",
      "Fast pipeline: native resize, background model warm-up, box-limited mask building",
      "Case records for every baby: screenings with photos, referrals and dated notes",
      "Referrals tracked Sent → Seen → Completed, with who updated them",
      "Roles for parents, health workers and admins, with user switching on shared clinic phones",
      "\"Needs attention\" home: urgent referrals, unreferred results, due follow-ups",
      "Follow-up reminders and shareable PDF case reports",
      "Model contract plus export, calibration and check scripts for the new model",
      "29 Jest tests covering the pipeline maths, rules and user flows",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "ONNX Runtime", "YOLOv8", "On-device ML", "Jest", "Python"],
    categories: ["mobile", "ai"],
    status: "in-development",
    color: "#F59E0B",
    colorTo: "#10B981",
    icon: "/projects/cribdoc/icon.svg",
    screenshots: [
      "/projects/cribdoc/screen-1-home.webp",
      "/projects/cribdoc/screen-2-scan-guide.webp",
      "/projects/cribdoc/screen-3-baby.webp",
      "/projects/cribdoc/screen-4-referral.webp",
      "/projects/cribdoc/screen-5-babies.webp",
      "/projects/cribdoc/screen-6-team.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/cribdoc-v1.0.0/CribDoc-1.0.0.apk", github: "https://github.com/tejHacks/cribdoc-mobile" },
    competitions: [{ name: "USPF Changemaker" }, { name: "GenHacks (Devpost)" }],
  },
  {
    slug: "ajo",
    name: "Ajo",
    eyebrow: "Flutter · Laravel · Fintech",
    tagline: "Run your ajo without the notebook.",
    overview:
      "Ajo keeps rotating savings groups (ajo / esusu) honest and simple. Set the contribution, the frequency and the payout order, and Ajo shows whose turn it is to collect, how much is in the pot, who has paid and who still owes, with a ledger you can share to the group chat. It works fully offline, and signing in backs every group up to a Laravel API so it follows you to another phone.",
    problem:
      "Millions of people save through ajo, but most groups still run on a notebook and memory. Disputes start when nobody is sure who paid, or whose turn it is, and a lost phone means a lost ledger.",
    solution:
      "A Flutter app that saves on the phone first, with a Laravel 13 API behind it (Sanctum tokens, groups, members in payout order, contributions, payouts and a computed schedule). Changes made offline wait in a queue that survives restarts; when the phone is back online, each group syncs with last-write-wins on updatedAt, and the API answers 409 with its copy when it already has a newer one. Users only ever see their own groups. 27 app tests, 20 API tests, and an end-to-end test that runs the real app on a simulator against the live API.",
    features: [
      "Weekly or monthly groups with a clear payout order",
      "Whose turn it is, the pot, and who still owes",
      "Tick off payments and mark each pot as collected",
      "Full schedule of every collection date",
      "Share the ledger to WhatsApp in one tap",
      "Optional sign-in: backup and sync to a Laravel API, with an offline queue",
      "Laravel 13 API with Sanctum auth, 20 feature tests",
    ],
    tech: ["Flutter", "Dart", "Laravel", "Sanctum", "SQLite", "REST API", "shared_preferences"],
    categories: ["mobile"],
    status: "in-development",
    icon: "/projects/ajo/icon.svg",
    color: "#16A34A",
    colorTo: "#14532D",
    screenshots: [
      "/projects/ajo/screen-1-groups.webp",
      "/projects/ajo/screen-2-group.webp",
      "/projects/ajo/screen-5-account-sync.webp",
      "/projects/ajo/screen-6-sign-in.webp",
      "/projects/ajo/screen-3-new-group.webp",
      "/projects/ajo/screen-4-onboarding.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/ajo-v1.0.0/Ajo-1.0.0.apk", github: "https://github.com/tejHacks/ajo-app" },
  },
  {
    slug: "stackpost",
    name: "Stackpost",
    eyebrow: "React Native · Expo · Publishing",
    tagline: "Write once, post everywhere: your blog, dev.to, Hashnode and Medium.",
    overview:
      "Stackpost is a personal publishing app. Draft posts in Markdown on your phone, publish them to your own blog, and cross-post to dev.to, Hashnode and Medium, with every copy pointing back to your blog as the original.",
    problem:
      "Developers who write end up copying the same post into four editors, fixing formatting in each, and losing search credit to the copies because the canonical link is missing.",
    solution:
      "Drafts live on the phone, so writing works offline. Publishing is one deliberate step: the blog goes first through the GitHub API (a commit to content/posts that GitHub Pages rebuilds), and its URL becomes the canonical link sent to dev.to (REST), Hashnode (GraphQL) and Medium (its API, or an Import flow now that Medium has closed new tokens). Re-publishing the blog updates the same post. Tokens are stored in the iOS Keychain or Android Keystore and each is only sent to its own service.",
    features: [
      "Markdown editor with tags and word count, saved offline",
      "Blog publishing through the GitHub API to GitHub Pages",
      "Cross-posting to dev.to and Hashnode with the canonical URL set",
      "Medium via API token or the Import-a-story flow",
      "Per-post status: where it is live, with links",
      "Tokens in the secure keychain, never backed up",
      "25 tests that check the exact request sent to every platform",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "GitHub API", "GraphQL", "expo-secure-store", "Jest"],
    categories: ["mobile", "tools"],
    status: "in-development",
    color: "#0F766E",
    colorTo: "#115E59",
    icon: "/projects/stackpost/icon.webp",
    screenshots: [
      "/projects/stackpost/stackpost-01-posts.webp",
      "/projects/stackpost/stackpost-02-post.webp",
      "/projects/stackpost/stackpost-03-compose.webp",
      "/projects/stackpost/stackpost-04-accounts.webp",
    ],
    links: { github: "https://github.com/tejHacks/stackpost-mobile" },
  },
  {
    slug: "shelldeck",
    name: "ShellDeck",
    eyebrow: "React Native · Developer tool",
    tagline: "Every Linux and shell command you keep forgetting, offline and instant.",
    overview:
      "A fast, offline command cheatsheet for Linux, bash, zsh, fish and csh. It has 476 commands and 840 copy-ready examples, with instant search, shell filters and a Compare tab that shows how each shell does the same job. It uses a dark terminal theme by default, with a light mode.",
    problem:
      "I kept going back to the same commands: tar flags, find, chmod, and how to set PATH in fish instead of bash. Man pages are long and web searches need a connection. I wanted one place on my phone that answers \"how do I do this in my shell?\" in a second. Building it was also how I went deep on React Native and Expo performance.",
    solution:
      "Commands live in a compact plain-text format, one sheet per shell, and are parsed once at startup into objects with pre-lowercased search fields. Search is a single ranked scan: name matches score above description matches. The list uses fixed-height rows, memoised rows and useDeferredValue, so typing stays smooth. Loading and indexing everything takes about 1 ms, and an average search takes 0.075 ms. A speed test in the app lets anyone check this on their own phone.",
    features: [
      "476 commands and 840 copy-ready examples across Linux, bash, zsh, fish and csh",
      "Instant ranked search: \"disk space\" finds df and du",
      "Filter by shell and category",
      "Copy any example with one tap",
      "Warnings on commands that can delete data (rm -rf, dd, mkfs)",
      "Compare tab: 34 everyday tasks in four shells",
      "Saved and recent commands, fully offline",
      "Dark terminal theme with light mode",
      "19 tests: data checks, search speed and app flows",
      "GitHub Actions CI on every push and pull request: typecheck, lint, tests and Expo Doctor",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "Expo Router", "AsyncStorage", "Jest", "GitHub Actions"],
    categories: ["mobile", "education", "tools"],
    status: "live",
    icon: "/projects/shelldeck/icon.webp",
    color: "#4ADE80",
    colorTo: "#0B0E11",
    screenshots: [
      "/projects/shelldeck/screen-1-commands.webp",
      "/projects/shelldeck/screen-2-search.webp",
      "/projects/shelldeck/screen-3-command.webp",
      "/projects/shelldeck/screen-4-careful.webp",
      "/projects/shelldeck/screen-5-fish.webp",
      "/projects/shelldeck/screen-6-compare.webp",
      "/projects/shelldeck/screen-7-speed.webp",
      "/projects/shelldeck/screen-8-zsh.webp",
      "/projects/shelldeck/screen-9-light.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/shelldeck-v1.0.0/ShellDeck-1.0.0.apk", github: "https://github.com/tejHacks/shelldeck" },
  },
  {
    slug: "shipkit",
    name: "ShipKit",
    eyebrow: "TypeScript CLI · Developer tool",
    tagline: "Ship Expo apps to the stores without the busywork.",
    overview:
      "A command-line tool for the boring parts of a release. It checks an Expo app's config for the things Apple and Google reject, writes release notes from git history, turns raw screenshots into store-ready images, and shows the EAS build status of every app you own in one table.",
    problem:
      "I ship a lot of Expo apps, and every release repeated the same chores: write store notes by hand, resize and caption screenshots, open each project on expo.dev to see which builds failed, and find out about a bad bundle ID or a vague permission prompt only when a store rejected the upload.",
    solution:
      "A Node CLI in TypeScript with one runtime dependency, sharp. Each command keeps its logic in pure functions (config and facts in, findings out), so every store rule and every notes rule is unit-tested without disk, git or network. The build dashboard reads `eas build:list --json` from up to four projects at a time. Running it on my own 14 apps found real problems: build numbers that would have collided on the second upload, tablet support that would have required iPad screenshots, and a false alarm in its own icon check that I then fixed by reading how Expo's prebuild flattens iOS icons.",
    features: [
      "check: bundle IDs, icon size and transparency, build numbers, iOS purpose strings, Play-restricted permissions, iPad and version bumps",
      "notes: New, Improved and Fixed sections from Conventional Commits or plain English, cut to the 500-character Play limit at whole bullets",
      "frame: captioned store screenshots at App Store and Play sizes, with no alpha channel",
      "builds: latest build, average build time and success rate for every app in a folder",
      "Exits with code 1 on errors, so it can block a bad release in CI",
      "25 tests with node:test, CI on Node 22 and 24",
    ],
    tech: ["TypeScript", "Node.js", "sharp", "EAS CLI", "node:test", "GitHub Actions"],
    categories: ["tools"],
    status: "beta",
    icon: "/projects/shipkit/icon.webp",
    color: "#4ADE80",
    colorTo: "#14532D",
    screenshots: [
      "/projects/shipkit/screen-1-check.webp",
      "/projects/shipkit/screen-2-builds.webp",
      "/projects/shipkit/screen-3-notes.webp",
      "/projects/shipkit/screen-4-frame.webp",
    ],
    links: { github: "https://github.com/tejHacks/shipkit" },
  },
  {
    slug: "periodica",
    name: "Periodica",
    eyebrow: "Game · Education · Chemistry",
    tagline: "The periodic table, as a game.",
    overview:
      "A quick-fire game for learning the elements. Rounds of 10 questions against the clock, with lives, streaks and stars, and a signature twist: tap where an element goes on a blank periodic table. Six levels open the table row by row, and every right answer adds an element to your collection.",
    problem:
      "Most people memorise the periodic table for an exam and forget it. Flashcards are dull, and few games test where elements actually sit on the table.",
    solution:
      "All 118 elements with families and states, with period, group and grid position derived from the atomic number and checked by tests. Pure, seeded game logic (rounds, look-alike options, scoring, stars, unlocks) behind a dark lab-bench UI with a live table, an Explorer collection and element cards.",
    features: [
      "Five question types, including Place it on a blank table",
      "12-second timer, 3 lives, streak multiplier and 3-star ratings",
      "Six levels from Hydrogen–Neon to all 118 elements",
      "Explorer: your table fills in as you discover elements",
      "Element cards with family, period, group and state",
      "19 tests: data accuracy, rules and real play-throughs",
    ],
    tech: ["React Native", "Expo SDK 58", "TypeScript", "Expo Router", "Jest"],
    categories: ["games", "education"],
    status: "in-development",
    icon: "/projects/periodica/icon.webp",
    color: "#22D3EE",
    colorTo: "#748FFC",
    screenshots: [
      "/projects/periodica/screen-1-levels.webp",
      "/projects/periodica/screen-2-correct.webp",
      "/projects/periodica/screen-3-place-it.webp",
      "/projects/periodica/screen-4-explorer.webp",
      "/projects/periodica/screen-5-element.webp",
      "/projects/periodica/screen-6-onboarding.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/periodica-v1.0.0/Periodica-1.0.0.apk", github: "https://github.com/tejHacks/periodica" },
  },
  {
    slug: "narrow-way",
    name: "Narrow Way",
    eyebrow: "Game · Faith · Flutter",
    tagline: "An endless runner through the Bible.",
    overview:
      "Run the road from the Garden of Eden to the Sea of Galilee as any of 34 runners, from Adam to Paul and all twelve apostles, each with a power of their own. Noah calls animals to clear the road, Moses parts the sea, Elijah flies a chariot of fire, David's sling drops Goliath. Trip, and Pharaoh's army comes after you.",
    problem:
      "Faith games are usually quizzes or slow puzzles. Young people play fast runners every day, and none of them tell these stories.",
    solution:
      "A pseudo-3D runner drawn entirely in code with Flutter's CustomPainter: six lands with their own skies, landmarks and obstacles, walls of water through the Red Sea, a Goliath boss who throws spears down warned lanes, and roadside helpers like Abraham, who gives you a lift on his camel. Every sound and the Hijaz-mode music loop are synthesised by a script, with no samples. The game rules are pure Dart with 28 tests, including an autopilot that plays thousands of cubits to check that no row of obstacles is impossible.",
    features: [
      "34 playable runners, Adam to Paul, each with a unique power",
      "Pharaoh's army chases you after a stumble; Goliath boss fight",
      "Gifts: Hand of God, Chariot of God, Sword of Truth, Wings of the Spirit",
      "Helpers on the road, side quests, six lands, manna to unlock runners",
      "All art drawn in code; all sound and music generated from scratch",
      "Guided first run, haptics, saved progress",
    ],
    tech: ["Flutter", "Dart", "CustomPainter", "audioplayers", "Python (sound synthesis)", "flutter_test"],
    categories: ["games", "faith", "mobile"],
    status: "in-development",
    icon: "/projects/narrow-way/icon.webp",
    color: "#5B2C83",
    colorTo: "#F2C94C",
    screenshots: [
      "/projects/narrow-way/screen-03-goliath.webp",
      "/projects/narrow-way/screen-02-red-sea.webp",
      "/projects/narrow-way/screen-04-army.webp",
      "/projects/narrow-way/screen-05-camel.webp",
      "/projects/narrow-way/screen-06-lions.webp",
      "/projects/narrow-way/screen-07-wings.webp",
      "/projects/narrow-way/screen-08-animals.webp",
      "/projects/narrow-way/screen-09-hall.webp",
      "/projects/narrow-way/screen-01-home.webp",
      "/projects/narrow-way/screen-10-rise.webp",
    ],
    links: { github: "https://github.com/tejHacks/narrow-way" },
  },
  {
    slug: "psalm",
    name: "Psalm",
    eyebrow: "SwiftUI · WidgetKit · iOS",
    tagline: "A psalm for today, on your Home and Lock Screen.",
    overview:
      "My first native iOS app. All 150 Psalms (King James Version) in a clean reader, with one verse each day that is the same on every screen and in every widget and changes at midnight. Search any psalm, browse by theme, save any verse and share it. Small and Lock Screen widgets keep the day's verse in view, and 10 colour themes let you make it yours.",
    problem:
      "Scripture apps are often heavy. Sometimes you just want one verse for the day, right where you look most: your Home and Lock Screen. And when you want more, the whole book of Psalms should be one tap away.",
    solution:
      "SwiftUI with the Observation framework, a WidgetKit extension with small, medium and Lock Screen families, and a shared library of all 150 Psalms (2,461 verses) so the app and widget always agree. Ten colour palettes are passed through the SwiftUI environment, and a test checks every one meets WCAG AA contrast. The Xcode project is generated with XcodeGen and covered by XCTest.",
    features: [
      "All 150 Psalms in a searchable reader",
      "Verse of the day, refreshing at midnight",
      "Home Screen and Lock Screen widgets",
      "10 colour themes, each tested for WCAG AA contrast in light and dark mode",
      "Browse by theme: peace, strength, trust, praise, morning, rest",
      "Save any verse and share it",
      "3-page onboarding",
      "12 XCTest tests",
    ],
    tech: ["Swift", "SwiftUI", "WidgetKit", "XcodeGen", "XCTest"],
    categories: ["mobile", "faith"],
    status: "in-development",
    icon: "/projects/psalm/icon.webp",
    color: "#1C1F42",
    colorTo: "#DBA63D",
    screenshots: [
      "/projects/psalm/screen-1-today.webp",
      "/projects/psalm/screen-2-themes.webp",
      "/projects/psalm/screen-3-saved.webp",
      "/projects/psalm/screen-4-today-dark.webp",
      "/projects/psalm/screen-5-onboarding.webp",
    ],
    links: { github: "https://github.com/tejHacks/psalm" },
  },
  {
    slug: "kudi",
    name: "Kudi",
    eyebrow: "Flutter · Personal finance",
    tagline: "Your bank alerts, turned into a budget.",
    overview:
      "A private money tracker for Nigeria. Kudi reads the debit and credit alerts you already get from your bank (or lets you paste one), turns them into transactions, sorts them into categories like food, transport, airtime and bills, and shows where your money went this month against your budgets.",
    problem:
      "Most budgeting apps want your bank login or make you type every expense. Nigerian banks already send an SMS for every transaction, but nothing turns those alerts into a picture of your spending.",
    solution:
      "A Flutter app with a format-agnostic alert parser (direction, amount, balance and description from any bank's wording), keyword categorisation, de-duplication, monthly summaries and per-category budgets. Android imports the SMS inbox on the phone; everything stays on-device.",
    features: [
      "Parses alerts from GTBank, Access, Zenith, UBA, OPay, Kuda and more",
      "Android SMS import on the phone; paste an alert on any device",
      "Automatic categories you can correct with a tap",
      "Monthly spend, income and net; budgets per category",
      "No bank login, no account, no server",
      "16 tests including real alert formats",
    ],
    tech: ["Flutter", "Dart", "shared_preferences", "SMS inbox", "flutter_test"],
    categories: ["mobile"],
    status: "in-development",
    icon: "/projects/kudi/icon.webp",
    color: "#1E3A8A",
    colorTo: "#F59E0B",
    screenshots: [
      "/projects/kudi/screen-1-home.webp",
      "/projects/kudi/screen-2-home-recent.webp",
      "/projects/kudi/screen-3-activity.webp",
      "/projects/kudi/screen-4-budgets.webp",
      "/projects/kudi/screen-5-add.webp",
      "/projects/kudi/screen-6-onboarding.webp",
    ],
    links: { apk: "https://github.com/tejHacks/apps/releases/download/kudi-v1.0.0/Kudi-1.0.0.apk", github: "https://github.com/tejHacks/kudi" },
  },
  {
    slug: "splitit",
    name: "SplitIt",
    eyebrow: "Fintech · Payments · Group Buying",
    tagline: "Group buying for the market run, with the money held safely until everyone has paid.",
    overview:
      "One person organises a bag of rice, a basket of tomatoes or a tin of oil, and shares a code or QR. Everyone tops up their SplitIt wallet through Paystack (card, bank transfer or USSD) and pays their share into the basket. The money is held in the basket until everyone has paid. Then the organiser collects it and withdraws to their bank. If they cancel, everyone is refunded automatically.",
    problem:
      "Group purchases get messy when one person has to work out everyone's share, chase payments and keep track of who has paid, and nobody wants to send money before they know the others will.",
    solution:
      "An Expo app and a Node/TypeScript API on Postgres. Every amount is whole kobo and every balance change writes a ledger row with a unique reference, so a payment can never count twice. Paystack payments are confirmed on the server and through signed webhooks, withdrawals use Paystack transfers and are reversed if the bank rejects them, and 29 tests cover races, retries and refunds.",
    features: [
      "Wallet top-ups through Paystack, with the fee shown before you pay",
      "Baskets hold the money until everyone has paid, then the organiser collects",
      "Automatic refunds when a basket is cancelled",
      "Join by code or by scanning a QR; share to WhatsApp",
      "Withdraw to any Nigerian bank, with the account name looked up",
      "Ledger with unique references; webhooks verified with HMAC",
      "Receipt-style design in light and dark mode",
    ],
    tech: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "PostgreSQL", "Paystack", "QR Codes"],
    categories: ["mobile"],
    status: "beta",
    icon: "/projects/splitit/icon.webp",
    color: "#0B5D46",
    screenshots: ["/projects/splitit/home.webp"],
    links: { github: "https://github.com/tejHacks/splitit-mobile" },
  },
];

/* ---------------------------------------------------------------- helpers */

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
const pick = (...slugs: string[]) => slugs.map((s) => getProject(s)).filter((p): p is Project => Boolean(p));

/** The ten mobile apps shown first, on the home-page phone and the Projects page. */
export const bestApps = pick("lumicare", "hagah", "kairos", "momo", "seizeup", "bao", "quanta", "9tofit", "bizdesk", "sixdots");

/** Mac and web work, shown as windows instead of phones. */
export const desktopWork = pick("cleanup", "rustic", "favourite-books-world", "laravel-api-lab", "speaker-diarization");

/** Everything else, as a plain list. */
export const otherWork = projects.filter((p) => !bestApps.includes(p) && !desktopWork.includes(p));

/** Projects that list a given technology, used for "shipped with this" hints. */
export function projectsUsing(tech: string) {
  const needle = tech.toLowerCase();
  return projects.filter((p) => p.tech.some((t) => t.toLowerCase().includes(needle)));
}
