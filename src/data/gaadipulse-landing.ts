export const gaadiPulseFeatures = [
  {
    number: "01",
    title: "Your garage, in one view",
    description:
      "Keep cars, bikes and work vehicles together. Give each vehicle its own fuel type, meter mode, timezone and records.",
    image: "/projects/gaadipulse/hero-editorial.webp",
    alt: "Concept artwork showing a range of vehicles in one garage",
    tag: "GARAGE",
  },
  {
    number: "02",
    title: "Fuel entries that add up",
    description:
      "Record full or partial fills, quantity, price and payment details. Mileage appears only when valid full-to-full readings support it.",
    image: "/projects/gaadipulse/energy-editorial.webp",
    alt: "Concept artwork of fuel and electric charging stations",
    tag: "FUEL & CHARGING",
  },
  {
    number: "03",
    title: "Track the cost of keeping moving",
    description:
      "Log service, repairs, insurance, EMI, tolls and everyday vehicle expenses. Separate operating costs from cash outflow.",
    image: "/projects/gaadipulse/expenses-editorial.webp",
    alt: "Concept artwork of vehicles and service expense materials",
    tag: "EXPENSES",
  },
  {
    number: "04",
    title: "Share a vehicle with your team",
    description:
      "Owners can grant vehicle-specific access to Pilots. Permissions determine which records and actions each member can use.",
    image: "/projects/gaadipulse/collaboration-editorial.webp",
    alt: "Concept artwork of an owner and driver sharing vehicle responsibilities",
    tag: "OWNER + PILOT",
  },
  {
    number: "05",
    title: "See the records behind the numbers",
    description:
      "Review vehicle activity and available reports. Measured meter intervals stay distinct from estimates, so totals don’t pretend to be more precise than the data.",
    image: "/projects/gaadipulse/insights-editorial.webp",
    alt: "Concept artwork of vehicle records and trends",
    tag: "REPORTS",
  },
  {
    number: "06",
    title: "Keep important dates in sight",
    description:
      "Keep document details and expiry dates together, then set reminders around dates or recorded meter readings.",
    image: "/projects/gaadipulse/hero-editorial.webp",
    alt: "Concept artwork of vehicles managed together",
    tag: "DOCUMENTS & REMINDERS",
  },
] as const;

export const gaadiPulseCapabilities = [
  {
    icon: "garage",
    title: "Multi-vehicle garage",
    description:
      "Keep each supported vehicle's profile, fuel type, meter mode and history together.",
  },
  {
    icon: "energy",
    title: "Fuel & charging",
    description: "Record full or partial fills and charging entries with quantity, cost and dates.",
  },
  {
    icon: "expenses",
    title: "Vehicle expenses",
    description: "Organize service, repairs, insurance, tolls and other non-fuel costs.",
  },
  {
    icon: "meter",
    title: "Meter readings",
    description: "Keep truthful kilometre or operating-hour observations and their dates.",
  },
  {
    icon: "access",
    title: "Owner & Pilot access",
    description: "Give people vehicle-level permissions that fit their responsibilities.",
  },
  {
    icon: "insights",
    title: "Insights & comparison",
    description: "Explore recorded spending, trends and permitted vehicle comparisons.",
  },
  {
    icon: "reports",
    title: "PDF & CSV reports",
    description: "Share a readable summary or work with an exact financial ledger.",
  },
  {
    icon: "service",
    title: "Maintenance costs",
    description: "Review service and repair expenses in the context of the vehicle.",
  },
  {
    icon: "reminders",
    title: "Documents & reminders",
    description: "Keep expiry details and date- or meter-based reminders in view.",
  },
  {
    icon: "notifications",
    title: "Notification centre",
    description: "See account notifications, unread counts and relevant record links.",
  },
  {
    icon: "language",
    title: "English & Hindi",
    description: "Use the app in either language with light, dark or system appearance.",
  },
  {
    icon: "help",
    title: "Help & account tools",
    description: "Find answers, send feedback, manage preferences and account controls.",
  },
] as const;

export const gaadiPulseInsightHighlights = [
  {
    icon: "chart",
    tone: "blue",
    title: "Spending with context",
    description:
      "Explore recorded fuel and expense totals by period, category, vehicle and currency.",
  },
  {
    icon: "filter",
    tone: "teal",
    title: "Filters that stay useful",
    description:
      "Move from an overview to a detailed chart while keeping the selected vehicle and dates.",
  },
  {
    icon: "compare",
    tone: "violet",
    title: "Vehicle comparison",
    description:
      "Compare permitted records across accessible vehicles without mixing unlike units or currencies.",
  },
  {
    icon: "signal",
    tone: "amber",
    title: "Meaningful observations",
    description:
      "Spot changes in recorded spending and fuel prices, with the underlying history close at hand.",
  },
] as const;

export const gaadiPulseSectionCopy = {
  insights: {
    eyebrow: "FROM RECORDS TO CLARITY",
    titleStart: "Insights that make",
    titleAccent: "every entry count.",
    description:
      "Start with a clear overview, explore fuel and expense charts, then open the details behind a change. GaadiPulse keeps each vehicle, currency and measurement unit in its proper context.",
    imageCaption:
      "Concept illustration of vehicle records and trends. Product charts use recorded app data.",
  },
  reports: {
    eyebrow: "READY WHEN YOU NEED THE DETAILS",
    titleStart: "From daily records to",
    titleAccent: "shareable reports.",
    description:
      "Choose a vehicle and period, review the record count and currency totals, then generate the format that fits the task.",
    note: "Reports recheck vehicle access before sharing and preserve exact transaction amounts.",
  },
  technology: {
    eyebrow: "ENGINEERED FOR TRUSTED RECORDS",
    titleStart: "A practical mobile stack,",
    titleAccent: "built with clear boundaries.",
    description:
      "The Android app, authenticated backend and versioned delivery workflow each have a defined role. That makes the product easier to operate, extend and evaluate.",
  },
  future: {
    eyebrow: "THE ROAD AHEAD",
    titleStart: "More useful insight,",
    titleAccent: "more ways to grow.",
    description:
      "The current app is a vehicle record and reporting foundation. These are product opportunities for future releases, subject to customer demand, data quality and privacy review.",
  },
  business: {
    eyebrow: "BUSINESS OPPORTUNITIES",
    title: "Several paths to a sustainable product",
    description:
      "Potential revenue models can be evaluated without changing the app's core purpose: make vehicle records useful. Pricing, billing and ads would be designed and validated before launch.",
  },
} as const;

