import { useEffect, useRef, useState } from "react";
import config from "../config.js";

const CANDLE_MIN_X = 100;
const CANDLE_MAX_X = 220;

export default function Cake({ onAllOut }) {
  const c = config.cake;
  const count = Math.max(1, c.candles);
  const [lit, setLit] = useState(() => Array(count).fill(true));
  const [listening, setListening] = useState(false);
  const stopMic = useRef(null);
  const fired = useRef(false);
  const onAllOutRef = useRef(onAllOut);
  onAllOutRef.current = onAllOut;

  const remaining = lit.filter(Boolean).length;
  const allOut = remaining === 0;

  const xs = Array.from({ length: count }, (_, i) =>
    count === 1 ? 160 : CANDLE_MIN_X + (i * (CANDLE_MAX_X - CANDLE_MIN_X)) / (count - 1)
  );

  const blowOne = (i) => setLit((l) => l.map((v, idx) => (idx === i ? false : v)));

  const blowAll = () => {
    lit.forEach((on, i) => {
      if (on) setTimeout(() => blowOne(i), i * 140);
    });
  };

  useEffect(() => {
    if (allOut && !fired.current) {
      fired.current = true;
      setTimeout(() => onAllOutRef.current(), 500);
    }
  }, [allOut]);

  useEffect(() => () => stopMic.current?.(), []);

  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(analyser);
      const data = new Uint8Array(analyser.fftSize);
      let raf;
      let hits = 0;

      const stop = () => {
        cancelAnimationFrame(raf);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close();
        setListening(false);
        stopMic.current = null;
      };
      stopMic.current = stop;
      setListening(true);

      const tick = () => {
        analyser.getByteTimeDomainData(data);
        let peak = 0;
        for (const v of data) peak = Math.max(peak, Math.abs(v - 128));
        hits = peak > 70 ? hits + 1 : 0;
        if (hits >= 3) {
          stop();
          blowAll();
          return;
        }
        raf = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setListening(false);
    }
  };

  return (
    <section className="section cake" id="cake" style={{ "--glow": remaining / count }}>
      <div className="wrap cake__inner">
        <h2 className="h2">{c.title}</h2>
        <div className="cake-stage">
          <svg viewBox="0 0 320 250" role="group" aria-label="Birthday cake">
            <defs>
              <radialGradient id="glow">
                <stop offset="0" stopColor="#FFD99A" stopOpacity=".9" />
                <stop offset="1" stopColor="#FFC76B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="flameGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="#FF8A3D" />
                <stop offset="1" stopColor="#FFE08A" />
              </linearGradient>
            </defs>

            <ellipse cx="160" cy="226" rx="148" ry="14" fill="#B79CFF" opacity=".9" />
            <rect x="40" y="150" width="240" height="68" rx="10" fill="#E8567A" />
            <path d="M40 150q10 22 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0V140H40z" fill="#FFF3EA" />
            <rect x="80" y="100" width="160" height="50" rx="8" fill="#F7A8B8" />
            <path d="M80 100q10 20 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0V92H80z" fill="#FFF3EA" />
            <circle cx="70" cy="184" r="5" fill="#FFC76B" />
            <circle cx="120" cy="190" r="5" fill="#FFF3EA" />
            <circle cx="170" cy="184" r="5" fill="#FFC76B" />
            <circle cx="220" cy="190" r="5" fill="#FFF3EA" />
            <circle cx="260" cy="184" r="5" fill="#FFC76B" />

            {xs.map((x, i) => (
              <g
                key={i}
                className="candle"
                tabIndex={lit[i] ? 0 : -1}
                role="button"
                aria-label={lit[i] ? `Blow out candle ${i + 1}` : `Candle ${i + 1} is out`}
                onClick={() => blowOne(i)}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && blowOne(i)}
              >
                <rect x={x - 16} y="22" width="32" height="74" fill="transparent" />
                <circle className="candle__halo" cx={x} cy="42" r="22" fill="url(#glow)" style={{ opacity: lit[i] ? 1 : 0 }} />
                <rect x={x - 4} y="56" width="8" height="38" rx="2" fill={i % 2 ? "#B79CFF" : "#FFC76B"} />
                <path
                  className={`flame${lit[i] ? "" : " is-out"}`}
                  style={{ transformOrigin: `${x}px 54px` }}
                  d={`M${x} 30C${x + 9} 40 ${x + 7} 51 ${x} 54C${x - 7} 51 ${x - 9} 40 ${x} 30Z`}
                  fill="url(#flameGrad)"
                />
                {!lit[i] && <path className="smoke" d={`M${x} 50q6-8 0-16t0-16`} />}
              </g>
            ))}
          </svg>
        </div>

        <p className="muted" aria-live="polite">
          {allOut
            ? c.wishLine
            : remaining === count
            ? c.prompt
            : `${remaining} ${remaining === 1 ? "flame" : "flames"} left.`}
        </p>

        {!allOut && (
          <div className="actions">
            <button className="btn" onClick={blowAll}>
              {c.blowButton}
            </button>
            {navigator.mediaDevices?.getUserMedia && (
              <button className="btn btn--ghost" onClick={listening ? stopMic.current : startMic}>
                {listening ? c.micListening : c.micButton}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
