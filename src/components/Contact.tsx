import { useState } from "react";
import { profile } from "../data";
import Reveal from "./Reveal";

export default function Contact() {
  const [notice, setNotice] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setNotice("Email address copied.");
    } catch {
      setNotice(`Copy failed — the address is ${profile.email}`);
    }
  };

  return (
    <section id="contact" className="section wrap">
      <Reveal className="contact">
        <div className="contact-grid">
          <div>
            <div className="eyebrow">04 / open channel</div>
            <h2>Have a system worth thinking through?</h2>
          </div>
          <div>
            <p>
              I’m open to internships, collaborations and thoughtful conversations about software and the work between
              an idea and a working product.
            </p>
            <div className="contact-links">
              <a className="contact-button" href={`mailto:${profile.email}`}>
                {profile.email} <span aria-hidden="true">↗</span>
              </a>
              <a className="contact-button alt" href={profile.github} target="_blank" rel="noopener">
                {profile.githubHandle} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <button className="copy-mail" type="button" onClick={copy}>
              Copy email address
            </button>
            <p className="mail-notice" role="status" aria-live="polite">
              {notice}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
