import type { CSSProperties } from "react";
import { PhotoFill } from "@/components/photo-fill";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";

type StackCard = {
  title: string;
  text: string;
  href: string;
  image: string;
  /** Horizontal photo position on phones, where the sides are cropped. */
  phoneX: string;
  color: string;
  ink: string;
};

const cards: StackCard[] = [
  {
    title: "Wire Harnesses",
    text: "We manufacture assembly wire harnesses for head lamps, tail lamps, winkers, meters and ADAS modules.",
    href: "/products/wire-harnesses",
    image: "/images/site/wire-stripping.webp",
    phoneX: "90%",
    color: "#ff6a13",
    ink: "#b8470a",
  },
  {
    title: "Infrastructure",
    text: "100+ machines across six manufacturing processes.",
    href: "/infrastructure",
    image: "/images/site/press-die.webp",
    phoneX: "90%",
    color: "#2b3038",
    ink: "#1f2329",
  },
  {
    title: "Quality",
    text: "“Deep Auto Electricals is committed to enhance customer satisfaction through continual improvement in all its products and services.”",
    href: "/quality",
    image: "/images/site/projector-terminal-2.webp",
    phoneX: "85%",
    color: "#c2470a",
    ink: "#8f3407",
  },
  {
    title: "CSR & life at DAEPL",
    text: "To fulfil our social and civil responsibilities while creating and maintaining a safe and healthy working environment.",
    href: "/life-at-daepl",
    image: "/images/site/women-line.webp",
    phoneX: "95%",
    color: "#3d444d",
    ink: "#22272d",
  },
];

/** Three stacked chevron layers; drawn in a 1600×900 box, anchored left and scaled to cover. */
function Chevrons() {
  const chevron = (x: number) => `M0 0H${x}L${x + 420} 420Q${x + 450} 450 ${x + 420} 480L${x} 900H0Z`;
  return (
    <svg className="stack-chevrons" viewBox="0 0 1600 900" preserveAspectRatio="xMinYMid slice" aria-hidden="true">
      <path d={chevron(620)} opacity=".28" />
      <path d={chevron(490)} opacity=".5" />
      <path d={chevron(360)} />
    </svg>
  );
}

export function StackCards() {
  return (
    <section className="stack-section" aria-label="What drives DAEPL">
      {cards.map((card, i) => (
        <article
          key={card.title}
          className="stack-card"
          style={{ "--card": card.color, "--card-ink": card.ink, zIndex: i + 1 } as React.CSSProperties}
        >
          <div className="stack-media" style={{ "--phone-x": card.phoneX } as CSSProperties} role="img" aria-label={card.title}><PhotoFill src={card.image} sizes="100vw" /></div>
          <Chevrons />
          <div className="stack-content">
            <ScrollReveal>
              <h2 className="stack-title">
                {card.title}
                <svg className="stack-arrow" viewBox="0 0 40 60" aria-hidden="true">
                  <path d="M4 0h16l20 30-20 30H4l20-30z" fill="currentColor" />
                </svg>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={120}>
              <p className="stack-text">{card.text}</p>
            </ScrollReveal>
            <ScrollReveal delay={220}>
              <Link href={card.href} className="stack-btn">Explore</Link>
            </ScrollReveal>
          </div>
        </article>
      ))}
    </section>
  );
}
