/**
 * Single source of truth for all portfolio projects.
 *
 * To edit: open this file and update the matching project entry.
 * To add: append a new object to the `projects` array below.
 * To remove: delete the matching object.
 *
 * Category convention: `"TopLevel / Detail"` — the filter tabs on
 * `/projects` use the part before " / " (Web, SaaS, Mobile, Android,
 * Full-stack). Keep the top-level segment from that fixed list so the
 * tab grouping stays clean.
 *
 * Images: `thumbnail` and `images` are OPTIONAL. Each entry accepts
 *   - remote URLs (https://...) — domain must be in next.config.ts remotePatterns
 *   - local paths from /public (e.g. "/projects/callnest/hero.png")
 *   - mix of both
 * If a project has no `thumbnail` or empty `images`, the resolver
 * functions below fall back to https://picsum.photos/seed/<id>/<w>/<h>.
 * To swap placeholders for real screenshots: drop files in
 * public/projects/<id>/ and either add `thumbnail: "/projects/<id>/hero.png"`
 * to the project entry, or add `images: ["/projects/<id>/1.png", ...]`.
 *
 * Source-of-truth for full project intelligence:
 *   /home/primathon/Documents/p_projet/PROJECTS.md
 */

export type ProjectStatus = "Live" | "In Development";

export interface ProjectDocLink {
  label: string;
  /** Local file path or full URL (URLs become clickable). */
  path: string;
}

/**
 * A single iteration of a project. Use this when one project has multiple
 * versions in different stacks (e.g. v1 static HTML, v2 Next.js rebuild).
 * The detail page renders all variants as side-by-side cards under a
 * "Versions" section.
 */
export interface ProjectVariant {
  /** Short label, e.g. "v1 — Static HTML/CSS" or "v2 — Next.js". */
  label: string;
  /** One-line variant description. */
  description?: string;
  status?: ProjectStatus;
  year?: string;
  techStack?: string[];
  githubUrl?: string;
  liveUrl?: string;
  highlights?: string[];
}

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  /** Optional. Card-grid overview photo. Falls back to picsum. */
  thumbnail?: string;
  /** Optional. Full-width banner shown at the top of the detail page. Falls back to thumbnail. */
  banner?: string;
  /** Optional. Gallery images on the detail page. Falls back to picsum. */
  images?: string[];
  techStack: string[];
  category: string;
  featured: boolean;
  liveUrl: string;
  githubUrl: string;
  /** Link to the Android app listing. */
  playStoreUrl?: string;
  status: ProjectStatus;
  year: string;
  highlights: string[];

  // Case-study enrichment (all optional)
  role?: string;
  duration?: string;
  problem?: string;
  solution?: string;
  outcome?: string;
  learnings?: string[];
  metrics?: { label: string; value: string }[];

  // Discovery
  tags?: string[];

  // Extra links / docs (rendered as a list on the detail page)
  docs?: ProjectDocLink[];
  videoUrl?: string;
  caseStudyUrl?: string;

  /** Multiple versions of the same project (v1 static, v2 framework rebuild, …). */
  variants?: ProjectVariant[];

  // Source path on local disk (for editor-side reference only)
  sourcePath?: string;

  /** Public privacy policy for projects that are apps. */
  privacyUrl?: string;

  /** When true, force a picsum fallback even if `images`/`thumbnail` is set. */
  forcePlaceholder?: boolean;

  /**
   * Lower number = shown earlier. Projects with a priority appear before
   * everything else (regardless of status). Within the priority list,
   * items are sorted ascending — `priority: 1` is first, then `2`, etc.
   * Leave undefined to opt out of priority ordering (the project is then
   * grouped by status: Live → In Development → other).
   *
   * Set priority on the projects you want pinned to the top of /projects
   * and on the home page (top 4 by default, see `getFeaturedProjects`).
   */
  priority?: number;

  /** Set to false to hide this project from the entire site. Defaults to visible when omitted. */
  visible?: boolean;
}

// ---------- Image resolvers ----------
// All project photos are managed in src/data/project-images.ts.
// Add or update photos there — no changes needed here.

import { projectImages } from "./project-images";

/** Returns the project's brand logo (detail page header), or undefined if none uploaded yet. */
export function getProjectLogo(project: Project): string | undefined {
  return projectImages[project.id]?.logo;
}

/** Returns the project's thumbnail (card grid), or undefined if none uploaded yet. */
export function getProjectThumbnail(project: Project): string | undefined {
  return projectImages[project.id]?.thumbnail;
}

/** Returns the project's banner (detail page hero). Falls back to thumbnail if no banner set. */
export function getProjectBanner(project: Project): string | undefined {
  const set = projectImages[project.id];
  return set?.banner ?? set?.thumbnail;
}

/** Returns the project's gallery images, or an empty array if none uploaded yet. */
export function getProjectImages(project: Project): string[] {
  return projectImages[project.id]?.gallery ?? [];
}

/** Google Play apps featured on the home page, in the intended display order. */
export function getPlayStoreProjects(): Project[] {
  const order = ["gaadipulse", "callnest", "hindu-calender", "construction-saathi", "formula-nest"];
  return order
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project?.playStoreUrl));
}

export const playStoreDeveloperUrl =
  "https://play.google.com/store/apps/developer?id=Pooniya+Tech+Innovations";

