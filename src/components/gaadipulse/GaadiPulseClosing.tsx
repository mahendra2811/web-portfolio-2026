import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCheck } from "@fortawesome/free-solid-svg-icons";
import { faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import { gaadiPulseFaq } from "@/data/gaadipulse-landing";

const media = "/projects/gaadipulse";
const playUrl = "https://play.google.com/store/apps/details?id=com.pooniya.gaadipulse";

export function GaadiPulseClosing() {
  return (
    <>
      <section className="gp-trust">
        <div className="gp-trust-mark">
          <FontAwesomeIcon icon={faCheck} />
        </div>
        <div>
          <span className="gp-eyebrow">STRAIGHTFORWARD BY DESIGN</span>
          <h2>
            Share with <em>intention.</em>
          </h2>
          <p>
            Vehicle-specific Owner and Pilot permissions help keep each person&apos;s view relevant.
            Protected records and financial access are checked by the backend, while your team keeps
            a clear history of what was entered.
          </p>
        </div>
        <Link href="/privacy/gaadipulse">
          Read the privacy policy <FontAwesomeIcon icon={faArrowRight} />
        </Link>
      </section>

      <section className="gp-faq gp-section" id="faq">
        <div className="gp-section-heading">
          <span className="gp-eyebrow">GOOD TO KNOW</span>
          <h2>
            Questions, <em>answered.</em>
          </h2>
          <p>Clear answers about what GaadiPulse can do today.</p>
        </div>
        <div className="gp-faq-list">
          {gaadiPulseFaq.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span>+</span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="gp-final-cta">
        <div className="gp-cta-icon">
          <Image src={`${media}/icon.png`} alt="" fill sizes="72px" />
        </div>
        <span className="gp-eyebrow">MAKE ROOM FOR THE ROAD AHEAD</span>
        <h2>
          Your vehicles.
          <br />
          Your records. <em>Your control.</em>
        </h2>
        <p>
          Start organizing vehicle details, reviewing expenses and managing shared access with
          GaadiPulse.
        </p>
        <a className="gp-button gp-button-primary" href={playUrl} target="_blank" rel="noreferrer">
          <FontAwesomeIcon icon={faGooglePlay} /> Download on Google Play{" "}
          <FontAwesomeIcon icon={faArrowRight} />
        </a>
        <span className="gp-cta-note">Live now · Public download on Google Play</span>
      </section>

      <footer className="gp-footer">
        <a className="gp-brand" href="#top">
          <Image src={`${media}/logo.png`} alt="GaadiPulse" width={160} height={48} />
        </a>
        <p>Every Vehicle. Every Detail.</p>
        <nav aria-label="Footer navigation">
          <a href="#features">Features</a>
          <a href="#insights">Insights</a>
          <a href="#reports">Reports</a>
          <a href="#technology">Technology</a>
          <a href="#future">Future</a>
          <a href="#roles">Owner & Pilot</a>
          <a href="#faq">FAQs</a>
          <a href={playUrl} target="_blank" rel="noreferrer">
            Google Play
          </a>
          <a href="mailto:mahendrapuniya92@gmail.com">Contact</a>
          <Link href="/privacy/gaadipulse">Privacy</Link>
          <Link href="/privacy/gaadipulse/account-deletion">Account deletion</Link>
          <Link href="/">Developer portfolio</Link>
        </nav>
        <small>© {new Date().getFullYear()} GaadiPulse · Built by Mahendra Singh Puniya</small>
      </footer>
    </>
  );
}
