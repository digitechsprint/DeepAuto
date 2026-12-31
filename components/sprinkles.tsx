"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { festivalFor, type FallKind } from "@/lib/festivals";

const falls: Record<FallKind, { shapes: string[]; colors: string[] }> = {
  snow: { shapes: ["flake", "dot", "flake"], colors: ["#7db4f5", "#a9cdfa", "#5b9bea"] },
  sparkle: { shapes: ["star", "strip", "star", "dot"], colors: ["#fbbf24", "#f59e0b", "#fb923c", "#facc15"] },
  confetti: { shapes: ["strip", "dot", "strip", "star", "ribbon"], colors: ["#facc15", "#ec4899", "#3b82f6", "#22c55e", "#fb923c", "#8b5cf6", "#ef4444"] },
  tricolour: { shapes: ["strip", "dot", "strip", "ribbon"], colors: ["#ff9933", "#ffffff", "#169b45", "#ff9933", "#169b45"] },
  petals: { shapes: ["petal", "petal", "dot"], colors: ["#f472b6", "#fb923c", "#fbbf24", "#ec4899"] },
  lanterns: { shapes: ["glow", "star", "glow", "strip"], colors: ["#fbbf24", "#f59e0b", "#fb923c", "#fcd34d"] },
};

/** Festival sprinkles over every page, with the New Year wish and tune around 1 January. */
export function Sprinkles() {
  // Pages are built in advance, so the day has to be read in the browser.
  const [festival, setFestival] = useState<ReturnType<typeof festivalFor> | null>(null);
  useEffect(() => setFestival(festivalFor(new Date())), []);
  if (!festival) return null;

  const { shapes, colors } = falls[festival.fall];
  return (
    <>
      <div className="fest-fall" aria-hidden="true">
        {/* Spread out by number, so the pieces look random but never jump between renders. */}
        {Array.from({ length: 30 }, (_, i) => (
          <i
            key={i}
            className={`bit-${shapes[i % shapes.length]}`}
            style={{
              left: `${(i * 61 + 4) % 100}%`,
              color: colors[(i * 3 + (i >> 2)) % colors.length],
              animationDelay: `${-((i * 2137) % 15000)}ms`,
              animationDuration: `${10000 + ((i * 1811) % 6500)}ms`,
              "--size": `${9 + ((i * 7) % 8)}px`,
              "--drift": `${(i % 2 ? 1 : -1) * (18 + ((i * 29) % 40))}px`,
              "--ax": ((i * 37) % 10) / 10 + 0.2,
              "--ay": ((i * 53) % 10) / 10 + 0.1,
            } as CSSProperties}
          />
        ))}
        {festival.newYear && <SprinkleWish year={festival.newYear} colors={colors} />}
      </div>
      {festival.newYear && <MusicButton />}
    </>
  );
}

const ARRIVE = 2800;
const HOLD = 6000;
const LEAVE = 2600;
const PAUSE = 5000;

type Piece = { x: number; y: number; color: string; kind: number; size: number; turn: number; spin: number; wait: number; rise: number; sway: number };

/** "Happy New Year" written in sprinkles: they rain in, form the words, then fall away. */
function SprinkleWish({ year, colors }: { year: string; colors: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let pieces: Piece[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let timer = 0;
    let stopped = false;
    // Phones get a smaller drawing and half the redraws, so scrolling stays smooth.
    const phone = innerWidth < 700;
    const ratio = phone ? 1 : Math.min(devicePixelRatio || 1, 1.5);

    const build = () => {
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      pieces = writeWish(width, height, year, colors);
    };

    const draw = (arriving: boolean, time: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const length = arriving ? ARRIVE : LEAVE;
      for (const p of pieces) {
        const t = Math.min(1, Math.max(0, (time - p.wait * length * 0.4) / (length * 0.6)));
        const away = arriving ? (1 - t) ** 3 : t * t;
        const y = arriving ? p.y - away * (p.y + p.rise) : p.y + away * (height - p.y + p.rise);
        if (y < -12 || y > height + 12) continue;
        const angle = p.turn + away * p.spin;
        const cos = Math.cos(angle) * ratio;
        const sin = Math.sin(angle) * ratio;
        ctx.setTransform(cos, sin, -sin, cos, (p.x + away * p.sway) * ratio, y * ratio);
        ctx.fillStyle = p.color;
        if (p.kind === 0) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.46, 0, 7);
          ctx.fill();
        } else {
          const h = p.kind === 1 ? p.size * 0.55 : p.size * 0.85;
          ctx.fillRect(-p.size / 2, -h / 2, p.size, h);
        }
      }
    };

    const play = (arriving: boolean) => {
      const start = performance.now();
      let drawn = -100;
      const step = (now: number) => {
        const done = now - start >= (arriving ? ARRIVE : LEAVE);
        if (done || !phone || now - drawn > 30) {
          draw(arriving, now - start);
          drawn = now;
        }
        if (!done) {
          frame = requestAnimationFrame(step);
          return;
        }
        // Nothing moves while the words are held, so nothing is redrawn.
        timer = window.setTimeout(() => play(!arriving), arriving ? HOLD : PAUSE);
      };
      frame = requestAnimationFrame(step);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
    // Phones change the height as their address bar hides, so only the width counts.
    const resize = () => {
      if (innerWidth === width) return;
      stop();
      build();
      play(true);
    };

    document.fonts.ready.then(() => {
      if (stopped) return;
      build();
      play(true);
      addEventListener("resize", resize);
    });
    return () => {
      stopped = true;
      stop();
      removeEventListener("resize", resize);
    };
  }, [year, colors]);

  return <canvas ref={ref} className="fest-wish" />;
}

