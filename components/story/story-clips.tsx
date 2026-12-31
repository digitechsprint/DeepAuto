"use client";

import { useEffect, useRef, useState } from "react";
import { storyChapters } from "@/lib/story";

/** Recorded 3D clips for phones, tablets and browsers that cannot run the live scene. */
export function StoryClips({ active, near, onStart }: { active: number; near: boolean; onStart: (index: number) => void }) {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  // Someone who asked for less motion starts paused, with a Play button.
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [started, setStarted] = useState<Record<number, boolean>>({});

  // Every chapter's clip starts from its first frame.
  useEffect(() => {
    const v = videos.current[active];
    if (v && v.currentTime > 0) v.currentTime = 0;
  }, [active]);

  useEffect(() => {
    const sync = () => {
      videos.current.forEach((v, i) => {
        if (!v) return;
        if (i !== active || !near || paused || document.hidden) { v.pause(); return; }
        v.muted = true; // iOS only autoplays when the property itself is set
        v.play().catch((e: DOMException) => { if (e.name === "NotAllowedError") setPaused(true); });
      });
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, [active, near, paused]);

  const toggle = () => {
    // Play inside the tap itself: battery saver modes only allow it there.
    if (paused) videos.current[active]?.play().catch(() => {});
    setPaused(!paused);
  };

  return (
    <>
      <div className="story-clips">
        {storyChapters.map((c, i) => (
          <video
            key={c.key}
            ref={(el) => { videos.current[i] = el; }}
            src={c.video}
            className={i === active && started[i] ? "is-active" : ""}
            muted
            loop
            playsInline
            disablePictureInPicture
            preload={near && !paused && (i === active || i === active + 1) ? "auto" : "none"}
            aria-label={`3D animation: ${c.step}`}
            aria-hidden={i !== active}
            onPlaying={() => { setStarted((s) => (s[i] ? s : { ...s, [i]: true })); onStart(i); }}
          />
        ))}
      </div>
      <button type="button" className={`story-play${paused ? " is-paused" : ""}`} onClick={toggle}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">{paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}</svg>
        {paused ? "Play animation" : "Pause"}
      </button>
    </>
  );
}
