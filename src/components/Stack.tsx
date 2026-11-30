import { layers } from "../data";
import Reveal from "./Reveal";

export default function Stack() {
  return (
    <section id="stack" className="band">
      <div className="section wrap">
        <Reveal className="two-col">
          <div>
            <div className="eyebrow">03 / stack trace</div>
            <h2>Tools are choices.</h2>
          </div>
          <p className="lead muted">
            I reach for tools that make a system easier to reason about. The stack matters, but the decisions between
            the tools matter more.
          </p>
        </Reveal>
        <Reveal className="layers">
          {layers.map((layer, i) => (
            <div className="layer" key={layer.title}>
              <span className="layer-number">{String(i + 1).padStart(2, "0")}</span>
              <h3>{layer.title}</h3>
              <p>
                {layer.lines[0]}
                <br />
                {layer.lines[1]}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
