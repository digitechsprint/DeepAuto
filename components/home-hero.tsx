"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PhotoFill } from "@/components/photo-fill";
import { ArrowIcon } from "@/components/site";
import { AnimatedHeadline } from "@/components/scroll-reveal";
import { content } from "@/lib/content";

/* Headlines and text are the approved page introductions. */
const slides = [
  {
    image: "/images/site/crimp-die.webp",
    eyebrow: "Since 1998",
    heading: [{ text: "Trust on quality." }, { text: "Since 1998.", accent: true }],
    description: content.about.lead,
  },
  {
    image: "/images/site/harness-taping.webp",
    eyebrow: "Products",
    heading: [{ text: "Components for" }, { text: "every connection.", accent: true }],
    description: content.products.lead,
  },
  {
    image: "/images/site/assembly-hall.webp",
    eyebrow: "Infrastructure",
    heading: [{ text: "The right machine" }, { text: "behind every part.", accent: true }],
    description: content.infrastructure.lead,
  },
  {
    image: "/images/site/caliper-check.webp",
    eyebrow: "Quality",
    heading: [{ text: "Trust on quality." }, { text: "Certified.", accent: true }],
    description: content.quality.lead,
  },
];

export function HomeHero() {
  const [active, setActive] = useState(0);
  // The first photo loads at once; the others wait until the page is ready.
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let timer = 0;
    const later = () => { timer = window.setTimeout(() => setShowAll(true), 1200); };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("load", later); };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[active];
  return (
    <section className="hero">
      {slides.map((item, index) => (
        <div
          key={item.eyebrow}
          className={`hero-photo${active === index ? " hero-photo-active" : ""}`}
          aria-hidden="true"
        >
          {(index === 0 || showAll) && <PhotoFill src={item.image} sizes="(max-width: 700px) 130vw, 100vw" priority={index === 0} />}
        </div>
      ))}
      <div className="hero-scrim" />
      <div className="hero-grid-pattern" />
      <div className="container hero-content" key={slide.eyebrow}>
        <div className="hero-kicker"><span className="kicker-line" />{slide.eyebrow}</div>
        <AnimatedHeadline lines={slide.heading} />
        <p>{slide.description}</p>
        <div className="hero-actions">
          <Link href="/products" className="button button-lime">Products <ArrowIcon /></Link>
          <Link href="/about" className="button button-outline-light">About DAEPL <ArrowIcon /></Link>
        </div>
        <div className="hero-bottom">
          <div className="hero-scroll"><span className="scroll-track" /></div>
          <div className="hero-trust"><span>IATF 16949:2016</span><span className="trust-divider" /><span>ISO 9001:2015</span><span className="trust-divider" /><span>ISO 14001:2015</span><span className="trust-divider" /><span>Since 1998</span></div>
        </div>
      </div>
      <div className="hero-index">
        <span>{String(active + 1).padStart(2, "0")}</span>
        <span className="index-rule" />
        <span>{String(slides.length).padStart(2, "0")}</span>
        <div className="hero-pagination" aria-label="Hero slides">
          {slides.map((item, index) => (
            <button
              key={item.eyebrow}
              type="button"
              className={index === active ? "is-active" : ""}
              onClick={() => setActive(index)}
              aria-label={`Show slide ${index + 1}: ${item.eyebrow}`}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
      </div>
      <div className="hero-orbit"><span className="orbit-core" /><span className="orbit-ring orbit-ring-one" /><span className="orbit-ring orbit-ring-two" /><span className="orbit-label">Since 1998</span></div>
    </section>
  );
}
