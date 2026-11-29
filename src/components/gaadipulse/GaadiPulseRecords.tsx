import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faBolt,
  faChartLine,
  faCircleQuestion,
  faFileLines,
  faGaugeHigh,
  faKey,
  faLanguage,
  faListCheck,
  faScrewdriverWrench,
  faTruck,
  faWallet,
} from "@fortawesome/free-solid-svg-icons";
import { gaadiPulseCapabilities, gaadiPulseFeatures } from "@/data/gaadipulse-landing";

const media = "/projects/gaadipulse";
const capabilityIcons = {
  garage: faTruck,
  energy: faBolt,
  expenses: faWallet,
  meter: faGaugeHigh,
  access: faKey,
  insights: faChartLine,
  reports: faFileLines,
  service: faScrewdriverWrench,
  reminders: faListCheck,
  notifications: faBell,
  language: faLanguage,
  help: faCircleQuestion,
} as const;
export function GaadiPulseRecords() {
  return (
    <>
      <section className="gp-section gp-feature-section" id="features">
        <div className="gp-section-heading">
          <span className="gp-eyebrow">THE WHOLE PICTURE</span>
          <h2>
            Everything your vehicle
            <br />
            <em>records need.</em>
          </h2>
          <p>Practical tools for keeping everyday vehicle details organized, all in one place.</p>
        </div>
        <div className="gp-capability-grid">
          {gaadiPulseCapabilities.map((capability) => (
            <article key={capability.title}>
              <span>
                <FontAwesomeIcon icon={capabilityIcons[capability.icon]} />
              </span>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
        <div className="gp-feature-grid">
          {gaadiPulseFeatures.slice(0, 3).map((feature, index) => (
            <article
              className={`gp-feature-card ${index === 0 ? "gp-feature-wide" : ""}`}
              key={feature.number}
            >
              <div className="gp-feature-info">
                <span className="gp-feature-number">
                  {feature.number} / {feature.tag}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
              <div className="gp-feature-image">
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  sizes="(max-width: 700px) 90vw, 540px"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gp-split-section">
        <div className="gp-split-copy">
          <span className="gp-eyebrow">YOUR DIGITAL GARAGE</span>
          <h2>
            One account.
            <br />
            <em>Every vehicle.</em>
          </h2>
          <p>
            Add and organize vehicles, set up their details, then switch between them to keep each
            vehicle’s fuel and expense records in its own history.
          </p>
          <ul>
            <li>Choose from supported vehicle categories</li>
            <li>Keep vehicle details and activity together</li>
            <li>Review records one vehicle at a time</li>
          </ul>
        </div>
        <div className="gp-banner-frame">
          <Image
            src={`${media}/hero-editorial.webp`}
            alt="Concept artwork of vehicles in a shared digital garage"
            fill
            sizes="(max-width: 700px) 95vw, 700px"
          />
        </div>
      </section>

      <section className="gp-section gp-operations">
        <div className="gp-section-heading">
          <span className="gp-eyebrow">THE DAY-TO-DAY LOGBOOK</span>
          <h2>
            Fuel, charging and expenses—<em>kept together.</em>
          </h2>
          <p>
            Record operating activity as it happens and return to the vehicle’s history when you
            need context.
          </p>
        </div>
        <div className="gp-operation-grid">
          <article>
            <Image
              src={`${media}/energy-editorial.webp`}
              alt="Concept artwork of fuel and charging stations"
              width={1672}
              height={941}
            />
            <span>01 / ENERGY</span>
            <h3>Fuel & charging records</h3>
            <p>
              Record dates, quantities, costs and meter values for fills or charging sessions.
              Review entries over time.
            </p>
          </article>
          <article>
            <Image
              src={`${media}/expenses-editorial.webp`}
              alt="Concept artwork of vehicle service and expense materials"
              width={1672}
              height={941}
            />
            <span>02 / COSTS</span>
            <h3>Vehicle expenses</h3>
            <p>
              Keep service, repairs, tyres, tolls, parking and other vehicle expenses associated
              with the right vehicle.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
