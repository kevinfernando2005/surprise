import confetti from "canvas-confetti";

const COLORS = ["#FF6F91", "#FFC76B", "#B79CFF", "#FFEFE6", "#FF9ACB"];

export function getBirthdayInfo(birthday, now = new Date()) {
  const { day, month, year } = birthday;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), month - 1, day);
  if (next < today) next = new Date(now.getFullYear() + 1, month - 1, day);
  return {
    age: next.getFullYear() - year,
    isToday: next.getTime() === today.getTime(),
    daysTo: Math.round((next - today) / 86400000),
  };
}

export function splitDuration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

export function fill(template = "", vars = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? "");
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function plural(n, word) {
  return `${n.toLocaleString()} ${word}${n === 1 ? "" : "s"}`;
}

export function celebrate(big = false) {
  const base = { colors: COLORS, disableForReducedMotion: true, zIndex: 100 };
  if (!big) {
    confetti({ ...base, particleCount: 140, spread: 90, origin: { y: 0.6 } });
    return;
  }
  const end = Date.now() + 1800;
  (function frame() {
    confetti({ ...base, particleCount: 6, angle: 60, spread: 60, origin: { x: 0, y: 0.8 } });
    confetti({ ...base, particleCount: 6, angle: 120, spread: 60, origin: { x: 1, y: 0.8 } });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  confetti({ ...base, particleCount: 180, spread: 110, startVelocity: 45, origin: { y: 0.55 } });
}
