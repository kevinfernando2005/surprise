import config from "../config.js";
import { fill } from "../utils.js";

export default function Finale({ unlocked, onReplay }) {
  const f = config.finale;

  return (
    <section className="section finale" id="finale">
      <div className="wrap finale__inner">
        {!unlocked ? (
          <p className="finale__lock">{f.lockedText}</p>
        ) : (
          <>
            <h2 className="h2">{f.title}</h2>
            <p className="finale__msg">{fill(f.message, { name: config.herName })}</p>
            <div className="tickets">
              {f.vouchers.map((v, i) => (
                <div className="ticket" key={i}>
                  <strong>{v.title}</strong>
                  <span>{v.details}</span>
                </div>
              ))}
            </div>
            <div className="actions">
              <button className="btn btn--ghost" onClick={onReplay}>
                {f.replay}
              </button>
            </div>
            <p className="footer">{fill(f.footer, { you: config.yourName })}</p>
          </>
        )}
      </div>
    </section>
  );
}