/** Draws the words off screen and places a sprinkle on every part of the letters. */
function writeWish(width: number, height: number, year: string, colors: string[]): Piece[] {
  const phone = width < 700;
  const lines = phone ? ["Happy New Year", year] : [`Happy New Year ${year}`];
  const sheet = document.createElement("canvas");
  const pen = sheet.getContext("2d", { willReadFrequently: true });
  if (!pen) return [];

  const family = getComputedStyle(document.body).fontFamily;
  const room = Math.min(width * (phone ? 0.88 : 0.78), 1080);
  pen.font = `800 100px ${family}`;
  const font = (100 * room) / Math.max(...lines.map((line) => pen.measureText(line).width));
  const row = font * 1.08;
  sheet.width = Math.ceil(width);
  sheet.height = Math.ceil(row * lines.length + font * 0.4);
  pen.font = `800 ${font}px ${family}`;
  pen.textAlign = "center";
  pen.textBaseline = "middle";
  lines.forEach((line, i) => pen.fillText(line, width / 2, row * (i + 0.5) + font * 0.2));

  const { data } = pen.getImageData(0, 0, sheet.width, sheet.height);
  let ink = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 128) ink++;
  const gap = Math.max(3, Math.sqrt(ink / (phone ? 800 : 900)));
  // It sits low, clear of the headline and text at the top.
  const top = height * 0.86 - sheet.height / 2;

  const pieces: Piece[] = [];
  for (let y = gap / 2; y < sheet.height; y += gap) {
    for (let x = gap / 2; x < sheet.width; x += gap) {
      if (data[(Math.floor(y) * sheet.width + Math.floor(x)) * 4 + 3] < 128) continue;
      pieces.push({
        x: x + (Math.random() - 0.5) * gap * 0.35,
        y: top + y + (Math.random() - 0.5) * gap * 0.35,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind: Math.floor(Math.random() * 3),
        size: gap * (0.85 + Math.random() * 0.3),
        turn: Math.random() * 3,
        spin: (Math.random() - 0.5) * 14,
        wait: Math.random(),
        rise: 20 + Math.random() * height * 0.3,
        sway: (Math.random() - 0.5) * 160,
      });
    }
  }
  return pieces;
}

const SONG = "/audio/new-year.mp3";
const CHOICE = "daepl-music";
const GESTURES = ["click", "keydown", "touchend"] as const;

/** Browsers stay silent until the visitor's first tap or key, so the song loads and starts on that. */
function MusicButton() {
  const [on, setOn] = useState(false);
  const player = useRef<HTMLAudioElement | null>(null);
  const button = useRef<HTMLButtonElement>(null);

  const play = () => {
    if (!player.current) {
      // The file itself is quiet: iPhones ignore a volume set here.
      player.current = new Audio(SONG);
      player.current.loop = true;
    }
    setOn(true);
    // Refused or not loaded: the button goes back to off and the site carries on.
    return player.current.play().catch((error: Error) => {
      if (error.name !== "AbortError") setOn(false);
      return error.name;
    });
  };

  useEffect(() => {
    let off = false;
    let resting = false;
    try {
      off = localStorage.getItem(CHOICE) === "off";
    } catch {}

    const listen = (add: boolean) =>
      GESTURES.forEach((name) => (add ? addEventListener(name, first, true) : removeEventListener(name, first, true)));
    function first(event: Event) {
      // Some gestures (Escape, a scroll) do not count for the browser; wait for one that does.
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      listen(false);
      if (button.current?.contains(event.target as Node)) return;
      // Not a gesture this browser accepts for sound: try again on the next one.
      void play().then((failed) => failed === "NotAllowedError" && player.current && listen(true));
    }
    if (!off) listen(true);

    // Quiet while the visitor is in another tab or app, then on again if it was on.
    const hide = () => {
      const song = player.current;
      if (!song) return;
      if (document.hidden) {
        resting = !song.paused;
        song.pause();
      } else if (resting) {
        resting = false;
        void play();
      }
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      listen(false);
      document.removeEventListener("visibilitychange", hide);
      player.current?.pause();
      player.current = null;
    };
  }, []);

  const toggle = () => {
    const next = !on;
    if (next) void play();
    else {
      player.current?.pause();
      setOn(false);
    }
    try {
      localStorage.setItem(CHOICE, next ? "on" : "off");
    } catch {}
  };

  return (
    <button ref={button} type="button" className="fest-music" aria-pressed={on} aria-label="New Year music" title={on ? "Turn music off" : "Turn music on"} onClick={toggle}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
        {!on && <path d="M3 3l18 18" />}
      </svg>
    </button>
  );
}