export const gaadiPulseReportFormats = [
  {
    icon: "pdf",
    tone: "orange",
    label: "PDF summary",
    purpose: "A clean vehicle and period overview to share or print.",
    details:
      "Record counts, fuel and expense spend, actual categories and totals separated by currency.",
  },
  {
    icon: "csv",
    tone: "green",
    label: "CSV ledger",
    purpose: "A transaction table ready for sorting and filtering in a spreadsheet.",
    details:
      "One permitted fuel or expense entry per row, with exact recorded amounts and useful details.",
  },
] as const;

export const gaadiPulseTechnology = [
  {
    icon: "mobile",
    tone: "green",
    title: "Mobile experience",
    stack: "React Native · Expo · Expo Router · TypeScript",
    detail: "One Android-first app with routed screens, reusable UI and English/Hindi catalogs.",
  },
  {
    icon: "database",
    tone: "blue",
    title: "Data and identity",
    stack: "Supabase Auth · PostgreSQL · Edge Functions",
    detail: "Signed-in vehicle records, versioned database migrations and server-side jobs.",
  },
  {
    icon: "shield",
    tone: "violet",
    title: "Controlled access",
    stack: "Row-level security · SQL RPCs · SecureStore",
    detail: "Per-vehicle Owner/Pilot permissions, guarded writes and protected device sessions.",
  },
  {
    icon: "code",
    tone: "teal",
    title: "Reliable interaction",
    stack: "TanStack Query · Zustand · React Hook Form · Zod",
    detail: "Scoped data refresh, local UI state and validated entry flows.",
  },
  {
    icon: "chart",
    tone: "orange",
    title: "Insights and sharing",
    stack: "SVG charts · Expo Print · FileSystem · Sharing",
    detail: "Visual summaries and on-demand PDF or CSV reports.",
  },
  {
    icon: "delivery",
    tone: "amber",
    title: "Engineering delivery",
    stack: "Git · GitHub Actions · Vitest · ESLint · EAS",
    detail: "Versioned code, automated checks and separate app build/update channels.",
  },
] as const;

export const gaadiPulseFutureOpportunities = [
  {
    icon: "insights",
    tone: "blue",
    title: "Deeper fleet intelligence",
    description:
      "Extend period comparisons, cost-per-distance and maintenance trends as recorded data and validation support them.",
  },
  {
    icon: "integration",
    tone: "teal",
    title: "Connected workflows",
    description:
      "Explore private document uploads, business exports and selected accounting or telematics integrations with clear consent.",
  },
  {
    icon: "global",
    tone: "violet",
    title: "Broader reach",
    description:
      "Expand language, country and currency experiences while preserving vehicle-level permissions and accurate reporting.",
  },
] as const;

export const gaadiPulseBusinessOptions = [
  {
    title: "Fleet subscription",
    description: "A possible paid tier for organizations managing more vehicles and teams.",
  },
  {
    title: "Business licensing",
    description: "Custom deployment, training and support for a defined business workflow.",
  },
  {
    title: "Optional advertising",
    description:
      "Explore a carefully placed Google ad-supported option after privacy and user-experience review.",
  },
] as const;

export const gaadiPulseFaq = [
  [
    "What is GaadiPulse?",
    "GaadiPulse is an Android-first vehicle record app for organising a garage, fuel and charging entries, non-fuel expenses, document details, reminders and shared vehicle access.",
  ],
  [
    "Which vehicles can I add?",
    "GaadiPulse supports two-wheelers, three-wheelers, cars, commercial vehicles, agricultural vehicles and heavy machinery, with kilometre and operating-hour meter modes where applicable.",
  ],
  [
    "Can I install it from Google Play?",
    "Yes. GaadiPulse is published on Google Play and available for public download. Use the Google Play button on this page to open its official listing.",
  ],
  [
    "Why is it useful for multiple vehicles?",
    "Each vehicle keeps its own record history, meter mode and permissions. Owners can switch vehicles, compare permitted entries and give Pilots access only where needed.",
  ],
  [
    "What can I learn from Insights?",
    "Explore recorded fuel and expense spending, category trends, compatible vehicle comparisons and document status. Calculated mileage appears only when valid readings support it.",
  ],
  [
    "What can I share from Reports?",
    "Generate a PDF vehicle summary or a CSV fuel and expense ledger. Each export uses only records you are permitted to read and keeps currencies separate.",
  ],
  [
    "How does Owner and Pilot access work?",
    "An Owner grants access for each vehicle and chooses what a Pilot may view or enter. Record and financial permissions are checked by the backend.",
  ],
  [
    "Is GaadiPulse free?",
    "The current app is free to download. Business subscriptions and advertising are ideas for future releases, not features in the app today.",
  ],
  [
    "How do I contact the developer or request account deletion?",
    "Email mahendrapuniya92@gmail.com. For deletion instructions, see the account deletion page linked below.",
  ],
] as const;
