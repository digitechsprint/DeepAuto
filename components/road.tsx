"use client";

import { CSSProperties, RefObject, useEffect, useRef, useState } from "react";

type Milestone = { year: string; title: string; text: string };

const COLOURS = ["var(--orange)", "var(--deep-lift)", "var(--blue)"];
const AUTOPLAY_MS = 6500;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

/* Car seen from above, facing right, with its headlights on. */
function Car() {
  return (
    <span className="road-car" aria-hidden="true">
      <svg viewBox="0 0 110 40" width="110" height="40">
        <defs>
          <linearGradient id="road-beam" x1="0" x2="1"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".75" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></linearGradient>
        </defs>
        <path d="M56 11 108 1v17L56 16zM56 24l52-2v17L56 29z" fill="url(#road-beam)" />
        <path d="M12 6h8v3h-8zM40 6h8v3h-8zM12 31h8v3h-8zM40 31h8v3h-8z" fill="#05080d" />
        <rect x="4" y="8" width="54" height="24" rx="9" fill="#fff" />
        <path d="M38 11c5 2 6 16 0 18l-4-3V14zM15 12l4 3v10l-4 3c-3-3-3-13 0-16z" fill="#2b3038" />
        <path d="M20 11h13l-2 2H22zM20 29h13l-2-2H22z" fill="#2b3038" />
        <path d="M54 11.500h3v4h-3zM54 24.500h3v4h-3z" fill="#ffd45e" />
        <path d="M4 12h2.500v4H4zM4 24h2.500v4H4z" fill="#e52e36" />
      </svg>
    </span>
  );
}

/*
 * Drives a car along a road while the visitor scrolls: --p (0 to 1) is the
 * car's position, data-lit marks the stops it has reached and data-seen the
 * ones that have entered the screen. Without JavaScript, or with reduced
 * motion, every stop is simply shown as reached.
 */
function useRoadScroll(road: RefObject<HTMLElement | null>, uphillFrom?: number) {
  useEffect(() => {
    const root = road.current;
    const track = root?.querySelector<HTMLElement>(".road-track");
    if (!root || !track || reducedMotion()) return;

    const stops = Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"));
    const wide = uphillFrom ? window.matchMedia(`(min-width: ${uphillFrom}px)`) : null;
    let current = 0;
    let frame = 0;

    const draw = () => {
      const view = window.innerHeight;
      const box = track.getBoundingClientRect();
      const uphill = Boolean(wide?.matches);
      const target = uphill
        ? clamp((view * 0.78 - box.top) / (view * 0.5))
        : clamp((view * 0.58 - box.top) / box.height);

      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0008) current = target;
      root.style.setProperty("--p", current.toFixed(4));

      stops.forEach((stop, index) => {
        const mark = stop.querySelector(".road-pin")!.getBoundingClientRect();
        const at = uphill ? (index + 0.5) / stops.length : (mark.top + mark.height / 2 - box.top) / box.height;
        stop.toggleAttribute("data-lit", current >= at - 0.004);
        if (stop.getBoundingClientRect().top < view * 0.9) stop.setAttribute("data-seen", "");
      });
      frame = current === target ? 0 : requestAnimationFrame(draw);
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(draw); };

    root.setAttribute("data-live", "");
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      root.removeAttribute("data-live");
    };
  }, [road, uphillFrom]);
}

