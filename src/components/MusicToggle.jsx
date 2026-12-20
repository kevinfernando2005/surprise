export default function MusicToggle({ playing, onToggle }) {
  return (
    <button
      className={`music${playing ? " is-on" : ""}`}
      onClick={onToggle}
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        {playing ? (
          <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />
        ) : (
          <path d="M8 5v14l11-7z" fill="currentColor" />
        )}
      </svg>
    </button>
  );
}
