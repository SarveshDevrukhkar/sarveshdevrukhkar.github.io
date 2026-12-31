import { useEffect, useRef, useState } from "react";

const BLOBS = [
  { text: "this box means nothing", top: 140, left: 60, rot: -11, bg: "#ff00aa", fg: "#00ffee", bd: "#2200ff" },
  { text: "neither does this one", top: 260, left: 520, rot: 14, bg: "#00ffb7", fg: "#ff0033", bd: "#6600ff" },
  { text: "click nothing, feel everything", top: 180, left: 980, rot: -6, bg: "#ffee00", fg: "#003cff", bd: "#ff00aa" },
  { text: "the layout is 1400px wide. forever.", top: 420, left: 220, rot: 9, bg: "#00baff", fg: "#ff5e00", bd: "#00ff2a" },
  { text: "flashing for no reason", top: 500, left: 760, rot: -14, bg: "#ff3d00", fg: "#d6ff00", bd: "#9900ff", blink: true },
];

const NOTES = [220, 233, 174, 311, 196, 415];

export default function Worst() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef(null);
  const intervalRef = useRef(null);
  const startedRef = useRef(false);

  function startSound() {
    if (startedRef.current) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctxRef.current = ctx;
      const master = ctx.createGain();
      master.gain.value = 0.12;
      master.connect(ctx.destination);
      let t = ctx.currentTime;

      function loop() {
        NOTES.forEach((f, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = i % 2 === 0 ? "square" : "sawtooth";
          osc.frequency.value = f;
          osc.connect(g).connect(master);
          const start = t + i * 0.18;
          g.gain.setValueAtTime(0.0001, start);
          g.gain.exponentialRampToValueAtTime(0.25, start + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
          osc.start(start);
          osc.stop(start + 0.18);
        });
        t += NOTES.length * 0.18;
      }

      loop();
      intervalRef.current = setInterval(loop, NOTES.length * 180);
      startedRef.current = true;
      setPlaying(true);
    } catch (e) {
      // Web Audio unavailable — page stays ugly regardless
    }
  }

  function stopSound() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (ctxRef.current) ctxRef.current.close();
    startedRef.current = false;
    setPlaying(false);
  }

  function toggleSound() {
    if (!playing) startSound();
    else stopSound();
  }

  useEffect(() => {
    // Most browsers block audio before any user gesture, so this attempt
    // may silently fail until the fallback listeners below fire.
    startSound();
    const fallback = () => startSound();
    document.addEventListener("click", fallback, { once: true });
    document.addEventListener("keydown", fallback, { once: true });
    return () => {
      document.removeEventListener("click", fallback);
      document.removeEventListener("keydown", fallback);
      stopSound();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      style={{
        width: 1400,
        minHeight: 960,
        position: "relative",
        margin: 0,
        background:
          "#0b3d0b repeating-linear-gradient(45deg, #0b3d0b 0 40px, #073607 40px 80px)",
        overflowX: "scroll",
        fontFamily: '"Comic Sans MS", "Papyrus", cursive, fantasy',
      }}
    >
      <style>{`
        @keyframes antidesign-scroll {
          from { transform: translateX(1400px); }
          to { transform: translateX(-2600px); }
        }
        @keyframes antidesign-blink {
          50% { opacity: 0; }
        }
      `}</style>

      <div
        style={{
          position: "absolute",
          top: 20,
          left: 0,
          whiteSpace: "nowrap",
          fontSize: 48,
          fontWeight: 900,
          color: "#ff00ff",
          textShadow: "3px 3px 0 #ffee00, -3px -3px 0 #00eaff",
          animation: "antidesign-scroll 6s linear infinite",
        }}
      >
        ★ WELCOME TO THE WORST DESIGNED PAGE ON THE INTERNET ★ RESIZE IT, I DARE YOU ★ IT WILL NOT CARE ★
      </div>

      {BLOBS.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: b.top,
            left: b.left,
            border: `6px dashed #ff6a00`,
            background: b.bg,
            color: b.fg,
            borderColor: b.bd,
            fontSize: 22,
            padding: "14px 22px",
            transform: `rotate(${b.rot}deg)`,
            boxShadow: "10px 10px 0 #00ff2a",
            animation: b.blink ? "antidesign-blink 1s step-start infinite" : undefined,
          }}
        >
          {b.text}
        </div>
      ))}

      <h1
        style={{
          position: "absolute",
          top: 650,
          left: 40,
          width: 1320,
          fontSize: 70,
          textAlign: "right",
          color: "#d6ff00",
          background: "#ff0090",
          transform: "skew(-8deg, 2deg)",
          padding: 10,
          margin: 0,
        }}
      >
        HARMONY IS CANCELLED
      </h1>

      <button
        onClick={toggleSound}
        style={{
          position: "absolute",
          top: 800,
          left: 580,
          background: "#00ff00",
          color: "#ff0000",
          border: "5px outset #ffff00",
          fontSize: 26,
          padding: "12px 20px",
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        [ MAKE IT {playing ? "QUIETER" : "WORSE"} ]
      </button>

      <div
        style={{
          position: "absolute",
          top: 900,
          left: 0,
          width: 1400,
          textAlign: "center",
          color: "#00ffea",
          background: "#330066",
          fontSize: 16,
          padding: "30px 0 60px",
        }}
      >
        Best viewed at exactly 1400px wide, on a CRT monitor, by someone who has made poor life choices.
      </div>
    </div>
  );
}