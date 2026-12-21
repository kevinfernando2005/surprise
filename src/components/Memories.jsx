import { useState } from "react";
import config from "../config.js";
import { formatDate } from "../utils.js";

function Photo({ src, alt }) {
  const [failed, setFailed] = useState(!src);
  if (failed) {
    return (
      <div className="photo photo--empty" role="img" aria-label={alt}>
        <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
          <path d="M32 52 13 33a10.5 10.5 0 0 1 19-8.5A10.5 10.5 0 0 1 51 33z" fill="rgba(255,255,255,.85)" />
        </svg>
      </div>
    );
  }
  return <img className="photo" src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

export default function Memories() {
  const m = config.memories;
  return (
    <section className="section" id="memories">
      <div className="wrap">
        <h2 className="h2">{m.title}</h2>
        <div className="memories">
          {m.items.map((item, i) => (
            <figure className="memory" key={i}>
              <div className="memory__frame">
                <Photo src={item.photo} alt={item.title} />
              </div>
              <figcaption>
                <strong>{item.title}</strong>
                <span>{formatDate(item.date)}</span>
                <em>{item.text}</em>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
