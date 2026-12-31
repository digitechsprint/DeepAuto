"use client";

import { useEffect, useState } from "react";

const KEY = "daepl-visit";
const BEAT = 60_000;
type Counts = { live: number; visits: number };

/** Remembers one random number per visit, so moving between pages is not counted again. */
function visit() {
  const fresh = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => n.toString(16).padStart(2, "0")).join("");
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) return { id: saved, first: false };
    const id = fresh();
    sessionStorage.setItem(KEY, id);
    return { id, first: true };
  } catch {
    return { id: fresh(), first: true };
  }
}

/** Real numbers only: stays hidden when the store is not connected or does not answer. */
export function VisitorCounter() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    const me = visit();
    let timer = 0;
    let stopped = false;
    let last = 0;

    const beat = async () => {
      window.clearTimeout(timer);
      if (stopped || document.hidden) return;
      last = Date.now();
      try {
        const response = await fetch("/api/visitors", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(me) });
        if (response.status !== 200) return;
        const next = (await response.json()) as Counts;
        me.first = false;
        if (stopped) return;
        setCounts(next);
      } catch {
        /* Offline: try again at the next beat. */
      }
      if (!stopped) timer = window.setTimeout(beat, BEAT);
    };
    const onVisible = () => {
      if (!document.hidden && Date.now() - last > BEAT) beat();
    };

    // The page itself loads first.
    timer = window.setTimeout(beat, 1500);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  if (!counts) return null;
  const digits = String(counts.visits).padStart(6, "0").split("");
  return (
    <div className="container visitor-counter">
      <span className="visitor-live"><i aria-hidden="true" /><b>{counts.live.toLocaleString("en-IN")}</b> {counts.live === 1 ? "visitor" : "visitors"} online now</span>
      <span className="visitor-total">
        <span>Total visits</span>
        <span className="visitor-digits" role="img" aria-label={counts.visits.toLocaleString("en-IN")}>
          {digits.map((digit, i) => <i key={`${i}-${digit}`} aria-hidden="true">{digit}</i>)}
        </span>
      </span>
    </div>
  );
}
