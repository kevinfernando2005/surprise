import { useMemo } from "react";

const SHAPES = ["♥", "♥", "✦", "♥"];
const COLORS = ["#FF6F91", "#FFC76B", "#B79CFF", "#FF9ACB"];

export default function Floaters() {
  const items = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        shape: SHAPES[i % SHAPES.length],
        color: COLORS[i % COLORS.length],
        left: `${(i * 6.3 + Math.random() * 5) % 100}%`,
        size: `${12 + Math.random() * 18}px`,
        duration: `${16 + Math.random() * 16}s`,
        delay: `${-Math.random() * 24}s`,
      })),
    []
  );

  return (
    <div className="floaters" aria-hidden="true">
      {items.map((s) => (
        <span
          key={s.id}
          style={{
            left: s.left,
            fontSize: s.size,
            color: s.color,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
        >
          {s.shape}
        </span>
      ))}
    </div>
  );
}
