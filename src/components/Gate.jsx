import { useState } from "react";
import config from "../config.js";
import useNow from "../hooks/useNow.js";
import { splitDuration } from "../utils.js";

function Gift() {
  return (
    <svg className="gift" viewBox="0 0 200 200" aria-hidden="true">
      <rect x="42" y="98" width="116" height="84" rx="5" fill="#C94A6D" />
      <rect x="92" y="98" width="16" height="84" fill="#FFC76B" />
      <g className="gift__lid">
        <rect x="30" y="64" width="140" height="36" rx="7" fill="#FF6F91" />
        <rect x="92" y="64" width="16" height="36" fill="#FFC76B" />
        <path d="M100 64C70 14 34 38 62 64Z" fill="#FFC76B" />
        <path d="M100 64C130 14 166 38 138 64Z" fill="#F0A93E" />
        <circle cx="100" cy="62" r="9" fill="#FFD99A" />
      </g>
    </svg>
  );
}

export default function Gate({ onOpen, onDone }) {
  const g = config.gate;
  const now = useNow(1000);
  const [opening, setOpening] = useState(false);

  const preview = new URLSearchParams(window.location.search).has("preview");
  const unlockAt = config.unlockDate ? new Date(config.unlockDate) : null;
  const remaining = unlockAt ? unlockAt - now : 0;
  const locked = !preview && remaining > 0;
  const { days, hours, minutes, seconds } = splitDuration(remaining);

  const open = () => {
    if (locked || opening) return;
    setOpening(true);
    onOpen();
    setTimeout(onDone, 1250);
  };

  return (
    <section className={`gate${opening ? " is-opening" : ""}`} aria-label="Gift">
      <div className="gate__glow" />
      <button
        className="gate__gift"
        onClick={open}
        disabled={locked}
        aria-label={locked ? g.lockedTitle : g.button}
      >
        <Gift />
      </button>
      <h1 className="gate__title">{locked ? g.lockedTitle : g.title}</h1>
      {locked ? (
        <>
          <p className="gate__text">{g.lockedText}</p>
          <p className="gate__clock" aria-live="off">
            {days}d {hours}h {minutes}m {seconds}s
          </p>
        </>
      ) : (
        <button className="btn" onClick={open}>
          {g.button}
        </button>
      )}
      <span className="gate__flash" aria-hidden="true" />
    </section>
  );
}
