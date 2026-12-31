"use client";

import { useEffect } from "react";

export function ScrollEffects() {
  useEffect(() => {
    const containers = document.querySelectorAll<HTMLElement>(
      "main .section-space > .container",
    );
    const targets: HTMLElement[] = [];

    containers.forEach((container) => {
      // Long reading pages (privacy, terms) are always shown straight away.
      if (container.querySelector(".scroll-reveal") || container.classList.contains("legal-content")) return;
      Array.from(container.children).forEach((child, index) => {
        if (!(child instanceof HTMLElement)) return;
        child.classList.add("motion-scroll-target");
        child.style.setProperty("--motion-order", String(Math.min(index, 3)));
        targets.push(child);
      });
    });

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      targets.forEach((target) => target.classList.add("motion-scroll-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("motion-scroll-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px 80px 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    document.documentElement.classList.add("motion-ready");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
