import config from "../config.js";
import { fill } from "../utils.js";

export default function Letter() {
  const l = config.letter;
  const vars = { name: config.herName };

  return (
    <section className="section" id="letter">
      <div className="wrap letter-layout">
        <h2 className="h2">{l.title}</h2>
        <article className="letter">
          {l.paragraphs.map((p, i) => (
            <p key={i}>{fill(p, vars)}</p>
          ))}
          <p className="letter__sign">
            {l.signoff}
            <br />
            {config.yourName}
          </p>
        </article>
      </div>
    </section>
  );
}
