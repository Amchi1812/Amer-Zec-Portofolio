import Reveal from "./Reveal";

const facts = [
  { label: "Based in", value: "Bosnia and Herzegovina" },
  { label: "Focus", value: "Full-stack development" },
  { label: "Currently", value: "Third-year student" },
];

export default function About() {
  return (
    <section id="about" className="band">
      <div className="section wrap two-col">
        <Reveal>
          <div className="eyebrow">01 / orientation</div>
          <h2>Curiosity is an engineering tool.</h2>
        </Reveal>
        <Reveal>
          <p className="lead">
            I like seeing the whole shape of a product: the interface someone touches, the API that carries their
            intent, the data model underneath, and the infrastructure that keeps it all running.
          </p>
          <p className="body-copy">
            That means asking <em>why</em> before asking <em>how</em>. Authorization, edge cases and naming are part
            of the experience, not an afterthought. I’m still a student, but I build things that real people could
            use — and I learn the most when they do.
          </p>
          <div className="facts">
            {facts.map((f) => (
              <div className="fact" key={f.label}>
                <span className="fact-label">{f.label}</span>
                <span className="fact-value">{f.value}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
