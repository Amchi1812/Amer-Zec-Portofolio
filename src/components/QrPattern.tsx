import { useMemo } from "react";

const SIZE = 21;

/** Decorative QR-style pattern. Deterministic, not a scannable code. */
export default function QrPattern() {
  const cells = useMemo(() => {
    let seed = 7;
    const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const finders: [number, number][] = [
      [0, 0],
      [0, SIZE - 7],
      [SIZE - 7, 0],
    ];
    const out: boolean[] = [];
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const box = finders.find(([r0, c0]) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7);
        if (box) {
          const rr = r - box[0];
          const cc = c - box[1];
          const ring = rr === 0 || rr === 6 || cc === 0 || cc === 6;
          const core = rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4;
          out.push(ring || core);
        } else {
          out.push(rand() > 0.52);
        }
      }
    }
    return out;
  }, []);

  return (
    <div className="qr">
      {cells.map((on, i) => (
        <i key={i} className={on ? "on" : undefined} />
      ))}
    </div>
  );
}
