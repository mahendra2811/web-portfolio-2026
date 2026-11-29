import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faChartLine,
  faFileCsv,
  faFilePdf,
  faFilter,
  faLayerGroup,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";
import {
  gaadiPulseInsightHighlights,
  gaadiPulseReportFormats,
  gaadiPulseSectionCopy,
} from "@/data/gaadipulse-landing";
import { cn } from "@/lib/utils";

const insightIcons = {
  chart: faChartLine,
  filter: faFilter,
  compare: faLayerGroup,
  signal: faLightbulb,
} as const;

const reportIcons = { pdf: faFilePdf, csv: faFileCsv } as const;

export function GaadiPulseInsightStory() {
  const copy = gaadiPulseSectionCopy.insights;
  const reports = gaadiPulseSectionCopy.reports;

  return (
    <>
      <section className="gp-insights gp-insights-expanded" id="insights">
        <div className="gp-insights-copy">
          <span className="gp-eyebrow">{copy.eyebrow}</span>
          <h2>
            {copy.titleStart} <em>{copy.titleAccent}</em>
          </h2>
          <p>{copy.description}</p>
          <div className="gp-insight-highlights">
            {gaadiPulseInsightHighlights.map((item) => (
              <article
                key={item.title}
                className={cn("gp-insight-highlight", `gp-tone-${item.tone}`)}
              >
                <span className="gp-color-icon" aria-hidden="true">
                  <FontAwesomeIcon icon={insightIcons[item.icon]} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <figure className="gp-insight-figure">
          <div className="gp-banner-frame gp-insight-banner">
            <Image
              src="/projects/gaadipulse/insights-editorial.webp"
              alt="Vehicles alongside abstract coloured lines representing organized records and trends"
              fill
              sizes="(max-width: 700px) 95vw, 760px"
            />
          </div>
          <figcaption>{copy.imageCaption}</figcaption>
        </figure>
      </section>

      <section className="gp-section gp-report-section" id="reports">
        <div className="gp-section-heading">
          <span className="gp-eyebrow">{reports.eyebrow}</span>
          <h2>
            {reports.titleStart} <em>{reports.titleAccent}</em>
          </h2>
          <p>{reports.description}</p>
        </div>
        <div className="gp-report-grid">
          {gaadiPulseReportFormats.map((format) => (
            <article key={format.label} className={cn("gp-report-card", `gp-tone-${format.tone}`)}>
              <span className="gp-color-icon" aria-hidden="true">
                <FontAwesomeIcon icon={reportIcons[format.icon]} />
              </span>
              <div>
                <h3>{format.label}</h3>
                <p>{format.purpose}</p>
                <small>{format.details}</small>
              </div>
              <FontAwesomeIcon className="gp-report-arrow" icon={faArrowRight} aria-hidden="true" />
            </article>
          ))}
        </div>
        <p className="gp-report-note">{reports.note}</p>
      </section>
    </>
  );
}
