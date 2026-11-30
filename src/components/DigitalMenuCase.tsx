import { useState } from "react";
import { digitalMenu, sampleMenu } from "../data";
import QrPattern from "./QrPattern";
import Reveal from "./Reveal";

function PhoneMockup() {
  const [tab, setTab] = useState(0);
  return (
    <div className="phone">
      <div className="phone-notch" />
      <div className="menu-screen">
        <div className="menu-hero">
          <span className="menu-kicker">Menu</span>
          <span className="menu-title">Verdana Bistro</span>
        </div>
        <div className="menu-tabs" role="tablist" aria-label="Sample menu categories">
          {sampleMenu.tabs.map((t, i) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === i}
              className={tab === i ? "active" : undefined}
              onClick={() => setTab(i)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="menu-items" key={tab}>
          {sampleMenu.items[tab].map((item) => (
            <div className="menu-item" key={item.name}>
              <div className={`menu-thumb t${item.thumb}`} />
              <div className="menu-meta">
                <b>{item.name}</b>
                <small>{item.note}</small>
                <span className="allergens">
                  {item.allergens.map((a) => (
                    <i key={a}>{a}</i>
                  ))}
                </span>
              </div>
              <span className="price">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function DigitalMenuCase() {
  return (
    <>
      <Reveal as="article" className="case" id="digitalmenu">
        <div className="case-visual">
          <div className="visual-title">
            <span>case study / 01</span>
            <span className="live-dot">multi-tenant</span>
          </div>

          <div className="device-stage">
            <PhoneMockup />

            <div className="qr-card" aria-hidden="true">
              <QrPattern />
              <span>scan → /menu/verdana-bistro</span>
            </div>

            <div className="admin-card" aria-hidden="true">
              <div className="admin-head">
                <span>admin / items</span>
                <span>drag to reorder</span>
              </div>
              <div className="admin-row">
                <i>⋮⋮</i>Burrata &amp; tomato<span className="pill on">live</span>
              </div>
              <div className="admin-row lifted">
                <i>⋮⋮</i>Mushroom soup<span className="pill on">live</span>
              </div>
              <div className="admin-row">
                <i>⋮⋮</i>Beef carpaccio<span className="pill">hidden</span>
              </div>
            </div>
          </div>
          <p className="visual-note">Illustration with sample data. Each restaurant gets its own themed menu.</p>
        </div>

        <div className="case-content">
          <div className="flag">flagship build · full-stack</div>
          <h3>DigitalMenu</h3>
          <p className="case-lead">
            A multi-tenant QR menu platform for restaurants. Guests scan a code and get a fast, branded menu; staff
            update dishes, prices and availability from an admin panel, without reprinting anything.
          </p>

          <div className="checks">
            {digitalMenu.checks.map((c) => (
              <p key={c.title}>
                <b>{c.title}</b> {c.body}
              </p>
            ))}
          </div>

          <div className="tags">
            {digitalMenu.tags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>

          <div className="case-links">
            <a className="button" href={digitalMenu.frontendRepo} target="_blank" rel="noopener">
              Frontend repo <span aria-hidden="true">↗</span>
            </a>
            <a className="ghost-button" href={digitalMenu.backendRepo} target="_blank" rel="noopener">
              Backend repo <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </Reveal>

      <Reveal as="ol" className="flow-steps" aria-label="How DigitalMenu works">
        {digitalMenu.steps.map((s, i) => (
          <li key={s.title}>
            <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
            <h4>{s.title}</h4>
            <p>{s.body}</p>
          </li>
        ))}
      </Reveal>
    </>
  );
}
