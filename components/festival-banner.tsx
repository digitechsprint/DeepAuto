"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { festivalSlides } from "@/lib/festivals";
import type { FallKind, FestivalSlide } from "@/lib/festivals";

const TURN = 6000;
const FALL_KEY = "daepl-festive";
const falls: Record<FallKind, { glyphs: string[]; colors: string[] }> = {
  snow: { glyphs: ["❄", "❅", "•", "❆"], colors: ["#dbeafe", "#bfdbfe", "#93c5fd"] },
  sparkle: { glyphs: ["✦", "✧", "✦"], colors: ["#fde047", "#fbbf24", "#f59e0b"] },
  confetti: { glyphs: ["▮", "●", "▲", "■"], colors: ["#facc15", "#f472b6", "#60a5fa", "#4ade80", "#fb923c", "#a78bfa"] },
  petals: { glyphs: ["❀", "✿", "❁"], colors: ["#f9a8d4", "#f472b6", "#fbbf24"] },
  lanterns: { glyphs: ["✦", "✧", "●"], colors: ["#fbbf24", "#f59e0b", "#fb923c"] },
};

/** Spread out by number, so the pieces look random but never jump between renders. */
function Pieces({ kind, count, className }: { kind: FallKind; count: number; className: string }) {
  const { glyphs, colors } = falls[kind];
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 61 + 7) % 100}%`,
            color: colors[i % colors.length],
            fontSize: 12 + ((i * 7) % 12),
            animationDelay: `${(i * 613) % 5000}ms`,
            animationDuration: `${6000 + ((i * 811) % 3500)}ms`,
            "--drift": `${(((i * 29) % 21) - 10) * 5}px`,
          } as CSSProperties}
        >
          {glyphs[i % glyphs.length]}
        </i>
      ))}
    </div>
  );
}

function Flag() {
  return (
    <svg viewBox="0 0 30 20" width="30" height="20">
      <path fill="#ff9933" d="M0 0h30v7H0z" />
      <path fill="#fff" d="M0 6.67h30v6.67H0z" />
      <path fill="#138808" d="M0 13.33h30V20H0z" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth=".6" />
      <path stroke="#000080" strokeWidth=".35" d="M15 7.4v5.2M12.4 10h5.2M13.16 8.16l3.68 3.68M16.84 8.16l-3.68 3.68" />
    </svg>
  );
}

function Coin({ icon }: { icon: string }) {
  const face = icon === "flag" ? <Flag /> : icon;
  return (
    <span className="fest-coin" aria-hidden="true">
      <span className="fest-coin-body">
        {[-3, -2, -1, 0, 1, 2, 3].map((z) => <i key={z} style={{ transform: `translateZ(${z}px)` }} />)}
        <b>{face}</b>
        <b>{face}</b>
      </span>
    </span>
  );
}

export function FestivalBanner() {
  const root = useRef<HTMLElement>(null);
  const [slides, setSlides] = useState<FestivalSlide[]>([]);
  const [turn, setTurn] = useState({ at: 0, from: -1 });
  const [away, setAway] = useState(false);
  const [held, setHeld] = useState(false);
  const [falling, setFalling] = useState(false);

  // Pages are built in advance, so the day is read in the browser.
  useEffect(() => {
    const today = festivalSlides(new Date());
    setSlides(today);
    if (!today[0]?.now || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(FALL_KEY)) return;
      sessionStorage.setItem(FALL_KEY, "1");
    } catch {
      return;
    }
    setFalling(true);
    const timer = window.setTimeout(() => setFalling(false), 15_000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const watcher = new IntersectionObserver(([entry]) => setAway(!entry.isIntersecting));
    watcher.observe(element);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (slides.length < 2 || away || held) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setTurn(({ at }) => ({ at: (at + 1) % slides.length, from: at }));
    }, TURN);
    return () => window.clearInterval(timer);
  }, [slides, away, held]);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    event.currentTarget.style.setProperty("--my", ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
    setHeld(true);
  };
  const settle = () => {
    root.current?.style.setProperty("--mx", "0");
    root.current?.style.setProperty("--my", "0");
    setHeld(false);
  };

  return (
    <>
      <section ref={root} className={`fest${away ? " is-away" : ""}`} aria-label="Festivals" onPointerMove={tilt} onPointerLeave={settle}>
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`fest-slide${i === turn.at ? " is-on" : i === turn.from ? " is-out" : ""}`}
            aria-hidden={i !== turn.at}
            style={{ "--c1": slide.colors[0], "--c2": slide.colors[1], "--c3": slide.colors[2] } as CSSProperties}
          >
            <Pieces kind={slide.fall} count={12} className="fest-bits" />
            <div className="container fest-inner">
              <Coin icon={slide.icon} />
              <div className="fest-text">
                <span className="fest-label">{slide.label}</span>
                <p><strong>{slide.title}</strong><span>{slide.message}</span></p>
              </div>
              <div className="fest-date"><b>{slide.date}</b><span>{slide.when}</span></div>
            </div>
          </div>
        ))}
      </section>
      {falling && slides[0] && <Pieces kind={slides[0].fall} count={20} className="fest-fall" />}
    </>
  );
}
