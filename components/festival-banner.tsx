"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { festivalSlides } from "@/lib/festivals";
import type { FallKind, FestivalSlide } from "@/lib/festivals";

const TURN = 6000;
const falls: Record<FallKind, { shapes: string[]; colors: string[] }> = {
  snow: { shapes: ["flake", "dot", "flake"], colors: ["#7db4f5", "#a9cdfa", "#5b9bea"] },
  sparkle: { shapes: ["star", "strip", "star", "dot"], colors: ["#fbbf24", "#f59e0b", "#fb923c", "#facc15"] },
  confetti: { shapes: ["strip", "dot", "strip", "star", "ribbon"], colors: ["#facc15", "#ec4899", "#3b82f6", "#22c55e", "#fb923c", "#8b5cf6", "#ef4444"] },
  tricolour: { shapes: ["strip", "dot", "strip", "ribbon"], colors: ["#ff9933", "#ffffff", "#169b45", "#ff9933", "#169b45"] },
  petals: { shapes: ["petal", "petal", "dot"], colors: ["#f472b6", "#fb923c", "#fbbf24", "#ec4899"] },
  lanterns: { shapes: ["glow", "star", "glow", "strip"], colors: ["#fbbf24", "#f59e0b", "#fb923c", "#fcd34d"] },
};

/** Spread out by number, so the pieces look random but never jump between renders.
 *  Delays are negative, so the pieces are already spread over the full height at the start. */
function Pieces({ kind, count, className }: { kind: FallKind; count: number; className: string }) {
  const { shapes, colors } = falls[kind];
  return (
    <div className={className} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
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

  // Pages are built in advance, so the day is read in the browser.
  useEffect(() => {
    setSlides(festivalSlides(new Date()));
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
              <div className={slide.title.length > 26 ? "fest-text is-long" : "fest-text"}>
                <span className="fest-label">{slide.label}</span>
                <p><strong>{slide.title}</strong><span>{slide.message}</span></p>
              </div>
              <div className="fest-date"><span>{slide.month}</span><b>{slide.day}</b></div>
            </div>
          </div>
        ))}
        <div className="fest-lights" aria-hidden="true" />
      </section>
      {slides[0] && <Pieces kind={slides[0].fall} count={30} className="fest-fall" />}
    </>
  );
}
