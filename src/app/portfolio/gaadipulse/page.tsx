import type { Metadata } from "next";
import { GaadiPulseOpening } from "@/components/gaadipulse/GaadiPulseOpening";
import { GaadiPulseRecords } from "@/components/gaadipulse/GaadiPulseRecords";
import { GaadiPulseInsightStory } from "@/components/gaadipulse/GaadiPulseInsightStory";
import { GaadiPulsePeople } from "@/components/gaadipulse/GaadiPulsePeople";
import { GaadiPulseGallery } from "@/components/gaadipulse/GaadiPulseGallery";
import { GaadiPulseTechnologyAndFuture } from "@/components/gaadipulse/GaadiPulseTechnologyAndFuture";
import { GaadiPulseClosing } from "@/components/gaadipulse/GaadiPulseClosing";
import "./gaadipulse.css";

const media = "/projects/gaadipulse";

export const metadata: Metadata = {
  title: "GaadiPulse — Every Vehicle. Every Detail.",
  description:
    "Organize your vehicle garage, fuel and charging entries, expenses, reminders and shared access in one place with GaadiPulse.",
  alternates: { canonical: "https://pooniya.com/portfolio/gaadipulse" },
  openGraph: {
    title: "GaadiPulse — Every Vehicle. Every Detail.",
    description: "A clearer way to keep up with the vehicles you depend on.",
    url: "https://pooniya.com/portfolio/gaadipulse",
    images: [`${media}/hero-editorial.webp`],
  },
};

export default function GaadiPulsePage() {
  return (
    <main className="gp-page" id="top">
      <GaadiPulseOpening />
      <GaadiPulseRecords />
      <GaadiPulseInsightStory />
      <GaadiPulsePeople />
      <GaadiPulseGallery />
      <GaadiPulseTechnologyAndFuture />
      <GaadiPulseClosing />
    </main>
  );
}
