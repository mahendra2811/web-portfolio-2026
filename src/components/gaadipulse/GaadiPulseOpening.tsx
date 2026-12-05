import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCheck } from "@fortawesome/free-solid-svg-icons";
import { faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const media = "/projects/gaadipulse";
const playUrl = "https://play.google.com/store/apps/details?id=com.pooniya.gaadipulse";
const nav = [
  ["Overview", "#top"],
  ["Features", "#features"],
  ["Insights", "#insights"],
  ["Reports", "#reports"],
  ["Technology", "#technology"],
  ["Future", "#future"],
  ["FAQs", "#faq"],
] as const;

export function GaadiPulseOpening() {
  return (
    <>
      <header className="gp-nav">
        <a className="gp-brand" href="#top" aria-label="GaadiPulse home">
          <Image src={`${media}/logo.png`} alt="GaadiPulse" width={190} height={58} priority />
        </a>
        <nav aria-label="Main navigation">
          {nav.map(([name, href]) => (
            <a key={href} href={href}>
              {name}
            </a>
          ))}
        </nav>
        <div className="gp-header-actions">
          <ThemeToggle />
          <a className="gp-nav-cta" href={playUrl} target="_blank" rel="noreferrer">
            <FontAwesomeIcon icon={faGooglePlay} /> Download App
          </a>
        </div>
      </header>

      <section className="gp-hero">
        <div className="gp-hero-grid">
          <div className="gp-hero-copy">
            <span className="gp-eyebrow">
              <span /> VEHICLE RECORDS, MADE CLEAR
            </span>
            <h1>
              Every vehicle.
              <br />
              <em>Every detail.</em>
            </h1>
            <p className="gp-lead">
              Complete control in one place. Manage vehicles, track fuel and charging expenses,
              organize service records, and understand vehicle activity with GaadiPulse.
            </p>
            <div className="gp-actions">
              <a
                className="gp-button gp-button-primary"
                href={playUrl}
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon icon={faGooglePlay} /> Get it on Google Play{" "}
                <FontAwesomeIcon icon={faArrowRight} />
              </a>
              <a className="gp-button gp-button-secondary" href="#features">
                Explore features <span>↓</span>
              </a>
            </div>
            <p className="gp-availability gp-live-status">
              <span aria-hidden="true" /> Live on Google Play · Available for public download
            </p>
            <div className="gp-proof">
              <span>
                <FontAwesomeIcon icon={faCheck} /> Vehicle-wise records
              </span>
              <span>
                <FontAwesomeIcon icon={faCheck} /> Configurable access
              </span>
              <span>
                <FontAwesomeIcon icon={faCheck} /> Android app
              </span>
            </div>
          </div>
          <div className="gp-hero-art">
            <div className="gp-hero-glow" />
            <div className="gp-hero-banner">
              <Image
                src={`${media}/hero-editorial.webp`}
                alt="Illustrated group of motorcycles, cars, trucks, tractors and machinery"
                fill
                priority
                sizes="(max-width: 800px) 95vw, 620px"
              />
            </div>
            <div className="gp-hero-phone">
              <Image
                className="gp-hero-screenshot"
                src={`${media}/screenshot/Screenshot_1795781638.png`}
                alt="GaadiPulse Home screen showing a demo vehicle and quick entry actions"
                width={1080}
                height={2424}
                priority
                sizes="(max-width: 800px) 70vw, 320px"
              />
            </div>
            <div className="gp-float-card gp-float-top">
              <b>One digital garage</b>
              <small>Vehicles · fuel · expenses</small>
            </div>
            <div className="gp-float-card gp-float-bottom">
              <b>Owner + Pilot</b>
              <small>Access by vehicle</small>
            </div>
          </div>
        </div>
        <a className="gp-scroll" href="#overview">
          SCROLL TO EXPLORE <span />
        </a>
      </section>

      <section className="gp-ribbon" id="overview">
        <div>
          {["GARAGE", "FUEL & CHARGING", "EXPENSES", "REMINDERS", "OWNER + PILOT", "REPORTS"].map(
            (x) => (
              <span key={x}>
                {x}
                <i>✳</i>
              </span>
            ),
          )}
        </div>
      </section>

      <section className="gp-section gp-problem">
        <div className="gp-section-heading">
          <span className="gp-eyebrow">LESS SCATTER. MORE CLARITY.</span>
          <h2>
            Vehicle details shouldn’t live <em>everywhere.</em>
          </h2>
          <p>
            Paper notes, spreadsheets and message threads make it hard to see a vehicle’s history.
            GaadiPulse gives owners and drivers one place to record details and review them later.
          </p>
        </div>
        <div className="gp-problem-grid">
          <article>
            <span>01</span>
            <h3>Scattered records</h3>
            <p>Fuel, repairs and service notes are easy to lose across notebooks and chats.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Hard-to-compare costs</h3>
            <p>Vehicle-wise entries make operating expenses easier to revisit and compare.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Limited shared visibility</h3>
            <p>Vehicle-level Pilot access helps owners review submitted records with their team.</p>
          </article>
        </div>
      </section>
    </>
  );
}
