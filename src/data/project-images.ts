/**
 * Single source of truth for all project photos.
 *
 * To add photos for a project:
 *   1. Drop the files into public/projects/<project-id>/
 *   2. Fill in thumbnail, banner, and gallery below for that project.
 *   3. No other file needs to change.
 *
 * Fields:
 *   logo      — square product/brand mark shown on the detail page header
 *   thumbnail — shown on the /projects card grid (overview shot)
 *   banner    — full-width image at the top of the detail page
 *   gallery   — all screenshots shown in the gallery section
 */

export interface ProjectImageSet {
  logo?: string;
  thumbnail?: string;
  banner?: string;
  gallery?: string[];
}

export const projectImages: Record<string, ProjectImageSet> = {
  "jrh-estates": {
    logo: "/projects/jrh-estates/logo.svg",
    thumbnail: "/projects/jrh-estates/hero-desktop.webp",
    gallery: [
      "/projects/jrh-estates/hero-desktop.webp",
      "/projects/jrh-estates/aerial.webp",
      "/projects/jrh-estates/park.webp",
      "/projects/jrh-estates/roads.webp",
    ],
  },
  "formula-nest": {
    logo: "/projects/formula-nest/logo.webp",
    thumbnail: "/projects/formula-nest/showcase.webp",
    gallery: ["/projects/formula-nest/home.png", "/projects/formula-nest/showcase.webp"],
  },
  gaadipulse: {
    logo: "/projects/gaadipulse/icon.png",
    thumbnail: "/projects/gaadipulse/hero-editorial.webp",
    banner: "/projects/gaadipulse/hero-editorial.webp",
    gallery: [
      "/projects/gaadipulse/screenshot/Screenshot_1795781638.png",
      "/projects/gaadipulse/screenshot/Screenshot_1795781661.webp",
      "/projects/gaadipulse/screenshot/Screenshot_1795783410.webp",
      "/projects/gaadipulse/screenshot/Screenshot_1795783129.png",
      "/projects/gaadipulse/insights-editorial.webp",
    ],
  },
  "construction-saathi": {
    logo: "/projects/construction-saathi/icon.png",
    thumbnail: "/projects/construction-saathi/screen-1.png",
    gallery: [
      "/projects/construction-saathi/screen-1.png",
      "/projects/construction-saathi/screen-2.png",
      "/projects/construction-saathi/screen-3.png",
      "/projects/construction-saathi/screen-4.png",
      "/projects/construction-saathi/screen-5.png",
      "/projects/construction-saathi/screen-6.png",
    ],
  },

  // ── Priority projects ──────────────────────────────────────────────────────

  "hindu-calender": {
    logo: "/projects/hindu-calender/icon.png",
    thumbnail: "/projects/hindu-calender/play-2.png",
    gallery: [
      "/projects/hindu-calender/play-3.png",
      "/projects/hindu-calender/play-4.png",
      "/projects/hindu-calender/play-5.webp",
      "/projects/hindu-calender/play-6.webp",
    ],
  },

  callnest: {
    logo: "/projects/callnest/app-icon.png",
    thumbnail: "/projects/callnest/banner-callnest.webp",
    banner: "/projects/callnest/banner-callnest.webp",
    gallery: [
      "/projects/callnest/play-1.png",
      "/projects/callnest/play-2.png",
      "/projects/callnest/play-3.png",
      "/projects/callnest/play-4.png",
      "/projects/callnest/play-5.png",
      "/projects/callnest/play-6.png",
      "/projects/callnest/banner-callnest.webp",
      "/projects/callnest/web-0-callnest.png",
      "/projects/callnest/web-1-callnest.png",
      "/projects/callnest/web-2-callnest.png",
      "/projects/callnest/web-3-callnest.png",
      "/projects/callnest/web-4-callnest.png",
    ],
  },

  invoiceforge: {
    thumbnail: "/projects/invoiceforge/thumbnil-invoiceForge.webp",
    banner: "/projects/invoiceforge/banner-invoiceforge.webp",
    gallery: [
      "/projects/invoiceforge/banner-invoiceforge.webp",
      "/projects/invoiceforge/thumbnil-invoiceForge.webp",
    ],
  },

  fixtools: {
    thumbnail: "/projects/fixtools/banner.png",
    banner: "/projects/fixtools/banner.png",
    gallery: [
      "/projects/fixtools/banner.png",
      "/projects/fixtools/web-light-1-fixtools.png",
      "/projects/fixtools/web-light-2-fixtools.png",
      "/projects/fixtools/web-light-3-fixtools.png",
      "/projects/fixtools/web-light-4-fixtools.png",
      "/projects/fixtools/web-light-5-fixtools.png",
      "/projects/fixtools/web-light-6-fixtools.png",
      "/projects/fixtools/web-light-7-fixtools.png",
      "/projects/fixtools/web-light-8-fixtools.png",
      "/projects/fixtools/web-light-9-fixtools.png",
      "/projects/fixtools/web-light-10-fixtools.png",
      "/projects/fixtools/web-light-11-fixtools.png",
      "/projects/fixtools/web-dark-1-fixtools.png.png",
      "/projects/fixtools/web-dark-2-fixtools.png.png",
      "/projects/fixtools/mobile-1.png",
      "/projects/fixtools/mobile-2.png",
      "/projects/fixtools/mobile-3.png",
    ],
  },

  "j-hunter": {},

  // ── Other projects (fill in as you add screenshots) ───────────────────────

  "ai-banner": {},

  "ddws-safari": {
    thumbnail: "/projects/ddws-safari/ddws-thumbnail-800x500.png",
    banner: "/projects/ddws-safari/ddws-banner-1200x800.webp",
    gallery: [
      "/projects/ddws-safari/ddws-banner-1200x800.webp",
      "/projects/ddws-safari/ddws-thumbnail-800x500.png",
      "/projects/ddws-safari/web-1-ddws.webp",
      "/projects/ddws-safari/web-2-ddws.webp",
      "/projects/ddws-safari/web-3-ddws.webp",
      "/projects/ddws-safari/web-4-ddws.webp",
      "/projects/ddws-safari/web-5-ddws.webp",
      "/projects/ddws-safari/web-6-ddws.webp",
      "/projects/ddws-safari/web-7-ddws.png",
      "/projects/ddws-safari/web-8-ddws.png",
      "/projects/ddws-safari/web-9-ddws.png",
      "/projects/ddws-safari/web-10-ddws.webp",
    ],
  },

  tdp: {
    thumbnail: "/projects/tdp/tdp-banner.webp",
    banner: "/projects/tdp/tdp-banner.webp",
    gallery: [
      "/projects/tdp/tdp-banner.webp",
      "/projects/tdp/tdp-0.webp",
      "/projects/tdp/tdp-1.webp",
      "/projects/tdp/tdp-2.png",
      "/projects/tdp/tdp-3.webp",
      "/projects/tdp/tdp-4.webp",
    ],
  },

  dnp: {
    thumbnail: "/projects/dnp/web-1-radhe.webp",
    banner: "/projects/dnp/web-1-radhe.webp",
    gallery: [
      "/projects/dnp/web-1-radhe.webp",
      "/projects/dnp/web-2-radhe.webp",
      "/projects/dnp/web-3-radhe.webp",
      "/projects/dnp/web-4-radhe.webp",
    ],
  },

  "portfolio-2026": {},

  "tech-web": {},

  "abhijeet-portfolio": {},

  "sanjivani-ngo": {},

  "food-delivery-app": {},

  "todo-master-ai": {
    thumbnail: "/projects/todo-master-ai/todo-banner.webp",
    banner: "/projects/todo-master-ai/todo-banner.webp",
    gallery: [
      "/projects/todo-master-ai/todo-banner.webp",
      "/projects/todo-master-ai/web-5-todoMasterAI.png",
      "/projects/todo-master-ai/web-6-todoMasterAI.png",
      "/projects/todo-master-ai/web-7-todoMasterAI.png",
    ],
  },

  "calc-master": {
    thumbnail: "/projects/calc-master/banner.png",
    banner: "/projects/calc-master/banner.png",
    gallery: [
      "/projects/calc-master/banner.png",
      "/projects/calc-master/web-1-desktop.png",
      "/projects/calc-master/web-2-desktop.png",
      "/projects/calc-master/web-3-desktop.png",
      "/projects/calc-master/web-4-desktop.png",
      "/projects/calc-master/web-5-desktop.png",
      "/projects/calc-master/web-6-desktop.png",
      "/projects/calc-master/web-7-desktop.png",
      "/projects/calc-master/web-8-desktop.png",
      "/projects/calc-master/web-9-desktop.png",
      "/projects/calc-master/web-10-desktop.png",
      "/projects/calc-master/web-11-desktop.png",
      "/projects/calc-master/web-12-desktop.png",
      "/projects/calc-master/web-13-desktop.png",
      "/projects/calc-master/dark_web-1.png",
      "/projects/calc-master/dark_web-2.png",
      "/projects/calc-master/dark_web-3.png",
      "/projects/calc-master/dark_web-4.png",
      "/projects/calc-master/mobile1.png",
      "/projects/calc-master/mobile2.png",
    ],
  },

  "bmi-calculator": {
    thumbnail: "/projects/bmi-calculator/bmi_thumb.png",
    banner: "/projects/bmi-calculator/bmi_hero.png",
    gallery: [
      "/projects/bmi-calculator/bmi_hero.png",
      "/projects/bmi-calculator/bmi_thumb.png",
      "/projects/bmi-calculator/bmi-1.png",
      "/projects/bmi-calculator/bmi-2.png",
      "/projects/bmi-calculator/mobile-1-bmiCalculator.webp",
      "/projects/bmi-calculator/mobile-2-bmiCalculator.webp",
    ],
  },

  "unit-converter": {},

  techbuilder: {
    logo: "/projects/techbuilder/logo.png",
    thumbnail: "/projects/techbuilder/banner.png",
    banner: "/projects/techbuilder/banner.png",
    gallery: [
      "/projects/techbuilder/tablet-01.webp",
      "/projects/techbuilder/tablet-02.png",
      "/projects/techbuilder/tablet-03.webp",
      "/projects/techbuilder/tablet-04.png",
      "/projects/techbuilder/tablet-05.webp",
      "/projects/techbuilder/tablet-06.png",
      "/projects/techbuilder/mobile-01.png",
      "/projects/techbuilder/mobile-02.png",
      "/projects/techbuilder/mobile-03.png",
      "/projects/techbuilder/mobile-04.png",
      "/projects/techbuilder/mobile-05.png",
      "/projects/techbuilder/mobile-06.png",
      "/projects/techbuilder/mobile-07.png",
      "/projects/techbuilder/mobile-08.png",
    ],
  },

  "ammedi-havan": {
    thumbnail: "/projects/ammedi-havan/hero-desktop.webp",
    banner: "/projects/ammedi-havan/hero-desktop.webp",
    gallery: [
      "/projects/ammedi-havan/hero-desktop.webp",
      "/projects/ammedi-havan/home-hero-light.jpeg",
      "/projects/ammedi-havan/products-mobile.png",
      "/projects/ammedi-havan/hero-mobile.png",
      "/projects/ammedi-havan/cart.jpeg",
      "/projects/ammedi-havan/fab-desktop-open.webp",
    ],
  },

  pdfnest: {},

  moneynest: {},

  // ── Primathon professional projects ───────────────────────────────────────

  aqualogica: {
    thumbnail: "/projects/aqualogica/aqua-banner.webp",
    banner: "/projects/aqualogica/aqua-banner.webp",
    gallery: [
      "/projects/aqualogica/aqua-banner.webp",
      "/projects/aqualogica/aqua-web-1.webp",
      "/projects/aqualogica/aqua-web-2.webp",
      "/projects/aqualogica/aqua-web-3.webp",
      "/projects/aqualogica/aqua-web-4.webp",
      "/projects/aqualogica/aqua-web-5.webp",
      "/projects/aqualogica/aqua-web-6.png",
    ],
  },

  plixkids: {
    thumbnail: "/projects/plixkids/banner-plixkids.webp",
    banner: "/projects/plixkids/banner-plixkids.webp",
    gallery: [
      "/projects/plixkids/banner-plixkids.webp",
      "/projects/plixkids/plixkids-web-1.webp",
      "/projects/plixkids/plixkids-web-2.webp",
      "/projects/plixkids/plixkids-web-3.webp",
      "/projects/plixkids/plixkids-web-4.webp",
      "/projects/plixkids/plixkids-web-5.webp",
      "/projects/plixkids/plixkids-web-6.webp",
      "/projects/plixkids/plixkids-web-7.webp",
    ],
  },

  wellversed: {
    thumbnail: "/projects/wellversed/thumbnil.webp",
    banner: "/projects/wellversed/banner.webp",
    gallery: [
      "/projects/wellversed/banner.webp",
      "/projects/wellversed/thumbnil.webp",
      "/projects/wellversed/wellversed-web-1.webp",
      "/projects/wellversed/wellversed-web-2.png",
      "/projects/wellversed/wellversed-web-3.webp",
      "/projects/wellversed/wellversed-web-4.png",
      "/projects/wellversed/wellversed-web-5.png",
      "/projects/wellversed/wellversed-web-6.png",
    ],
  },

  care41: {
    thumbnail: "/projects/care41/care41-thumbnail.png",
    banner: "/projects/care41/care41-banner.webp",
    gallery: [
      "/projects/care41/care41-banner.webp",
      "/projects/care41/care41-thumbnail.png",
      "/projects/care41/care41-web-1.png",
      "/projects/care41/care41-web-2.png",
      "/projects/care41/care41-web-3.png",
      "/projects/care41/care41-web-4.webp",
    ],
  },

  documitra: {
    thumbnail: "/projects/documitra/banner-documitra.webp",
    banner: "/projects/documitra/banner-documitra.webp",
    gallery: [
      "/projects/documitra/banner-documitra.webp",
      "/projects/documitra/web-1-documitra.png",
      "/projects/documitra/web-2-documitra.png",
      "/projects/documitra/web-3-documitra.webp",
      "/projects/documitra/web-4-documitra.webp",
      "/projects/documitra/web-5-documitra.png",
    ],
  },
};
