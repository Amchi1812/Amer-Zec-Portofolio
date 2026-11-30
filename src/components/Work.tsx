import { bookIt } from "../data";
import DigitalMenuCase from "./DigitalMenuCase";
import Reveal from "./Reveal";
import TodoDemo from "./TodoDemo";

export default function Work() {
  return (
    <section id="work" className="section wrap">
      <Reveal className="section-heading">
        <div>
          <div className="eyebrow">02 / workbench</div>
          <h2>Built to understand.</h2>
        </div>
        <p>Projects are where concepts stop being vocabulary and start having consequences.</p>
      </Reveal>

      <DigitalMenuCase />

      <Reveal as="article" className="project">
        <div className="project-visual">
          <div className="visual-title">
            <span>case study / 02 · bookit</span>
            <span>in progress</span>
          </div>
          <div className="system-map">
            <div className="map-box main">◈ JWT / ROLES</div>
            <div className="map-row">
              <div className="map-box">
                ⌘<br />
                ASP.NET CORE 8<br />
                WEB API
              </div>
              <div className="map-box">
                ▤<br />
                SQL SERVER<br />
                EF CORE
              </div>
            </div>
            <div className="map-box flow">⚡ RESERVATION FLOW</div>
            <div className="map-box client">FLUTTER CLIENT</div>
          </div>
        </div>
        <div className="project-content">
          <div>
            <div className="flag">mobile + api</div>
            <h3>BookIt</h3>
            <p>
              A restaurant reservation system built as a study in roles, flows, and the boundary between a request and
              a real booking.
            </p>
            <div className="checks compact">
              {bookIt.checks.map((c) => (
                <p key={c}>{c}</p>
              ))}
            </div>
          </div>
          <div>
            <div className="tags">
              {bookIt.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <div className="case-links">
              <a className="ghost-button" href={bookIt.repo} target="_blank" rel="noopener">
                View repo <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="small-grid">
        <Reveal as="article" className="small-card">
          <div className="eyebrow">small, useful</div>
          <h3>A vanilla To-Do</h3>
          <p>
            A deliberately simple HTML, CSS and JavaScript app — the kind of project that teaches you what the browser
            is actually doing. Try it:
          </p>
          <TodoDemo />
        </Reveal>
        <Reveal as="article" className="small-card">
          <div className="flag">next layers</div>
          <h3>The map keeps getting wider.</h3>
          <p>
            Alongside building, I’m growing a practical foundation in networking, cloud and DevOps, and in the data
            structures underneath databases — Bloom filters and hash joins included. Not as a checklist, but as
            connected pieces of how software moves and survives.
          </p>
          <div className="tags">
            {["Networking", "AWS / DevOps", "CI/CD", "Database internals"].map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
