import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowTrendUp,
  faChartLine,
  faCodeBranch,
  faDatabase,
  faGlobe,
  faLink,
  faMobileScreenButton,
  faRocket,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import {
  gaadiPulseBusinessOptions,
  gaadiPulseFutureOpportunities,
  gaadiPulseSectionCopy,
  gaadiPulseTechnology,
} from "@/data/gaadipulse-landing";
import { cn } from "@/lib/utils";

const technologyIcons = {
  mobile: faMobileScreenButton,
  database: faDatabase,
  shield: faShieldHalved,
  code: faCodeBranch,
  chart: faChartLine,
  delivery: faRocket,
} as const;

const futureIcons = {
  insights: faArrowTrendUp,
  integration: faLink,
  global: faGlobe,
} as const;

export function GaadiPulseTechnologyAndFuture() {
  const technology = gaadiPulseSectionCopy.technology;
  const future = gaadiPulseSectionCopy.future;
  const business = gaadiPulseSectionCopy.business;

  return (
    <>
      <section className="gp-section gp-technology" id="technology">
        <div className="gp-section-heading">
          <span className="gp-eyebrow">{technology.eyebrow}</span>
          <h2>
            {technology.titleStart} <em>{technology.titleAccent}</em>
          </h2>
          <p>{technology.description}</p>
        </div>
        <div className="gp-technology-grid">
          {gaadiPulseTechnology.map((item) => (
            <article key={item.title} className={cn("gp-technology-card", `gp-tone-${item.tone}`)}>
              <span className="gp-color-icon" aria-hidden="true">
                <FontAwesomeIcon icon={technologyIcons[item.icon]} />
              </span>
              <h3>{item.title}</h3>
              <strong>{item.stack}</strong>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gp-section gp-future" id="future">
        <div className="gp-section-heading">
          <span className="gp-eyebrow">{future.eyebrow}</span>
          <h2>
            {future.titleStart} <em>{future.titleAccent}</em>
          </h2>
          <p>{future.description}</p>
        </div>
        <div className="gp-future-grid">
          {gaadiPulseFutureOpportunities.map((item) => (
            <article key={item.title} className={cn("gp-future-card", `gp-tone-${item.tone}`)}>
              <span className="gp-color-icon" aria-hidden="true">
                <FontAwesomeIcon icon={futureIcons[item.icon]} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        <div className="gp-business-panel" id="business">
          <div>
            <span className="gp-eyebrow">{business.eyebrow}</span>
            <h3>{business.title}</h3>
            <p>{business.description}</p>
          </div>
          <div className="gp-business-list">
            {gaadiPulseBusinessOptions.map((item, index) => (
              <article key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