export const projects: Project[] = [
  {
    id: "hindu-calender",
    visible: true,
    priority: 11,
    title: "Hindu Calendar — Panchang",
    shortDescription:
      "An offline Android calendar with city-based Panchang, festivals, notes, reminders, and 12 language options.",
    longDescription:
      "A multilingual Android calendar with Gregorian month and week views, Panchang calculated on the device for a selected city, festival and vrat information, personal notes, reminders, and optional local notifications. It works without an account, GPS, or an online Panchang service.",
    techStack: ["React Native", "Expo Router", "TypeScript", "SQLite", "panchang-ts"],
    category: "App / Android",
    featured: false,
    liveUrl: "#",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pooniya.hinducalendar",
    githubUrl: "https://github.com/mahendra2811/app_panchag",
    status: "Live",
    year: "2026",
    highlights: [
      "Panchang calculations run on the device for the selected city",
      "Calendar, notes, reminders, and optional local notifications",
      "12 language options with English fallback for untranslated details",
      "No account, GPS request, ads, analytics SDK, or Panchang API",
    ],
    tags: ["android", "calendar", "panchang", "offline", "react-native"],
    privacyUrl: "/projects/hindu-calender/privacy",
    sourcePath: "/home/pooniya/Documents/p_project/a_App/7.Panchag-calender",
  },
  {
    id: "callnest",
    priority: 10,
    title: "CallNest — Call-log Lead Pipeline",
    shortDescription: "An Android app that turns inquiry calls into an organised lead pipeline.",
    longDescription:
      "CallNest helps small businesses organise inquiry calls into leads with notes, tags, follow-ups and exports. Its companion website provides product information and downloads.",
    techStack: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Next.js"],
    category: "App / Android",
    featured: false,
    liveUrl: "https://callnest.pooniya.com",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pooniya.callnest",
    githubUrl: "https://github.com/mahendra2811/app_callVault",
    privacyUrl: "/privacy/callnest",
    status: "Live",
    year: "2026",
    highlights: [
      "Call-log based lead management",
      "Notes, tags and follow-up workflow",
      "Excel, CSV and PDF export",
      "Floating call bubble and post-call popup",
    ],
    role: "Solo Developer",
    tags: ["android", "kotlin", "lead-management"],
  },
  {
    id: "construction-saathi",
    title: "Construction Saathi — Site Diary App",
    shortDescription:
      "A Hindi and English site diary for construction teams to track attendance, cash, fuel and progress.",
    longDescription:
      "Construction Saathi brings daily site records together for Indian construction companies. Teams can record attendance, khata, fuel, materials, progress and vehicle activity, while owners review their sites. Company access is set up by the team using an organisation ID.",
    techStack: ["React Native", "Expo", "TypeScript"],
    category: "App / Android",
    featured: false,
    liveUrl: "https://techbuilder.pooniya.com",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pooniya.constructionsaathi",
    githubUrl: "#",
    privacyUrl: "/privacy/construction-saathi",
    status: "Live",
    year: "2026",
    highlights: [
      "Attendance, khata and cash records",
      "Fuel, materials and vehicle logs",
      "Daily progress with photos and Excel reports",
      "Hindi and English with role-based access",
    ],
    tags: ["android", "construction", "site-management", "hindi"],
  },
  {
    id: "formula-nest",
    title: "Formula Nest — Offline Study App",
    shortDescription:
      "An offline formula and revision app for students, currently available on Google Play.",
    longDescription:
      "Formula Nest is an Android study companion built around bundled learning content. Students can browse subjects and formulas, save bookmarks, review material and take tests without an account or backend.",
    techStack: ["React Native", "Expo Router", "TypeScript", "SQLite", "Zustand"],
    category: "App / Android",
    featured: false,
    liveUrl: "#",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pooniya.formulanestapp",
    githubUrl: "https://github.com/mahendra2811/app_formulaNest",
    status: "Live",
    year: "2026",
    highlights: [
      "Offline bundled learning content",
      "Formula sheets, bookmarks and revision",
      "Practice tests and locally saved progress",
      "Subject, chapter and topic browsing",
    ],
    privacyUrl: "/privacy/formulanest",
    tags: ["android", "education", "offline", "formulas"],
  },
  {
    id: "gaadipulse",
    title: "GaadiPulse — Vehicle Management App",
    shortDescription:
      "A live Google Play app for vehicle records, fuel, expenses, reminders and shared access.",
    longDescription:
      "GaadiPulse brings a vehicle garage, fuel and charging records, expenses, reminders, insights, PDF and CSV reports, and per-vehicle Owner/Pilot access together. It is live on Google Play and available for public download.",
    techStack: [
      "React Native",
      "Expo Router",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "TanStack Query",
    ],
    category: "App / Android",
    featured: false,
    liveUrl: "#",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.pooniya.gaadipulse",
    githubUrl: "https://github.com/mahendra2811/gaadiPulse",
    status: "Live",
    year: "2026",
    highlights: [
      "Live on Google Play and available to download",
      "Vehicle garage and fuel/charging records",
      "Expenses, insights and PDF/CSV reports",
      "Per-vehicle Owner/Pilot access",
    ],
    role: "Product design & development",
    problem:
      "Vehicle details, fuel costs and maintenance history often end up scattered across notes and receipts.",
    solution:
      "A focused Android app organises vehicle records around each vehicle, with permissions for people who share the work.",
    outcome: "An integrated app experience for vehicle records, publicly available on Google Play.",
    privacyUrl: "/privacy/gaadipulse",
    tags: ["android", "vehicle-management", "fuel", "supabase"],
  },
  {
    id: "jrh-estates",
    title: "JRH Estates — Real Estate Website",
    shortDescription: "A mobile-first website for residential plot enquiries in Jodhpur.",
    longDescription:
      "A real estate website presenting residential plots in Jodhpur, with responsive layouts, visual property concepts and an enquiry flow that prepares a WhatsApp message. Imagery represents architectural concepts rather than completed infrastructure.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    category: "Web / Real Estate",
    featured: false,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/jrhestates",
    privacyUrl: "/privacy/jrh-estates",
    status: "In Development",
    year: "2026",
    highlights: [
      "Mobile-first responsive design",
      "WhatsApp enquiry flow with validation",
      "Accessible navigation and reduced-motion support",
      "Locally optimised visual assets",
    ],
    tags: ["real-estate", "nextjs", "jodhpur"],
  },

  // j-hunter (visible=false)
  {
    id: "j-hunter",
    visible: false,
    title: "job Hunter — Self-Hosted Job Agent",
    shortDescription:
      "Self-hosted personal job-hunting agent. Scrapes 11 sources, scores with Claude, runs cold-email outreach.",
    longDescription:
      "One-user, one-box automation. FastAPI backend + Celery workers scrape 11 sources (RemoteOK, LinkedIn, Naukri, Wellfound, Twitter, Greenhouse/Lever/Ashby ATS, etc.), Claude analyses + scores each posting, Hunter.io discovers recruiter emails, Gmail SMTP sends outreach, IMAP watches replies — all surfaced through a Next.js 14 dashboard with live SSE updates. Playwright-stealth + per-platform BrowserContexts. 49 pytest tests, Postgres 16 + Redis 7, Alembic migrations.",
    techStack: [
      "FastAPI",
      "async SQLAlchemy 2",
      "Pydantic v2",
      "Celery 5",
      "PostgreSQL 16",
      "Redis 7",
      "Playwright + stealth",
      "Anthropic Claude API",
      "Hunter.io",
      "Gmail SMTP/IMAP",
      "SerpAPI",
      "Next.js 14",
      "TypeScript",
      "Tailwind",
      "shadcn/ui",
      "TanStack Query/Table",
      "@dnd-kit",
      "Recharts",
      "SSE",
      "Alembic",
      "docker-compose",
    ],
    category: "Full-stack / AI Automation",
    featured: true,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/j_hunter",
    status: "In Development",
    year: "2026",
    highlights: [
      "11 scrapers (4 API + 4 ATS + 4 Playwright) with dry_run for CI",
      "Single Chromium with isolated BrowserContext per platform",
      "SSE live feed (/api/stream) — real-time dashboard updates",
      "Claude JSON-mode with parse-or-retry strategy",
      "7-service docker stack: backend / worker / beat / flower / postgres / redis / frontend",
      "49 pytest tests, auto-skip when DB unreachable",
    ],
    role: "Solo Developer",
    duration: "4-prompt build, ongoing since 2026-04",
    problem: "Job hunt is 80% repetitive scraping/cold-email work that LLMs can do.",
    solution: "Pipeline that produces ranked jobs + drafted outreach + reply detection in one box.",
    tags: ["fastapi", "celery", "playwright", "anthropic", "nextjs", "automation", "self-hosted"],
    docs: [
      { label: "Quick start README", path: "J_hunter/jobhunter/README.md" },
      { label: "Architecture deep-dive", path: "J_hunter/jobhunter/PROJECT_BRIEF.md" },
      { label: "Run/build guide", path: "J_hunter/jobhunter/RUN_AND_BUILD_GUIDE.md" },
      { label: "Claude memory", path: "J_hunter/jobhunter/CLAUDE.md" },
      { label: "Setup guides", path: "J_hunter/jobhunter/docs/" },
    ],
    sourcePath: "J_hunter/jobhunter/",
  },

  // invoiceforge (visible=false)
  {
    id: "invoiceforge",
    visible: false,
    title: "InvoiceForge — GST Invoice PWA",
    shortDescription:
      "Offline-first GST invoice generator for Indian businesses. PWA, multi-language.",
    longDescription:
      "Next.js 15 PWA invoice generator. Offline-first with Dexie (IndexedDB) primary + Supabase cloud sync secondary — every operation works offline and syncs when connected. Bulk-importable estimates → invoices, UPI QR generation, PDF export via @react-pdf/renderer, signature canvas, multi-language via next-intl, Sentry crash monitoring, PostHog analytics.",
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript 5.7",
      "Tailwind v4",
      "Zustand",
      "Dexie (IndexedDB)",
      "Supabase",
      "@react-pdf/renderer",
      "next-intl v4",
      "next-pwa",
      "TanStack Query",
      "react-hook-form + zod",
      "@dnd-kit",
      "shadcn/ui",
      "html2canvas",
      "jspdf",
      "qrcode + upiqrcode",
      "react-signature-canvas",
      "Recharts",
      "@vercel/og",
      "Sentry",
      "PostHog",
      "Three.js + R3F",
    ],
    category: "SaaS / PWA",
    featured: true,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/InvoiceGenerator",
    status: "In Development",
    year: "2026",
    highlights: [
      "True offline-first: works fully without network, syncs when online",
      "GST-compliant invoice templates",
      "UPI QR + barcode + signature support",
      "i18n: English / Hindi (next-intl v4)",
      "PWA installable on mobile",
      "3D animated marketing scenes (R3F)",
    ],
    role: "Solo Developer",
    duration: "2026-04 → ongoing",
    problem:
      "Indian SMBs need GST invoices but desktop apps are heavy + cloud-only SaaS fails offline.",
    solution: "Local-first PWA with optional cloud backup; full GST + UPI support.",
    tags: ["nextjs", "pwa", "offline-first", "supabase", "indexeddb", "gst", "india-msme", "i18n"],
    docs: [
      { label: "Quick start", path: "Invoice generator/QUICK_START.md" },
      { label: "Claude memory", path: "Invoice generator/CLAUDE.md" },
      { label: "Seed data guide", path: "Invoice generator/SEED_DATA_README.md" },
      { label: "Supabase DB plan", path: "Invoice generator/supabase/db-plan/README.md" },
      { label: "Internal docs", path: "Invoice generator/docs/" },
    ],
    sourcePath: "Invoice generator/",
  },

  // ai-banner (visible=false)
  {
    id: "ai-banner",
    visible: false,
    title: "AI Banner — Event Poster Generator",
    shortDescription:
      "India-first event-based poster generation platform. 30-second posters for festivals, politics, business.",
    longDescription:
      "Web app that lets users (politicians, small business owners, social workers) generate WhatsApp-ready event posters in 30 seconds. Two-part poster system (main event area + branded bottom banner), dual profile mode (Person + Company), religion-based template feed, 30+ universal banners with auto-color-match. Fabric.js client-side rendering, glassmorphism design, Hindi+English from day 1, browse without login, 5 free downloads/day then watermark.",
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind v4",
      "Fabric.js v6",
      "shadcn/ui",
      "Zustand",
      "TanStack Query",
      "Framer Motion",
      "next-intl",
      "Sonner",
      "react-easy-crop",
      "Supabase",
      "PostHog",
      "Vercel",
    ],
    category: "SaaS / AI",
    featured: true,
    liveUrl: "https://todo-master-ai.vercel.app/",
    githubUrl: "https://github.com/mahendra2811/posterBanao",
    status: "In Development",
    year: "2026",
    highlights: [
      "Two-part poster system (main + 30 universal bottom banners)",
      "Religion-based personalization (6 religions + Universal)",
      "Dual profile mode: Person + Company",
      "Auto color-matching banner from main poster",
      "Real-time Fabric.js canvas preview",
      "5 free downloads/day → watermark gate",
      "Glassmorphism design (Blue + Orange palette)",
      "Built in 3-day Claude-Code autonomous mode",
    ],
    role: "Solo Developer",
    duration: "3-day autonomous build (2026-04)",
    problem:
      "63M+ Indian MSMEs + 3M+ politicians need daily WhatsApp posters; existing apps (Brands.live, Festival Post) are ad-spammy with watermarks.",
    solution:
      "No watermark on basic templates, no ads, browseable without login, religion-aware feed.",
    tags: [
      "nextjs",
      "fabricjs",
      "supabase",
      "i18n",
      "india-market",
      "poster-generator",
      "ai-assembled-templates",
    ],
    docs: [
      { label: "Product blueprint (docx)", path: "PosterBanao/PosterBanao_Product_Blueprint.docx" },
      { label: "Project intelligence", path: "PosterBanao/posterbanao/CLAUDE.md" },
      { label: "AI Banner config", path: "PosterBanao/ai-banner-config/" },
      {
        label: "Component patterns",
        path: "PosterBanao/posterbanao/.claude/rules/component-patterns.md",
      },
    ],
    sourcePath: "PosterBanao/posterbanao/",
  },

  // fixtools (visible=true, priority=4)
  {
    id: "fixtools",
    visible: true,
    priority: 4,
    title: "FixTools — Online Image & PDF Toolkit",
    shortDescription:
      "Privacy-first browser-based PDF/image utilities. Files never leave the device.",
    longDescription:
      "Free PDF + image toolkit where 100% of processing happens client-side (Canvas API + Web Workers). 12 launch tools: image compress/resize/crop/convert/to-PDF, exam photo resizer (20 Indian exam presets), PDF merge/split/compress/rotate/watermark/reorder. SEO-first architecture: every tool = own page at /tools/[slug], JSON-LD, sitemap auto-generated from registry.",
    techStack: [
      "Next.js 15",
      "TypeScript strict",
      "Tailwind v4",
      "shadcn/ui",
      "browser-image-compression",
      "react-easy-crop",
      "pdf-lib",
      "pdfjs-dist",
      "jsPDF",
      "JSZip",
      "file-saver",
      "Framer Motion",
      "next-themes",
      "@imgly/background-removal",
      "html2pdf.js",
      "heic2any",
      "exif-js",
      "qrcode + jsbarcode",
      "Vercel Analytics",
      "Web Workers",
    ],
    category: "Web / Utility",
    featured: true,
    liveUrl: "https://freefixtools.pooniya.com/",
    githubUrl: "https://github.com/mahendra2811/freefixtools",
    privacyUrl: "/privacy/fixtools",
    status: "Live",
    year: "2026",
    highlights: [
      "Zero server, zero API calls — 100% client-side",
      "12 tools at launch (6 image + 6 PDF)",
      "20 Indian exam-photo presets (UPSC, SSC, IBPS, NEET, JEE, etc.)",
      "SEO-first: per-tool meta, JSON-LD WebApplication schema",
      "Web Workers for any processing >100ms",
      "Dark mode default + light toggle",
    ],
    role: "Solo Developer",
    duration: "2026-04",
    problem:
      "Most online image/PDF tools upload your file to a server. Privacy is compromised and processing is slow.",
    solution: "100% in-browser processing using Canvas + Web Workers + pdf-lib.",
    tags: [
      "nextjs",
      "client-side",
      "privacy",
      "pdf-tools",
      "image-tools",
      "exam-photo",
      "india-students",
      "seo",
    ],
    docs: [
      { label: "Project intelligence", path: "ImagePdf-master/imagepdf-project/CLAUDE.md" },
      { label: "Code style", path: "ImagePdf-master/imagepdf-project/.claude/rules/code-style.md" },
      {
        label: "Component patterns",
        path: "ImagePdf-master/imagepdf-project/.claude/rules/component-patterns.md",
      },
      {
        label: "SEO conventions",
        path: "ImagePdf-master/imagepdf-project/.claude/rules/seo-conventions.md",
      },
    ],
    sourcePath: "ImagePdf-master/imagepdf-project/",
  },

  // ddws-safari (visible=true)
  {
    id: "ddws-safari",
    visible: true,
    title: "DDWS — Desert Wildlife Safari",
    shortDescription: "Booking & info site for Desert Wildlife Safari (Sharvan ji client).",
    longDescription:
      "Next.js marketing/booking site for DDWS — wildlife safari business in the Thar desert. Replaced 'Wildlife Sanctuary' branding with 'Wildlife Safari' across the codebase, integrated team member profiles + contact forms.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind",
      "shadcn/ui",
      "Framer Motion",
      "react-hook-form + zod",
      "axios",
      "lucide-react",
    ],
    category: "Web / Tourism",
    featured: false,
    liveUrl: "https://radhe-shyam.vercel.app/",
    githubUrl: "https://github.com/mahendra2811/ddws_next",
    status: "Live",
    year: "2025",
    highlights: [
      "Brand refactor: Sanctuary → Safari project-wide",
      "Team member profiles",
      "Contact + booking forms with zod validation",
      "Wildlife gallery with optimized images",
    ],
    role: "Freelance Developer (client: Sharvan)",
    duration: "2025",
    tags: ["nextjs", "tourism", "freelance", "wildlife"],
    docs: [{ label: "README", path: "c_sharvan_ji/ddws/README.md" }],
    sourcePath: "c_sharvan_ji/ddws/",
  },

  // tdp (visible=false)
  {
    id: "tdp",
    visible: false,
    title: "Thar Desert Photography — Premium Tourism Site",
    shortDescription:
      "Premium photography & desert tourism site for thardesertphotography.com. Three iterations: original static site, full-stack admin attempt, and Sanity-CMS Next.js rebuild.",
    longDescription:
      "Long-running freelance project for Sharvan-ji's Thar Desert Photography brand. The original static HTML/CSS site (v1) is currently live in production at thardesertphotography.com. A full-stack v2 was attempted with a Node/Express+MongoDB backend and admin CMS for booking/lead/join-team forms and a planned blog editor. The current build (v3) is a Next.js + Sanity CMS rebuild with Three.js/R3F 3D scenes, GSAP, react-leaflet maps, lightbox gallery, next-intl i18n, Resend email, and Supabase auth. See the Versions section for tech and repos per variant.",
    category: "Web / Tourism",
    featured: false,
    liveUrl: "https://thardesertphotography.in",
    githubUrl: "https://github.com/mahendra2811/Thar_desert_photography",
    status: "In Development",
    year: "2026",
    techStack: [
      // v3 — current rebuild
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Sanity CMS",
      "Three.js + R3F + drei + postprocessing",
      "GSAP",
      "Framer Motion",
      "react-leaflet",
      "next-intl",
      "Supabase",
      "Resend",
      "react-hook-form + zod",
      "Google Maps",
      "yet-another-react-lightbox",
      // v2 — full-stack attempt
      "Express",
      "MongoDB (Mongoose)",
      "Firebase",
      "JWT",
      "bcrypt",
      "Nodemailer",
      "shadcn/ui",
      // v1 — static
      "HTML5",
      "CSS3",
      "Vanilla JS",
      "@vercel/analytics",
    ],
    highlights: [
      "Three-version evolution: static → full-stack admin → Sanity-CMS Next.js",
      "v1 still serving production traffic at thardesertphotography.com",
      "v3 features 3D scenes with GPU detection fallback + lightbox gallery",
      "v3 supports i18n via next-intl and Sanity-driven content",
      "v2 explored admin-managed dynamic redirects + 3 form pipelines",
    ],
    role: "Freelance Developer (client: Sharvan-ji / TDP)",
    duration: "2025 → 2026 (ongoing)",
    tags: [
      "nextjs",
      "sanity",
      "threejs",
      "photography",
      "tourism",
      "i18n",
      "html-css",
      "fullstack",
      "mongodb",
      "freelance",
      "rebuild",
    ],
    variants: [
      {
        label: "v3 — Next.js + Sanity CMS rebuild",
        description: "Current build. 3D scenes, GSAP, Sanity CMS, i18n, lightbox.",
        status: "In Development",
        year: "2026",
        techStack: [
          "Next.js",
          "TypeScript",
          "Tailwind",
          "Sanity CMS",
          "Three.js + R3F",
          "GSAP",
          "Framer Motion",
          "react-leaflet",
          "next-intl",
          "Supabase",
          "Resend",
          "yet-another-react-lightbox",
          "detect-gpu",
        ],
        githubUrl: "#",
        liveUrl: "#",
        highlights: [
          "Sanity CMS-driven content",
          "3D scenes with GPU detection fallback",
          "i18n via next-intl",
          "Leaflet maps for tour destinations",
          "Lightbox photo gallery",
        ],
      },
      {
        label: "v2 — Full-stack (Next.js + Node + MongoDB)",
        description:
          "Mid attempt with admin CMS. Two-repo split (frontend + Express backend), JWT auth, 3 form pipelines, planned blog editor with media embeds.",
        status: "In Development",
        year: "2025",
        techStack: [
          "Next.js",
          "TypeScript",
          "Tailwind",
          "shadcn/ui",
          "MongoDB",
          "Firebase",
          "Express",
          "Mongoose",
          "JWT",
          "bcrypt",
          "Nodemailer",
        ],
        githubUrl: "https://github.com/mahendra2811/tdp_next_js",
        liveUrl: "#",
        highlights: [
          "Admin-managed dynamic redirects (/whatsapp-group → live group link)",
          "3 form pipelines (booking, lead, join-team)",
          "Phase 2 blog editor with rich-text + media embeds (planned)",
          "JWT auth + role-based admin",
        ],
      },
      {
        label: "v1 — Static HTML/CSS",
        description: "Original release. Currently live at thardesertphotography.com.",
        status: "Live",
        year: "2025",
        techStack: ["HTML5", "CSS3", "Vanilla JS", "@vercel/analytics", "@vercel/speed-insights"],
        githubUrl: "https://github.com/mahendra2811/Thar_desert_photography",
        liveUrl: "https://thardesertphotography.com",
        highlights: [
          "Pure static — zero build, zero JS framework",
          "Vercel Analytics + Speed Insights integrated",
          "Optimized desert photo gallery",
        ],
      },
    ],
    docs: [
      // v3 — Sanity rebuild
      { label: "v3 source folder", path: "c_sharvan_ji/TDP/thar-desert-photography/" },
      // v2 — full-stack attempt
      { label: "v2 phase plan", path: "b__old/old full stack -tdp/readme.md" },
      { label: "v2 frontend README", path: "b__old/old full stack -tdp/frontend_tdp/README.md" },
      { label: "v2 backend README", path: "b__old/old full stack -tdp/backend_tdp/README.md" },
      { label: "v2 frontend repo", path: "https://github.com/mahendra2811/tdp_next_js" },
      { label: "v2 backend repo", path: "https://github.com/mahendra2811/tdp_backend" },
      // v1 — static
      { label: "v1 GitHub repo", path: "https://github.com/mahendra2811/Thar_desert_photography" },
      { label: "v1 (live)", path: "https://thardesertphotography.com" },
    ],
    sourcePath:
      "c_sharvan_ji/TDP/thar-desert-photography/  +  c_sharvan_ji/TDP/tdp-html-css/  +  b__old/old full stack -tdp/",
  },

  // dnp (visible=true)
  {
    id: "dnp",
    visible: true,
    title: "Desert National Park — Safari Site",
    shortDescription:
      "Marketing & booking site for Desert National Park safari, Jaisalmer. Shipped twice — first as static HTML/CSS, then rebuilt on Next.js.",
    longDescription:
      "Freelance project for Radheshyam-ji's DNP safari business in Jaisalmer. The current production site is the Next.js rebuild (multi-page tour + gallery routes, sharp + next/image optimization, react-icons). The original v1 was a pure HTML/CSS/JS static site — the full image library carried over into the Next.js version. See the Versions section for tech and repo per variant.",
    category: "Web / Tourism",
    featured: false,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/dnp_next",
    status: "Live",
    year: "2025",
    techStack: ["Next.js", "React", "react-icons", "sharp", "HTML5", "CSS3", "Vanilla JS"],
    highlights: [
      "Two-version evolution: pure static → Next.js rebuild",
      "Shared image library reused across both versions",
      "SEO-friendly multi-page structure in the Next.js rebuild",
      "Image optimization via sharp + next/image",
    ],
    role: "Freelance Developer (client: Radheshyam-ji)",
    duration: "2025",
    tags: ["nextjs", "html-css", "tourism", "freelance", "jaisalmer", "rebuild"],
    variants: [
      {
        label: "v2 — Next.js rebuild",
        description: "Current production version. SEO + image optimization.",
        status: "Live",
        year: "2025",
        techStack: ["Next.js", "React", "react-icons", "sharp"],
        githubUrl: "https://github.com/mahendra2811/dnp_next",
        liveUrl: "#",
        highlights: [
          "Next.js multi-page tour + gallery routes",
          "Image optimization via sharp + next/image",
          "react-icons throughout",
        ],
      },
      {
        label: "v1 — Static HTML/CSS",
        description: "Original release. Pure static — zero framework, zero build.",
        status: "Live",
        year: "2025",
        techStack: ["HTML5", "CSS3", "Vanilla JS"],
        githubUrl: "https://github.com/mahendra2811/Desert-national-park",
        liveUrl: "#",
        highlights: [
          "Pure static — zero build pipeline",
          "Custom hero gallery",
          "Full image library carried into v2",
        ],
      },
    ],
    sourcePath:
      "c_Radheshyam/dnp_next/desert-national-park-nextjs/  +  c_Radheshyam/Desert-national-park/",
  },

  // portfolio-2026 (visible=false)
  {
    id: "portfolio-2026",
    visible: false,
    title: "Portfolio Website",
    shortDescription:
      "Personal portfolio with 3D scenes, Sanity CMS-driven projects, and motion-rich UX.",
    longDescription:
      "Next.js portfolio with R3F 3D backgrounds, GSAP + Lenis smooth scrolling, Sanity CMS for projects/blog, Resend contact form, hCaptcha protection, Supabase, Zustand state. Custom shaders + Troika 3D text.",
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind",
      "Three.js + R3F + drei + postprocessing",
      "three-custom-shader-material",
      "troika-three-text",
      "GSAP",
      "Lenis",
      "Framer Motion",
      "Sanity CMS",
      "Supabase",
      "Resend",
      "@hcaptcha/react-hcaptcha",
      "Zustand",
      "FontAwesome",
      "next-sitemap",
    ],
    category: "Web / Personal",
    featured: true,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/web-portfolio-2026",
    status: "In Development",
    year: "2026",
    highlights: [
      "3D hero with custom shader material",
      "Smooth scroll via Lenis + GSAP",
      "Sanity CMS for projects, blog, case studies",
      "hCaptcha-gated contact form (Resend)",
      "i18n-ready (locale folder present)",
      "Sitemap auto-generation",
    ],
    role: "Solo Developer (Self)",
    duration: "2026-04 → ongoing",
    tags: ["nextjs", "threejs", "gsap", "sanity", "portfolio", "shaders"],
    docs: [
      { label: "README", path: "mahendra portfolio new/mahendra-portfolio/README.md" },
      { label: "Docs folder", path: "mahendra portfolio new/docs/README.md" },
    ],
    sourcePath: "mahendra portfolio new/mahendra-portfolio/",
  },

  // tech-web (visible=false)
  {
    id: "tech-web",
    visible: false,
    title: "My-Website — Tech Site (MERN)",
    shortDescription:
      "Earlier full-stack version of my personal site with admin CMS for projects + services.",
    longDescription:
      "Pre-2026 portfolio. Two-repo split — Next.js frontend (axios, framer-motion, react-hook-form, resend) + Node/Express backend (Mongoose, JWT, bcrypt, multer, winston, helmet, rate-limit, mailer). Admin can CRUD projects + services. Replaced by portfolio-2026 but kept as reference.",
    techStack: [
      "Next.js",
      "React",
      "Tailwind",
      "axios",
      "react-hook-form + zod",
      "Framer Motion",
      "Resend",
      "date-fns",
      "Express",
      "MongoDB (Mongoose)",
      "JWT",
      "bcryptjs",
      "express-rate-limit",
      "express-validator",
      "helmet",
      "morgan",
      "compression",
      "multer",
      "nodemailer",
      "slugify",
      "winston",
    ],
    category: "Full-stack / Personal",
    featured: false,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/tech-web",
    status: "In Development",
    year: "2025",
    highlights: [
      "Admin pages: projects + services management",
      "Hardened backend (helmet, rate-limit, compression, winston)",
      "JWT auth + role-based access",
      "Resend transactional email",
    ],
    role: "Solo Developer (Self)",
    duration: "2025",
    tags: ["mern", "admin-cms", "portfolio-v1"],
    docs: [
      {
        label: "Frontend README",
        path: "b__old/my-website-old-fulll-stack/frontend/README.md",
      },
      { label: "Backend README", path: "b__old/my-website-old-fulll-stack/backend/README.md" },
      { label: "Backend repo", path: "https://github.com/mahendra2811/tech-web-backend" },
    ],
    sourcePath: "b__old/my-website-old-fulll-stack/",
  },

  // sanjivani-ngo (visible=false)
  {
    id: "sanjivani-ngo",
    visible: false,
    title: "The Sanjivani NGO",
    shortDescription:
      "Donation + admin platform for Sanjivani NGO. React frontend + Node/Express + Razorpay.",
    longDescription:
      "Full-stack NGO platform. Donation form integrated with Razorpay, admin login + user management, animated 3D carousel (react-spring + react-spring-3d-carousel), email verification flow, donation receipts via Nodemailer. Two repos: React frontend (Bootstrap + react-router-dom + Redux Toolkit + sweetalert2) and Node backend (Mongoose + Razorpay + JWT + bcryptjs).",
    techStack: [
      "React (CRA)",
      "Bootstrap",
      "Redux Toolkit",
      "react-router-dom",
      "axios",
      "react-spring + 3d-carousel",
      "sweetalert2",
      "Express",
      "Mongoose",
      "JWT",
      "bcryptjs",
      "express-validator",
      "Nodemailer",
      "Razorpay",
    ],
    category: "Full-stack / Non-profit",
    featured: false,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/ngo",
    status: "In Development",
    year: "2025",
    highlights: [
      "Razorpay donation pipeline + email receipts",
      "Email-verification on signup",
      "Role-based admin (User/Admin)",
      "3D carousel of NGO events/initiatives",
      "Donation tracking dashboard",
    ],
    role: "Solo Developer (volunteer/client)",
    duration: "2025",
    tags: ["react", "express", "mongodb", "razorpay", "ngo", "donations"],
    docs: [
      { label: "Frontend README", path: "ngo/ngo-frontend/README.md" },
      { label: "Backend README", path: "ngo/ngo-backend/README.md" },
    ],
    sourcePath: "ngo/",
  },

  // food-delivery-app (visible=false)
  {
    id: "food-delivery-app",
    visible: false,
    title: "Food Delivery App (Expo + NativeWind)",
    shortDescription: "Learning project — React Native food-delivery app.",
    longDescription:
      "Expo Router + NativeWind food delivery clone (YouTube tutorial follow-along). Tab navigation, deep linking, SVG icons, image optimization, web-view fallback.",
    techStack: [
      "Expo SDK",
      "Expo Router",
      "React Native",
      "NativeWind",
      "Tailwind",
      "@react-navigation/bottom-tabs",
      "expo-blur + haptics + image + linking",
      "react-native-gesture-handler",
      "react-native-reanimated",
      "react-native-safe-area-context",
      "react-native-webview",
    ],
    category: "Mobile / Learning",
    featured: false,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/food_delivery_app_yt",
    status: "In Development",
    year: "2025",
    highlights: [
      "Expo Router (file-based mobile routing)",
      "NativeWind (Tailwind for React Native)",
      "Tab + stack navigation",
      "Animated UI with reanimated",
    ],
    role: "Solo Developer (learning)",
    duration: "2025-08",
    tags: ["expo", "react-native", "nativewind", "learning"],
    sourcePath: "a_web/food_delivery_app/",
  },

  // todo-master-ai (visible=true)
  {
    id: "todo-master-ai",
    visible: true,
    title: "TodoMaster AI — Supabase Todo",
    shortDescription: "Drag-and-drop todo app with Supabase auth + cloud sync.",
    longDescription:
      "Next.js 16 todo manager with @dnd-kit drag-and-drop ordering, Supabase Auth + database, Zustand client state, zod validation, Sonner toasts, date-fns for due-date logic.",
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind",
      "@dnd-kit",
      "Supabase",
      "Zustand",
      "zod",
      "date-fns",
      "Sonner",
      "tailwind-merge",
    ],
    category: "Web / Productivity",
    featured: false,
    liveUrl: "https://todo-master-ai.vercel.app/",
    githubUrl: "https://github.com/mahendra2811/web-todo-master",
    status: "Live",
    year: "2026",
    highlights: [
      "Drag-and-drop reordering (@dnd-kit)",
      "Supabase Auth (cookie-based SSR)",
      "Cloud-synced todos",
      "Optimistic UI updates with React 19 + Zustand",
    ],
    role: "Solo Developer (Self)",
    duration: "2026-04",
    tags: ["nextjs", "supabase", "todo", "dnd-kit"],
    docs: [
      { label: "README", path: "a_web/learn-todo-web/supatodo/README.md" },
      { label: "Agents memory", path: "a_web/learn-todo-web/supatodo/AGENTS.md" },
      { label: "Claude memory", path: "a_web/learn-todo-web/supatodo/CLAUDE.md" },
    ],
    sourcePath: "a_web/learn-todo-web/supatodo/",
  },

  // calc-master (visible=true, priority=1)
  {
    id: "calc-master",
    visible: true,
    priority: 1,
    title: "CalcMaster — Multi-Calculator",
    shortDescription:
      "Expo-based multi-calculator mobile app with i18n and localized number formats.",
    longDescription:
      "React Native (Expo) calculator suite with i18n-js + expo-localization, NativeWind styling, AsyncStorage history, haptics, deep links, and uuid-based session IDs.",
    techStack: [
      "Expo SDK",
      "Expo Router",
      "React Native",
      "NativeWind",
      "AsyncStorage",
      "i18n-js + expo-localization",
      "expo-haptics",
      "react-native-reanimated",
      "react-native-worklets",
      "uuid",
    ],
    category: "Mobile / Utility",
    featured: false,
    liveUrl: "https://calcmater.pooniya.com",
    githubUrl: "https://github.com/mahendra2811/app-calc-master",
    privacyUrl: "/privacy/calcmaster",
    status: "Live",
    year: "2026",
    highlights: [
      "Multi-calculator in one app",
      "i18n + localized number formatting",
      "AsyncStorage history persistence",
      "Native haptics",
    ],
    role: "Solo Developer (Self)",
    duration: "2026-03",
    tags: ["expo", "react-native", "calculator", "i18n"],
    sourcePath: "a_APP/3. multi calculator/CalcMaster/",
  },

  // bmi-calculator (visible=true)
  {
    id: "bmi-calculator",
    visible: true,
    title: "BMI Calculator",
    shortDescription: "Expo BMI calculator with charts, share & history.",
    longDescription:
      "React Native BMI calculator with react-native-chart-kit history charts, react-native-svg, expo-linear-gradient theming, expo-sharing for results, expo-symbols icons, view-shot for sharable BMI cards.",
    techStack: [
      "Expo SDK",
      "Expo Router",
      "React Native",
      "NativeWind",
      "AsyncStorage",
      "expo-linear-gradient",
      "expo-haptics",
      "expo-sharing",
      "expo-symbols",
      "react-native-chart-kit",
      "react-native-svg",
      "react-native-view-shot",
      "react-native-reanimated",
      "date-fns",
    ],
    category: "Mobile / Utility",
    featured: false,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/app-bmi-calculator",
    privacyUrl: "/privacy/bmi-calculator",
    status: "Live",
    year: "2026",
    highlights: [
      "History chart (chart-kit)",
      "Share BMI card image (view-shot)",
      "Linear-gradient themed UI",
      "Localized symbols",
    ],
    role: "Solo Developer (Self)",
    duration: "2026-03",
    tags: ["expo", "react-native", "health", "bmi"],
    sourcePath: "a_APP/2. BMI calculator /bmi-calculator/",
  },

  // aqualogica (visible=true, priority=5)
  {
    id: "aqualogica",
    visible: true,
    priority: 5,
    title: "Aqualogica — Headless Beauty E-commerce Storefront",
    shortDescription:
      "High-performance headless e-commerce storefront for a premium Indian beauty brand, built on Next.js 15 + Shopify with a visual page builder.",
    longDescription:
      "Production storefront for Aqualogica (aqualogica.in) — a premium Indian skincare brand. Built at Primathon on a multi-merchant Next.js 15 platform with RSC-first architecture. The visual page builder (widget registry + drag-and-drop editor submodule) lets the marketing team ship new pages without touching code. Shopify Storefront API v2025-04 powers the catalogue; GoKwik handles one-click checkout. Multi-level caching (Redis server-side + SWR client-side) keeps TTFB low under traffic spikes. Zero-downtime Blue-Green deployments on AWS EC2 + PM2. Analytics pipeline includes Google Analytics, Facebook Pixel, PostHog, and MoEngage.",
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Shopify Storefront API v2025-04",
      "Tailwind CSS 3",
      "Zustand",
      "SWR",
      "next-intl",
      "Redis",
      "GoKwik",
      "Sentry",
      "PostHog",
      "dnd-kit",
      "Embla Carousel",
      "Swiper",
      "AWS EC2 + PM2",
    ],
    category: "E-commerce / Headless",
    featured: true,
    liveUrl: "https://aqualogica.in",
    githubUrl: "#",
    // githubUrl: "https://github.com/primathontech/aqualogica",
    status: "Live",
    year: "2025",
    highlights: [
      "Multi-merchant architecture: single codebase, per-merchant theme via MERCHANT_NAME env",
      "Visual page builder — widget registry + DnD editor; zero developer involvement for new pages",
      "Shopify Storefront API v2025-04 + GoKwik one-click checkout",
      "Multi-level caching: Redis (server) + SWR (client)",
      "Zero-downtime Blue-Green deployments on AWS EC2 + PM2 cluster",
      "Multi-language support via next-intl locale routing",
      "A/B testing via route-based configuration",
      "Full analytics: GA + Facebook Pixel + PostHog + MoEngage",
    ],
    role: "Frontend Developer @ Primathon",
    duration: "2025",
    problem:
      "Beauty brand needed a modern, performant headless storefront with visual page building, GoKwik checkout, and multi-language support — without rebuilding for every content change.",
    solution:
      "Next.js 15 RSC-first storefront with Shopify integration, a visual widget-registry editor, multi-level caching, and GoKwik for conversion optimization.",
    tags: [
      "nextjs",
      "shopify",
      "headless-commerce",
      "visual-editor",
      "gokwik",
      "redis",
      "ecommerce",
      "primathon",
    ],
    sourcePath: "/home/pooniya/Documents/prima/storefront/curr/aqualogica",
  },

  // plixkids (visible=true, priority=7)
  {
    id: "plixkids",
    visible: true,
    priority: 7,
    title: "Plixkids — Kids Products E-commerce Storefront",
    shortDescription:
      "Headless e-commerce storefront for a kids products brand with custom backend integration, GoKwik checkout, and product-page video support.",
    longDescription:
      "Storefront platform for Plixkids built at Primathon on Next.js 14. Unlike the Shopify-centric storefronts, Plixkids integrates a custom commerce backend for cart and orders while retaining the visual page builder (widget registry + editor submodule) and GoKwik QA checkout pipeline. Supports product-page video (feature/video-app), tag-based release lifecycle management, multi-language via next-intl, and A/B testing. Shares the same zero-downtime Blue-Green deployment strategy on AWS EC2.",
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS 3",
      "Zustand",
      "SWR",
      "next-intl",
      "Redis",
      "GoKwik",
      "Sentry",
      "dnd-kit",
      "Swiper",
      "Embla Carousel",
      "AWS EC2 + PM2",
    ],
    category: "E-commerce / Headless",
    featured: false,
    liveUrl: "https://store.plixkids.com/",
    githubUrl: "#",
    // githubUrl: "https://github.com/primathontech/plixkids",
    status: "In Development",
    year: "2025",
    highlights: [
      "Custom backend commerce integration (non-Shopify) with GoKwik QA checkout",
      "Visual page builder + widget registry (same platform as Aqualogica)",
      "Product page video support",
      "Tag-based release lifecycle system for structured rollouts",
      "Multi-language support + A/B testing framework",
      "Zero-downtime Blue-Green deployment on AWS EC2 + PM2",
    ],
    role: "Frontend Developer @ Primathon",
    duration: "2025",
    problem:
      "Kids products brand needed a flexible headless storefront with a custom (non-Shopify) backend and rich media (video) on product pages.",
    solution:
      "Next.js 14 storefront with a commerce abstraction layer for custom backend, GoKwik integration, video product pages, and a tag-based release system.",
    tags: [
      "nextjs",
      "headless-commerce",
      "custom-backend",
      "gokwik",
      "visual-editor",
      "ecommerce",
      "primathon",
    ],
    sourcePath: "/home/pooniya/Documents/prima/storefront/curr/plixkids-parent/plixkids",
  },

  // wellversed (visible=true, priority=6)
  {
    id: "wellversed",
    visible: true,
    priority: 6,
    title: "Wellversed — Multi-Merchant Headless Storefront",
    shortDescription:
      "Multi-merchant headless e-commerce platform with a visual editor, section-based templates, and Shopify Hydrogen integration.",
    longDescription:
      "Wellversed is a storefront builder platform developed at Primathon on Next.js 14 + Shopify Hydrogen. The visual editor (git submodule) lets non-technical teams edit templates, translations, and sections in real time with desktop/mobile/fullscreen preview — no developer needed for content changes. A section-based template architecture and widget registry enable rapid merchant onboarding. Multi-theme support, CMS schema integration, ioredis caching, and GoKwik analytics complete the production stack.",
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Shopify Hydrogen",
      "Tailwind CSS 3",
      "Zustand",
      "SWR",
      "next-intl",
      "ioredis",
      "dnd-kit",
      "Swiper",
      "keen-slider",
      "react-quill",
    ],
    category: "E-commerce / Headless",
    featured: false,
    liveUrl: "https://store.wellversed.in/",
    githubUrl: "#",
    status: "In Development",
    year: "2025",
    highlights: [
      "Visual editor (git submodule) — live template + translation editing, no code deploy needed",
      "Section-based template architecture + widget registry for rapid merchant onboarding",
      "Multi-theme support with per-merchant theme registry",
      "Shopify Hydrogen for product/collection data",
      "Real-time preview: desktop, mobile, fullscreen modes",
      "CMS schema support for flexible content modeling",
      "Drag-and-drop page builder interface",
    ],
    role: "Frontend Developer @ Primathon",
    duration: "2025",
    problem:
      "Merchants needed to build and customize storefronts without deep technical knowledge — and onboarding a new merchant required too much developer time.",
    solution:
      "Visual editor + template registry + section widgets so non-technical teams edit templates in real time while developers control component structure.",
    tags: [
      "nextjs",
      "shopify",
      "hydrogen",
      "visual-editor",
      "headless-commerce",
      "multi-tenant",
      "ecommerce",
      "primathon",
    ],
    sourcePath: "/home/pooniya/Documents/prima/storefront/other repo/wellversed",
  },

  // care41 (visible=true, priority=8)
  {
    id: "care41",
    visible: true,
    priority: 8,
    title: "Care41 — Elderly Care Services Platform",
    shortDescription:
      "Two-app Next.js monorepo for an elderly-care startup: a public marketing site and an internal admin dashboard for staff.",
    longDescription:
      "Care41 is an elderly-care services company. Built at Primathon as a monorepo with two independent Next.js apps: a public-facing marketing site (services overview, testimonials, enquiry form) and an internal admin dashboard (enquiry management, service CRUD, user authentication, analytics). Both apps share the same Tailwind + shadcn/ui design system and can be deployed independently. The separation keeps public and private concerns cleanly apart while maintaining UI consistency.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "PostCSS"],
    category: "Web / Healthcare",
    featured: false,
    liveUrl: "https://www.care41.net/",
    githubUrl: "#",
    status: "Live",
    year: "2025",
    highlights: [
      "Two-app monorepo: public marketing site + internal admin dashboard",
      "Public site: service pages, testimonials, enquiry form, responsive design",
      "Admin: enquiry management, service CRUD, user auth, dashboard metrics",
      "Independent deployment cadence for web and admin apps",
      "shadcn/ui for design consistency across both apps",
    ],
    role: "Frontend Developer @ Primathon",
    duration: "2025",
    problem:
      "Elderly-care company needed a marketing site for service discovery and a staff-only admin tool for enquiry triage — with separate deployment without a separate design system.",
    solution:
      "Two-app Next.js monorepo sharing Tailwind + shadcn tokens, deployed independently so public and admin concerns stay cleanly separated.",
    tags: [
      "nextjs",
      "healthcare",
      "eldercare",
      "admin-dashboard",
      "monorepo",
      "shadcn",
      "primathon",
    ],
    sourcePath: "/home/pooniya/Documents/prima/care41-fe",
  },

  // documitra (visible=true, priority=9)
  {
    id: "documitra",
    visible: true,
    priority: 9,
    title: "DocuMitra — Document Management & Form Processing",
    shortDescription:
      "Full-stack document management platform for Indian SMBs. Form submission, member management, Cloudinary document storage, and in-browser PDF viewing.",
    longDescription:
      "DocuMitra ('Documents friend' in Hindi) is a full-stack web platform built at Primathon. It gives Indian SMBs and community organizations an affordable alternative to heavy SaaS document suites. The Next.js 15 + React 19 frontend (Turbopack dev) connects to an Express + MongoDB backend. Users submit forms, upload documents to Cloudinary, manage member records, and view PDFs in-browser. Firebase handles authentication. A single `npm start` at the repo root runs both apps concurrently via `concurrently`.",
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "Firebase",
      "Cloudinary",
      "Framer Motion",
      "react-pdf",
      "axios",
      "Express",
      "MongoDB (Mongoose)",
    ],
    category: "Full-stack / Productivity",
    featured: false,
    liveUrl: "https://documitra.com/",
    githubUrl: "#",
    status: "In Development",
    year: "2025",
    highlights: [
      "Full-stack monorepo: Next.js 15 + React 19 frontend + Express + MongoDB backend",
      "Form submission + member management + document upload in one dashboard",
      "Cloudinary CDN for file and PDF storage (both frontend and backend)",
      "Firebase authentication",
      "In-browser PDF viewer (react-pdf)",
      "Single npm start runs frontend + backend concurrently",
      "Next.js 15 + Turbopack for fast dev iteration",
    ],
    role: "Full-stack Developer @ Primathon",
    duration: "2025",
    problem:
      "Indian SMBs and NGOs need form + document management without paying for expensive SaaS platforms like Google Workspace + DocuSign.",
    solution:
      "Full-stack web app with form submission, Cloudinary document storage, member management, and in-browser PDF viewing — all in a unified dashboard.",
    tags: [
      "nextjs",
      "react19",
      "express",
      "mongodb",
      "cloudinary",
      "firebase",
      "document-management",
      "india-smb",
      "primathon",
    ],
    sourcePath: "/home/pooniya/Documents/prima/DocuMitra",
  },

  // moneynest (visible=false)
  {
    id: "moneynest",
    visible: false,
    title: "moneyNest — Privacy-first Expense Tracker",
    shortDescription:
      "Android-first, privacy-first, on-device-only personal finance app for Indian users. No login, no ads, no cloud. Voice runs on-device.",
    longDescription:
      "Expo SDK 55 + React Native expense tracker that deliberately does less, on purpose. Track every rupee. Quietly. All transactions, accounts, categories, and budgets live in local SQLite — no cloud sync, no account, no ads. Voice-based expense entry uses the on-device Android speech recognizer. Optional App Lock via biometric (Expo SecureStore + AndroidKeyStore). Manual export to JSON/CSV via the Android share sheet to a destination of the user's choice. System-level auto-backup is disabled so finance data is never uploaded to Google Drive without consent.",
    techStack: [
      "Expo SDK 55",
      "React Native 0.83",
      "Expo Router",
      "NativeWind",
      "TypeScript",
      "expo-sqlite",
      "expo-secure-store",
      "expo-speech-recognition (on-device)",
      "expo-local-authentication",
      "react-native-reanimated",
      "Firebase Analytics + Crashlytics",
    ],
    category: "Mobile / Finance",
    featured: false,
    liveUrl: "#",
    githubUrl: "https://github.com/mahendra2811/app-moneyNest",
    privacyUrl: "/privacy/moneynest",
    status: "In Development",
    year: "2026",
    highlights: [
      "100% on-device — no cloud, no login",
      "Voice expense entry via on-device speech recognition",
      "App Lock with hardware-backed key storage",
      "System auto-backup deliberately disabled for finance data",
      "Manual export to JSON/CSV via Android share sheet",
    ],
    role: "Solo Developer (Self)",
    duration: "2026-05 to present",
    tags: ["expo", "react-native", "finance", "on-device", "privacy-first", "voice"],
    sourcePath: "a_APP/6.MoneyNest/",
  },

  // ammedi-havan (client project — visible=true, priority=2)
  {
    id: "ammedi-havan",
    visible: true,
    priority: 2,
    title: "Ammedi — Wholesale Havan & Puja Products Storefront",
    shortDescription:
      "Client project. Bilingual (EN/हिन्दी), mobile-first wholesale storefront for Ganga Agro Industries — 100 products, tiered bulk pricing, enquiry-based checkout, QR product pages, and PWA install.",
    longDescription:
      "Production storefront built for Ganga Agro Industries (Jodhpur, est. 2002) and their house brand Ammedi, who sell havan samagri, samidha and puja products into the wholesale market. The brief was a premium, mobile-first catalogue that converts on a phone over a patchy connection — most of their buyers arrive from IndiaMART on mobile. Phase 0 is deliberately backend-free: the cart is fully functional but checkout is a wholesale *enquiry* (name + mobile required, email optional) that emails the merchant, who then confirms the order by phone. Every page is statically generated from a single Zod-validated products.json, so the merchant's catalogue grows by editing data, never code. A second, short-URL route (/p/[slug]) is printed as a QR code on white-labelled physical packaging: it leads with the ingredient list and the brand's own sales channels, and is noindex + excluded from the sitemap so it never competes with the real product page for ranking. Every integration — Resend email, GA4, Search Console — is env-gated and silently no-ops when unset, so the app builds and runs with a completely empty .env.",
    techStack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript (strict)",
      "Tailwind CSS v4",
      "next-intl (en/hi)",
      "Zustand (persisted cart)",
      "React Hook Form",
      "Zod",
      "Framer Motion",
      "three / react-three-fiber",
      "Serwist (PWA)",
      "Resend",
      "qrcode",
      "Netlify",
    ],
    category: "E-commerce / Client Work",
    featured: true,
    liveUrl: "https://hawanproducts.com",
    githubUrl: "https://github.com/mahendra2811/hawanSamidha",
    status: "Live",
    year: "2026",
    highlights: [
      "Fully bilingual English + हिन्दी via next-intl [locale] routing — every product string is authored as { en, hi }",
      "100-product catalogue generated from one Zod-validated products.json — adding a product is a data edit, zero code change",
      "Tiered wholesale pricing (1 quintal / 100 / 500 / 1000-pack) with price-on-enquiry as the default",
      "Enquiry checkout instead of payments — Resend email to the merchant, graceful WhatsApp/Call fallback when email is unconfigured",
      "QR product pages at /p/[slug] for white-labelled packaging — ingredients first, noindex, excluded from sitemap",
      "SSG for every route incl. generateStaticParams per product; only /api/enquiry runs server-side",
      "3D react-three-fiber hero with a static image fallback so mobile first paint never waits on the 3D bundle",
      "Installable PWA via Serwist, plus JSON-LD Product + BreadcrumbList and per-product generateMetadata",
      "Builds and runs with an entirely empty .env — every integration is env-gated and no-ops when unset",
    ],
    role: "Freelance Developer (solo — client project)",
    duration: "2026",
    problem:
      "A 20-year-old Jodhpur manufacturer sold almost entirely through IndiaMART and phone calls. They had no storefront of their own, no way to show tiered bulk pricing, and no answer for retail buyers who wanted to know what was actually inside a white-labelled pack.",
    solution:
      "A statically-generated bilingual catalogue with a real cart but an enquiry-based checkout that matches how they already close deals over the phone — plus QR-coded ingredient pages printed on the packaging itself, so a pack in a shop leads back to the manufacturer's own channels.",
    outcome:
      "Live at hawanproducts.com with the full 100-product catalogue, installable as a PWA, and structured so a Phase 2 Postgres backend can be added without reworking the frontend.",
    learnings: [
      "Enquiry-first checkout beats a payment gateway when the business already closes on the phone — the form's job is to capture a callback, not a transaction",
      "Bilingual content is a data-model decision, not a translation task: making every string { en, hi } at the schema level made the Hindi build free",
      "@serwist/next has no Turbopack build support — dev runs Turbopack, the production build has to fall back to --webpack",
    ],
    metrics: [
      { label: "Products in catalogue", value: "100" },
      { label: "Languages", value: "EN + हिन्दी" },
      { label: "Env vars required", value: "0" },
      { label: "Runtime routes", value: "1 (enquiry API)" },
    ],
    tags: [
      "client-project",
      "freelance",
      "nextjs",
      "ecommerce",
      "wholesale",
      "i18n",
      "pwa",
      "ssg",
      "three-js",
    ],
    sourcePath: "/home/pooniya/Documents/p_project/hawanSamidha e-commerce/hawanSamidha",
  },

  // techbuilder / Construction Saathi (visible=true, priority=4)
  {
    id: "techbuilder",
    visible: true,
    priority: 3,
    title: "Construction Saathi — Hindi-first Construction Ops Portal",
    shortDescription:
      "Multi-tenant, Hindi-first field-operations portal for Indian construction SMBs. NestJS + Postgres RLS backend, Next.js portal, 5 roles, Android TWA — self-hosted on EC2.",
    longDescription:
      "A full-stack records-and-visibility platform (internal codename techBuilder) for running an Indian construction company's daily field operations. Site managers, team heads (mistri) and drivers log simple end-of-day records in Hindi on their phones; those records roll up to an Owner dashboard with Excel export. It is deliberately a logbook, not project management or BIM. The monorepo is three npm workspaces — shared (frozen, versioned Zod contracts that both ends compile against), backend (NestJS + Drizzle + Postgres with row-level security, orgId on every row) and web (Next.js App Router, httpOnly-cookie auth, TanStack Query, shadcn/ui) — plus a Bubblewrap TWA that ships the same origin to the Play Store instead of a separate React Native app. Five roles (Owner, Site Manager, Team Head, Driver, Worker) with a frozen RBAC matrix; every backend route re-derives its scope from the database, so route guards in the UI are convenience, not security. Runs self-hosted on a single ap-south-1 EC2 box — local Postgres 18, nginx, pm2 — behind Cloudflare.",
    techStack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript (strict)",
      "NestJS",
      "Drizzle ORM",
      "PostgreSQL 18 + Row-Level Security",
      "Zod (shared contracts)",
      "TanStack Query",
      "Tailwind CSS 4",
      "shadcn/ui",
      "React Hook Form",
      "Vitest",
      "ExcelJS",
      "Serwist / PWA + Android TWA",
      "AWS EC2 + nginx + pm2",
    ],
    category: "SaaS / Full-stack",
    featured: true,
    liveUrl: "https://techbuilder.pooniya.com",
    githubUrl: "https://github.com/mahendra2811/techBuilder",
    privacyUrl: "/privacy/construction-saathi",
    status: "Live",
    year: "2026",
    highlights: [
      "Hindi-first UI — Hindi is the primary language of the product, not a translation layer bolted on later",
      "Multi-tenant by construction: orgId on every row plus Postgres row-level security, so isolation is enforced in the database",
      "5 roles (Owner / Site Manager / Team Head / Driver / Worker) with a frozen RBAC matrix and cascading account creation",
      "shared/ workspace of versioned, frozen Zod contracts compiled by both backend and web — a contract change breaks the build, not production",
      "httpOnly-cookie auth through a Next proxy — no bearer token ever touches client JS",
      "Media pipeline with a pluggable storage driver (local by default, S3 optional) — every read passes the RLS + scope check before bytes are served",
      "Feature-flagged per org (features.photos, voice notes) with defaults that reach already-stored configs without a backfill",
      "Owner dashboard with ExcelJS export; offline indicator + PWA for patchy site connectivity",
      "Shipped to Android as a Bubblewrap TWA wrapping the deployed origin instead of maintaining a second native codebase",
      "Self-hosted end to end: single EC2 box with local Postgres, nginx and pm2 — no managed DB, no Vercel",
      "~840 unit + integration tests across the three workspaces, with a theme-audit script as a build gate",
    ],
    role: "Solo Full-stack Developer (architecture, backend, web, deployment)",
    duration: "2026",
    problem:
      "Indian construction SMBs run on paper diaries and WhatsApp. Owners have no reliable picture of what happened on site yesterday, and every existing tool is English-first project-management software aimed at far larger firms.",
    solution:
      "A Hindi-first logbook where field roles enter a handful of fields at the end of the day on their own phones, records roll up to the owner in real time, and the whole thing is small enough to run on one small server per deployment.",
    outcome:
      "Live at techbuilder.pooniya.com with the full 5-role portal, an Android TWA build, and an onboarding model where a new company is provisioned by hand and then runs fully self-service.",
    learnings: [
      "Pivoted the frontend from Expo/React Native to a Next.js web portal after a day of native-tooling friction produced zero backend bugs — shipping the Android app later as a TWA was the cheaper path to the same place",
      "Freezing contracts in a shared workspace turns every breaking API change into a compile error instead of a runtime 500",
      "Next matches a dynamic [id] segment before an optional catch-all — which silently 404'd every named sub-page until a route-conflict test was written to fail on the shape",
      "A feature flag added as a NEW key reaches already-stored org configs via .default(false); flipping an EXISTING default does not",
    ],
    metrics: [
      { label: "Roles", value: "5" },
      { label: "npm workspaces", value: "3 + TWA" },
      { label: "Routes in web build", value: "134" },
      { label: "Tests", value: "840+" },
    ],
    tags: [
      "nestjs",
      "nextjs",
      "postgres",
      "row-level-security",
      "multi-tenant",
      "drizzle",
      "hindi-first",
      "twa",
      "aws",
      "full-stack",
    ],
    sourcePath: "/home/pooniya/Documents/p_project/techBuilder",
  },
];

