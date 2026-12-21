import { useEffect, useRef, useState } from "react";
import config from "./config.js";
import { celebrate } from "./utils.js";
import Gate from "./components/Gate.jsx";
import Floaters from "./components/Floaters.jsx";
import Hero from "./components/Hero.jsx";
import Together from "./components/Together.jsx";
import Letter from "./components/Letter.jsx";
import Memories from "./components/Memories.jsx";
import Reasons from "./components/Reasons.jsx";
import Cake from "./components/Cake.jsx";
import Finale from "./components/Finale.jsx";
import MusicToggle from "./components/MusicToggle.jsx";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [gateGone, setGateGone] = useState(false);
  const [candlesOut, setCandlesOut] = useState(false);
  const [cakeRun, setCakeRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  // Keep the page still while the gift screen is showing
  useEffect(() => {
    document.body.style.overflow = gateGone ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [gateGone]);

  const handleOpen = () => {
    setOpened(true);
    setTimeout(() => celebrate(false), 650);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.6;
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const handleCandlesOut = () => {
    setCandlesOut(true);
    celebrate(true);
    setTimeout(() => {
      document.getElementById("finale")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 1400);
  };

  const replay = () => {
    setCandlesOut(false);
    setCakeRun((n) => n + 1);
    document.getElementById("cake")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      {config.music && <audio ref={audioRef} src={config.music} loop preload="auto" />}
      {!gateGone && <Gate onOpen={handleOpen} onDone={() => setGateGone(true)} />}
      {opened && (
        <>
          <Floaters />
          <main className="page">
            <Hero />
            <Together />
            <Letter />
            <Memories />
            <Reasons />
            <Cake key={cakeRun} onAllOut={handleCandlesOut} />
            <Finale unlocked={candlesOut} onReplay={replay} />
          </main>
          {config.music && <MusicToggle playing={playing} onToggle={toggleMusic} />}
        </>
      )}
    </>
  );
}
