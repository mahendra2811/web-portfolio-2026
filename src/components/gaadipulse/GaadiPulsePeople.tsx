import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const media = "/projects/gaadipulse";
const playUrl = "https://play.google.com/store/apps/details?id=com.pooniya.gaadipulse";

export function GaadiPulsePeople() {
  return (
    <>
      <section className="gp-role-section" id="roles">
        <div className="gp-role-header">
          <span className="gp-eyebrow">SHARED VEHICLES, CLEAR RESPONSIBILITIES</span>
          <h2>
            Owner & Pilot.
            <br />
            <em>Access that fits.</em>
          </h2>
          <p>
            Owners decide what each Pilot can add and what vehicle information they can view.
            Permissions are managed per vehicle.
          </p>
        </div>
        <div className="gp-role-cards">
          <article>
            <span className="gp-role-icon">O</span>
            <h3>Owner</h3>
            <p>
              Manage vehicles, assign Pilots, configure access, and review permitted fuel, expense,
              history and insight records.
            </p>
          </article>
          <div className="gp-role-flow">
            <span>Assign vehicle</span>
            <i>→</i>
            <span>Set permissions</span>
            <i>→</i>
            <span>Review records</span>
          </div>
          <article>
            <span className="gp-role-icon gp-role-pilot">P</span>
            <h3>Pilot</h3>
            <p>
              Access assigned vehicles, submit permitted fuel, charging, expense or meter records,
              and view history when allowed.
            </p>
          </article>
        </div>
        <div className="gp-banner-frame gp-role-banner">
          <Image
            src={`${media}/collaboration-editorial.webp`}
            alt="Concept artwork of an owner and driver with shared vehicles"
            fill
            sizes="(max-width: 700px) 95vw, 1000px"
          />
        </div>
      </section>

      <section className="gp-fleet">
        <div className="gp-fleet-copy">
          <span className="gp-eyebrow">FOR WORK VEHICLES & FLEETS</span>
          <h2>
            Know which vehicle has <em>which record.</em>
          </h2>
          <p>
            Bring commercial vehicles and multiple drivers into a shared record-keeping routine.
            Review fuel, expenses and available performance history vehicle by vehicle.
          </p>
          <a className="gp-text-link" href="#use-cases">
            Explore use cases <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
        <div className="gp-banner-frame">
          <Image
            src={`${media}/hero-editorial.webp`}
            alt="Concept artwork of several vehicle types managed together"
            fill
            sizes="(max-width: 700px) 95vw, 700px"
          />
        </div>
      </section>

      <section className="gp-section gp-use-cases" id="use-cases">
        <div className="gp-section-heading">
          <span className="gp-eyebrow">BUILT FOR THE VEHICLES YOU RELY ON</span>
          <h2>
            One logbook for <em>many journeys.</em>
          </h2>
        </div>
        <div className="gp-use-grid">
          {[
            [
              "Personal owners",
              "Cars, motorcycles and scooters with fuel, expenses and service history.",
            ],
            ["Electric vehicle owners", "Charging expenses, energy entries and recorded history."],
            [
              "Transport & fleet owners",
              "Multiple commercial vehicles, driver access and vehicle-wise operating records.",
            ],
            ["Taxi & cab operators", "Vehicle expenses and records submitted by assigned drivers."],
            ["Agriculture", "Tractors and supported equipment with fuel and usage records."],
            [
              "Construction & machinery",
              "Organize expenses and supported usage records for work machinery.",
            ],
          ].map(([title, desc]) => (
            <article key={title}>
              <span>✳</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="gp-how" id="how-it-works">
        <div className="gp-how-inner">
          <div className="gp-section-heading">
            <span className="gp-eyebrow">A SIMPLE ROUTINE</span>
            <h2>
              Set it up once.
              <br />
              <em>Keep it current.</em>
            </h2>
            <p>
              GaadiPulse turns scattered vehicle details into records you can revisit when it
              matters.
            </p>
            <a className="gp-text-link" href={playUrl} target="_blank" rel="noreferrer">
              Download on Google Play <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
          <div className="gp-steps">
            {[
              ["01", "Create your account", "Sign in to create your personal vehicle workspace."],
              ["02", "Add a vehicle", "Choose a supported category and enter the vehicle details."],
              ["03", "Record activity", "Add fuel, charging, expense and meter entries as needed."],
              [
                "04",
                "Share and review",
                "Assign a Pilot with specific permissions, then review records and available reports.",
              ],
            ].map(([num, title, desc]) => (
              <article key={num}>
                <span>{num}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
