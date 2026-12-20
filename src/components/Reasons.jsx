import { useState } from "react";
import config from "../config.js";

export default function Reasons() {
  const r = config.reasons;
  const [i, setI] = useState(0);
  const next = () => setI((n) => (n + 1) % r.items.length);

  return (
    <section className="section reasons" id="reasons">
      <div className="wrap reasons__inner">
        <h2 className="h2">{r.title}</h2>
        <div className="deck">
          <button className="deck__card" key={i} onClick={next} aria-live="polite">
            {r.items[i]}
          </button>
        </div>
        <p className="muted">
          {r.hint}. {i + 1} of {r.items.length}.
        </p>
      </div>
    </section>
  );
}