/* Home page: the years on a road; the car drives to the selected one. */
export function MilestoneRoad({ items }: { items: Milestone[] }) {
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!root.current || reducedMotion()) return;
    setPlaying(true);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || held || !inView) return;
    const timer = window.setTimeout(() => setActive((active + 1) % items.length), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, playing, held, inView, items.length]);

  // Small screens: keep the selected year in the middle of the sideways strip.
  useEffect(() => {
    const box = strip.current;
    if (!box || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: ((active + 0.5) / items.length) * box.scrollWidth - box.clientWidth / 2, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [active, items.length]);

  const go = (index: number) => { setPlaying(false); setActive((index + items.length) % items.length); };

  return (
    <div
      ref={root}
      className="mroad"
      style={{ "--p": (active + 0.5) / items.length, "--n": items.length } as CSSProperties}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="mroad-strip" ref={strip}>
        <div className="mroad-stops">
          {items.map((item, i) => (
            <button type="button" key={item.year} className={i <= active ? "is-past" : ""} style={{ "--c": COLOURS[i % COLOURS.length] } as CSSProperties} aria-current={i === active ? "step" : undefined} aria-label={`${item.year}: ${item.title}`} onClick={() => go(i)}>
              <span>{item.year}</span><i />
            </button>
          ))}
          <div className="road-track" aria-hidden="true"><span className="road-done" /><Car /></div>
        </div>
      </div>
      <div className="mroad-panel">
        <div className="mroad-cards" aria-live={playing ? "off" : "polite"}>
          {items.map((item, i) => (
            <article key={item.year} className={i === active ? "is-active" : ""} aria-hidden={i !== active} style={{ "--c": COLOURS[i % COLOURS.length] } as CSSProperties}>
              <span className="mroad-year" aria-label={item.year}>{item.year.split("").map((digit, d) => <b key={d} aria-hidden="true" style={{ "--d": d } as CSSProperties}><span>{digit}</span></b>)}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
            </article>
          ))}
        </div>
        <div className="mroad-controls">
          <button type="button" aria-label="Previous milestone" onClick={() => go(active - 1)}><svg viewBox="0 0 20 20"><path d="M12.500 4 6.500 10l6 6" /></svg></button>
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => { setHeld(false); setPlaying(!playing); }}><svg viewBox="0 0 20 20">{playing ? <path d="M7 4v12M13 4v12" /> : <path d="M6.500 4v12l9-6z" />}</svg></button>
          <button type="button" aria-label="Next milestone" onClick={() => go(active + 1)}><svg viewBox="0 0 20 20"><path d="m7.500 4 6 6-6 6" /></svg></button>
        </div>
      </div>
    </div>
  );
}

/* About page: a road down the middle with a milestone on alternate sides. */
export function MilestoneDrive({ items }: { items: Milestone[] }) {
  const root = useRef<HTMLOListElement>(null);
  useRoadScroll(root);
  return (
    <ol className="vroad" ref={root}>
      <li className="road-track" aria-hidden="true"><span className="road-done" /><Car /></li>
      {items.map((item, i) => (
        <li className="vroad-stop" data-stop key={item.year} style={{ "--c": COLOURS[i % COLOURS.length] } as CSSProperties}>
          <span className="vroad-year">{item.year}</span>
          <i className="road-pin" />
          <div className="vroad-card"><h3>{item.title}</h3><p>{item.text}</p></div>
        </li>
      ))}
    </ol>
  );
}

/* About page: the plan ahead, climbing a hill one step at a time. */
export function RoadAhead({ items }: { items: Milestone[] }) {
  const root = useRef<HTMLOListElement>(null);
  useRoadScroll(root, 1181);
  const colours = ["var(--orange)", "var(--blue)", "#fff"];
  return (
    <ol className="hroad" ref={root}>
      <li className="road-track" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path className="hill-road" d="M-100 200 200-100" /><path className="hill-dash" d="M-100 200 200-100" /></svg>
        <svg className="hill-done" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M-100 200 200-100" /></svg>
        <span className="road-done" /><Car />
      </li>
      {items.map((item, i) => (
        <li className="hroad-stop" data-stop key={item.title} style={{ "--c": colours[i % colours.length], "--i": i } as CSSProperties}>
          <span className="road-pin">{i + 1}</span>
          <div className="hroad-card"><span>{item.year}</span><h3>{item.title}</h3><p>{item.text}</p></div>
        </li>
      ))}
    </ol>
  );
}
