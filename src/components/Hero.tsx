import { useEffect, useRef } from "react";
import { marquee, profile } from "../data";

export default function Hero() {
  const diagram = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine) return;
    const onMove = (e: PointerEvent) => {
      if (reduced.matches || !diagram.current) return;
      const x = (e.clientX / innerWidth - 0.5) * 14;
      const y = (e.clientY / innerHeight - 0.5) * 10;
      diagram.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <section className="hero wrap" id="top">
        <div className="stagger">
          <div className="eyebrow">Full-stack developer · student</div>
          <h1>
            I think in <span className="accent">systems.</span>
            <span className="dim">Then I build them.</span>
          </h1>
          <p className="hero-copy">
            I’m Amer Zec, a third-year Computer and Information Technology student from Bosnia and Herzegovina. I
            build full-stack products end to end — from the database schema and the API contract to the screen
            someone actually touches.
          </p>
          <div className="actions">
            <a className="button" href="#digitalmenu">
              See DigitalMenu <span aria-hidden="true">↓</span>
            </a>
            <a className="ghost-button" href={profile.github} target="_blank" rel="noopener">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>Featured builds</dt>
              <dd>DigitalMenu · BookIt</dd>
            </div>
            <div>
              <dt>Core stack</dt>
              <dd>.NET · React · PostgreSQL</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Bosnia &amp; Herzegovina</dd>
            </div>
          </dl>
        </div>

        <div
          className="architecture"
          ref={diagram}
          role="img"
          aria-label="Diagram of the layers behind DigitalMenu: React client, .NET API, JWT roles and PostgreSQL"
        >
          <span className="architecture-label">system / digitalmenu</span>
          <svg viewBox="0 0 500 470" fill="none" aria-hidden="true">
            <path d="M101 116L250 52L398 128L250 198L101 116Z" stroke="rgba(25,203,184,.55)" />
            <path d="M101 116V260L250 345V198M398 128V267L250 345" stroke="rgba(25,203,184,.3)" />
            <path className="flow" d="M250 52V198" stroke="rgba(244,201,93,.6)" strokeDasharray="4 7" />
            <path d="M54 206L250 345L446 238" stroke="rgba(227,233,237,.12)" strokeDasharray="2 9" />
            <path d="M55 350L250 460L446 352M250 345V460" stroke="rgba(227,233,237,.08)" />
          </svg>
          <div className="node node-auth">
            <span>◈</span>
            <strong>JWT / ROLES</strong>
          </div>
          <div className="node node-api">
            <span>⌘</span>
            <strong>API / .NET</strong>
          </div>
          <div className="node node-data">
            <span>▤</span>
            <strong>POSTGRES</strong>
          </div>
          <div className="node node-product">
            <span>▦</span>
            <strong>MENU / REACT</strong>
          </div>
          <span className="side-label left">request → response</span>
          <span className="side-label right">layers stay legible</span>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>
    </>
  );
}