export const projectCategories: string[] = [
  "All",
  ...Array.from(
    new Set(projects.filter((p) => p.visible !== false).map((p) => p.category.split(" / ")[0])),
  ),
];

// ---------- Sorting & home-page selection ----------

/**
 * Returns the canonical display order for projects:
 *
 *   1. Items with `priority` (ascending — `priority: 1` is first).
 *   2. Items WITHOUT priority that are `status: "Live"`.
 *   3. Items WITHOUT priority that are `status: "In Development"`.
 *   4. Anything else (future statuses).
 *
 * Use this everywhere you list projects (the /projects page, the
 * homepage carousel, etc.) so the order is consistent.
 *
 * Within each bucket, the original array order is preserved (stable sort).
 */
export function getSortedProjects(list: Project[] = projects): Project[] {
  list = list.filter((p) => p.visible !== false);

  const withPriority = list
    .filter((p) => typeof p.priority === "number")
    .slice()
    .sort(
      (a, b) => (a.priority ?? Number.POSITIVE_INFINITY) - (b.priority ?? Number.POSITIVE_INFINITY),
    );

  const withoutPriority = list.filter((p) => typeof p.priority !== "number");
  const live = withoutPriority.filter((p) => p.status === "Live");
  const dev = withoutPriority.filter((p) => p.status === "In Development");
  const rest = withoutPriority.filter((p) => p.status !== "Live" && p.status !== "In Development");

  return [...withPriority, ...live, ...dev, ...rest];
}

/**
 * Returns the projects for the home page hero carousel.
 *
 * Selection rules:
 *   1. Prefer `featured: true` projects, in sorted order.
 *   2. If fewer than `limit`, fill from the next sorted projects.
 *   3. Always returns at most `limit` items.
 *
 * To pin a project to the home page:
 *   - Set `featured: true` on the project.
 *   - Optionally set `priority: <n>` to control its position among
 *     the featured ones (lowest n first).
 */
export function getFeaturedProjects(limit = 4): Project[] {
  const sorted = getSortedProjects();
  const featured = sorted.filter((p) => p.featured);
  if (featured.length >= limit) return featured.slice(0, limit);
  const fillers = sorted.filter((p) => !p.featured);
  return [...featured, ...fillers].slice(0, limit);
}
