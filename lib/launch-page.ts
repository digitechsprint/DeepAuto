import { company } from "@/lib/company";

// Sculpted automotive-cable paths for "2027" with terminal endpoints
const digitsData = [
  {
    d: "M38 118 C38 66 78 36 130 36 C184 36 218 68 218 114 C218 156 184 188 136 222 L42 294 L224 294",
    ends: [[38, 118], [224, 294]],
  },
  {
    d: "M366 36 C428 36 456 96 456 165 C456 234 428 294 366 294 C304 294 276 234 276 165 C276 96 304 36 366 36 Z",
    ends: [[366, 36], [366, 294]],
  },
  {
    d: "M522 118 C522 66 562 36 614 36 C668 36 702 68 702 114 C702 156 668 188 620 222 L526 294 L708 294",
    ends: [[522, 118], [708, 294]],
  },
  {
    d: "M756 38 L940 38 L832 294",
    ends: [[756, 38], [832, 294]],
  },
];

const digitsSvg = digitsData
  .map(
    ({ d, ends }, i) => `
    <g class="digit" style="--i:${i}">
      <path class="d-glow" pathLength="100" d="${d}"/>
      <path class="d-sheath" pathLength="100" d="${d}"/>
      <path class="d-copper" pathLength="100" d="${d}"/>
      <path class="d-core" pathLength="100" d="${d}"/>
      <path class="d-shine" pathLength="100" d="${d}"/>
      <path class="d-spark" pathLength="100" d="${d}"/>
      ${ends
        .map(
          ([cx, cy]) =>
            `<g class="cap"><circle cx="${cx}" cy="${cy}" r="11" fill="#181d24" stroke="#f5b461" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="4.5" fill="#fff2d6"/></g>`,
        )
        .join("")}
    </g>`,
  )
  .join("");

// DAEPL's four core product divisions with their real product photos & circuit channel labels
const divisions = [
  {
    ch: "CH-01",
    name: "Wire Harnesses",
    sub: "Lighting, Meter & ADAS",
    photos: [
      { file: "headlamp-harness", label: "Head Lamp Assembly" },
      { file: "adas-harness", label: "ADAS Wire Harness" },
      { file: "meter-harness", label: "Meter Assembly" },
      { file: "taillamp-harness", label: "Tail Lamp Assembly" },
      { file: "winker-harness", label: "Winker Assembly" },
    ],
  },
  {
    ch: "CH-02",
    name: "Electrical Terminals",
    sub: "Chain & Loose · In-House Tooling",
    photos: [
      { file: "male-female-terminals", label: "Male & Female Terminals" },
      { file: "female-flag-terminals", label: "Female & Flag Terminals" },
    ],
  },
  {
    ch: "CH-03",
    name: "Sheet Metal Parts",
    sub: "Pressed, Formed & Welded",
    photos: [
      { file: "crca-sheet-metal", label: "CRCA & Chamber Parts" },
      { file: "compounding-sheet-metal", label: "Compounding Components" },
    ],
  },
  {
    ch: "CH-04",
    name: "Plastic Moulded Parts",
    sub: "35–180 Ton Injection Moulding",
    photos: [{ file: "moulded-parts", label: "Precision Moulded Housings" }],
  },
] as const;

const circuitCardsHtml = divisions
  .map(
    (div, idx) => `
    <li class="circuit-card" data-idx="${idx}" tabindex="0" role="button" aria-label="Energize ${div.name} circuit">
      <div class="plug" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="card-top">
        <span class="ch-tag"><i></i>${div.ch}</span>
        <span class="part-caption" data-caption>${div.photos[0].label}</span>
      </div>
      <div class="bay">
        ${div.photos
          .map(
            (p, i) =>
              `<img src="/images/products/${p.file}.jpg" width="1100" height="700" alt="${p.label}" data-label="${p.label}"${i === 0 ? ' class="show"' : ""}>`,
          )
          .join("")}
      </div>
      <div class="card-foot">
        <strong>${div.name}</strong>
        <small>${div.sub}</small>
      </div>
    </li>`,
  )
  .join("");

// 49 precision automotive dial ticks spanning 270 degrees (-135deg to +135deg)
const dialTicks = Array.from({ length: 49 }, (_, i) => {
  const major = i % 6 === 0;
  const deg = (i / 48) * 270 - 135;
  return `<line x1="60" y1="${major ? 8 : 10}" x2="60" y2="${major ? 16 : 13.5}" transform="rotate(${deg} 60 60)" class="${major ? "t-maj" : "t-min"}"/>`;
}).join("");

const gaugeHtml = (id: string, label: string, accent: string) => `
  <div class="gauge" style="--ga:${accent}">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="grad-${id}" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0a6cf1"/>
          <stop offset="48%" stop-color="#ff6a13"/>
          <stop offset="100%" stop-color="#ffd27a"/>
        </linearGradient>
      </defs>
      <circle class="g-bezel" cx="60" cy="60" r="57"/>
      <circle class="g-face" cx="60" cy="60" r="53"/>
      <g class="g-ticks">${dialTicks}</g>
      <path class="g-track" pathLength="100" d="M28.2 91.8 A45 45 0 1 1 91.8 91.8"/>
      <path class="g-arc" id="${id}a" stroke="url(#grad-${id})" pathLength="100" d="M28.2 91.8 A45 45 0 1 1 91.8 91.8"/>
      <g class="g-needle" id="${id}n">
        <path d="M56.8 22.5 L60 8.5 L63.2 22.5 L60 19.8 Z" fill="${accent}"/>
      </g>
    </svg>
    <div class="g-readout">
      <strong id="${id}">00</strong>
      <span>${label}</span>
    </div>
  </div>`;

export function launchPage({ now, launchAt, origin }: { now: number; launchAt: number; origin: string }) {
  const title = "Happy New Year 2027 | Deep Auto Electricals Pvt. Ltd.";
  const description =
    "Powering every connection into 2027. The new Deep Auto Electricals website goes live at 12:00 AM on 1 January 2027.";
  const phoneHref = `tel:${company.phone.replace(/[^+\d]/g, "")}`;

  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#07090d">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${origin}/images/site/new-year-2027.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/daepl-mark.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Allura&family=Barlow+Condensed:wght@500;600;700&family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap">
<style>
:root{
  --bg:#07090d;
  --surface:rgba(16,20,27,.76);
  --border:rgba(255,255,255,.11);
  --orange:#ff6a13;
  --gold:#ffd07a;
  --blue:#0a6cf1;
  --sky:#45a6ff;
  --green:#00c46a;
  --ink:#f4f7fb;
  --muted:#9aa6b5;
  --mx:50%;
  --my:32%;
}
*{box-sizing:border-box;margin:0}
html{background:var(--bg);color:var(--ink);-webkit-text-size-adjust:100%}
body{
  position:relative;
  min-height:100vh;
  min-height:100svh;
  display:flex;
  flex-direction:column;
  overflow-x:hidden;
  overflow-x:clip;
  font-family:"DM Sans",system-ui,-apple-system,sans-serif;
  background:
    radial-gradient(62% 48% at var(--mx) var(--my), rgba(255,106,19,.18), transparent 64%),
    radial-gradient(48% 40% at 80% 18%, rgba(10,108,241,.16), transparent 62%),
    radial-gradient(50% 42% at 20% 24%, rgba(255,176,74,.11), transparent 60%),
    linear-gradient(180deg, #07090d 0%, #0b0f16 55%, #07090d 100%);
  padding:max(14px,env(safe-area-inset-top)) clamp(14px,3vw,34px) max(14px,env(safe-area-inset-bottom));
}

/* Full-bleed sky fireworks & automotive headlight beam layer */
#sky{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}
.beams{
  position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden;
  opacity:.72;transition:opacity .6s ease, filter .6s ease;
}
.beam{
  position:absolute;top:24%;width:64vw;height:46vh;
  filter:blur(44px);transform-origin:center;
  transition:transform .8s cubic-bezier(.2,.8,.2,1), opacity .8s ease;
}
.beam-l{
  left:-14vw;
  background:conic-gradient(from 72deg at 10% 50%, transparent 0deg, rgba(255,198,118,.22) 18deg, rgba(255,106,19,.12) 34deg, transparent 54deg);
  transform:rotate(-8deg);
}
.beam-r{
  right:-14vw;
  background:conic-gradient(from 234deg at 90% 50%, transparent 0deg, rgba(69,166,255,.18) 18deg, rgba(255,148,66,.14) 36deg, transparent 56deg);
  transform:rotate(8deg);
}
.surge .beams{opacity:1;filter:brightness(1.55)}
.surge .beam-l{transform:rotate(-3deg) scale(1.14)}
.surge .beam-r{transform:rotate(3deg) scale(1.14)}

/* Subtle engineering grid overlay */
.grid-bg{
  position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:
    linear-gradient(rgba(255,255,255,.028) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.028) 1px, transparent 1px);
  background-size:48px 48px;
  mask-image:radial-gradient(80% 72% at 50% 42%, #000 35%, transparent 100%);
  -webkit-mask-image:radial-gradient(80% 72% at 50% 42%, #000 35%, transparent 100%);
}

/* Dynamic SVG harness cables connecting Ignition Hub to the 4 product circuits */
#wires{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:2}
#wires path{fill:none;stroke-linecap:round;stroke-linejoin:round}
#wires .w-sheath{stroke:rgba(255,255,255,.09);stroke-width:9}
#wires .w-base{stroke-width:2.5;opacity:.55;transition:opacity .35s ease}
#wires .w-pulse{stroke:#fff6dc;stroke-width:3.2;stroke-dasharray:10 90;stroke-dashoffset:10;opacity:0}
#wires g.on .w-base{opacity:1;filter:drop-shadow(0 0 6px rgba(255,106,19,.55))}
#wires g.on .w-pulse{opacity:1;animation:current-flow .95s linear infinite;filter:drop-shadow(0 0 6px #ffd07a)}
@keyframes current-flow{to{stroke-dashoffset:-100}}

header,main,footer{position:relative;z-index:3}

/* HUD Header */
header{
  width:min(1320px,100%);margin:0 auto;
  display:flex;align-items:center;justify-content:space-between;gap:14px;
}
.logo-link{display:inline-flex;align-items:center;gap:12px;text-decoration:none}
.logo-link img{height:clamp(60px,8vh,86px);width:auto;display:block;filter:drop-shadow(0 6px 20px rgba(0,0,0,.55))}
.hud-pill{
  display:inline-flex;align-items:center;gap:9px;
  padding:8px 16px;border-radius:999px;
  background:rgba(16,20,27,.72);
  border:1px solid rgba(255,255,255,.12);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  font:600 12.5px/1 "Space Grotesk",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#dce4ef;
}
.hud-pill i{
  width:8px;height:8px;border-radius:50%;background:var(--green);
  box-shadow:0 0 0 4px rgba(0,196,106,.22), 0 0 12px var(--green);
  animation:blink 2s ease-in-out infinite;
}
@keyframes blink{50%{opacity:.45;transform:scale(.82)}}
.hud-right{display:flex;align-items:center;gap:10px}
.cert-badge{
  display:inline-flex;align-items:center;gap:8px;
  padding:7px 13px;border-radius:999px;
  background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);
  font:500 12px/1 "Space Grotesk",sans-serif;letter-spacing:.06em;color:var(--muted);
}
.cert-badge b{color:var(--gold);font-weight:600}
.sound-btn{
  display:inline-flex;align-items:center;gap:7px;
  height:36px;padding:0 13px;border-radius:999px;
  border:1px solid rgba(255,255,255,.16);
  background:rgba(16,20,27,.78);color:#e7eef8;
  font:600 12px/1 "Space Grotesk",sans-serif;letter-spacing:.08em;text-transform:uppercase;
  cursor:pointer;transition:border-color .2s, background .2s, color .2s;
}
.sound-btn:hover{border-color:var(--orange);color:#fff}
.sound-btn.active{border-color:rgba(255,106,19,.75);background:rgba(255,106,19,.18);color:var(--gold)}
.sound-btn svg{width:15px;height:15px}

/* Main Stage */
main{
  width:min(1260px,100%);
  flex:1 0 auto;
  margin:0 auto;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:clamp(6px,1.2vh,14px) 0 clamp(8px,1.4vh,16px);
}

/* Festive Hero */
.hero{text-align:center;display:flex;flex-direction:column;align-items:center;width:100%}
.wish{
  font-family:"Allura",cursive;
  font-size:clamp(42px,min(7.2vw,8.2vh),76px);
  font-weight:400;line-height:.95;
  margin-bottom:-.1em;position:relative;z-index:2;
  background:linear-gradient(120deg, #fff8ec 10%, #ffd27d 38%, #ff8a3d 56%, #fff5df 82%);
  background-size:220% auto;
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 6px 26px rgba(255,106,19,.35));
  animation:shimmer 7s linear infinite, rise .95s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes shimmer{to{background-position:220% center}}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}

.year-wrap{display:block;position:relative;width:min(88vw,440px,49vh);margin-top:0}
.year-wrap::after{
  content:"";position:absolute;left:10%;right:10%;bottom:-8px;height:28px;
  background:radial-gradient(ellipse at center, rgba(255,106,19,.45), transparent 72%);
  filter:blur(12px);pointer-events:none;
}
.year{display:block;width:100%;height:auto;overflow:visible}
.year path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.digit path{stroke-dasharray:100;animation:draw 1.25s cubic-bezier(.55,.05,.2,1) calc(.25s + var(--i)*.22s) backwards}
.d-glow{stroke:rgba(255,106,19,.34);stroke-width:46;filter:blur(7px)}
.d-sheath{stroke:#2b160b;stroke-width:34}
.d-copper{stroke:url(#cable-grad);stroke-width:25}
.d-core{stroke:#ff8c38;stroke-width:14}
.d-shine{stroke:#ffe7c2;stroke-width:4.5;opacity:.9}
.digit .d-spark{
  stroke:#ffffff;stroke-width:6.5;stroke-dasharray:5 95;opacity:0;
  filter:drop-shadow(0 0 8px #fff) drop-shadow(0 0 14px #ff8a3d);
  animation:spark 4.4s linear calc(1.9s + var(--i)*.42s) infinite;
}
.cap{opacity:0;animation:cap-in .45s ease calc(1.2s + var(--i)*.22s) forwards}
@keyframes draw{from{stroke-dashoffset:100;opacity:0}2%{opacity:1}to{stroke-dashoffset:0}}
@keyframes cap-in{to{opacity:1}}
@keyframes spark{0%{stroke-dashoffset:5;opacity:0}5%{opacity:1}34%{opacity:1}40%,to{stroke-dashoffset:-95;opacity:0}}

.subline{
  margin-top:clamp(6px,1.2vh,12px);
  font:500 clamp(14px,1.6vw,17.5px)/1.45 "DM Sans",sans-serif;
  color:#d0dae6;max-width:640px;text-wrap:balance;
}
.subline b{color:var(--gold);font-weight:600;white-space:nowrap}
.subline .tagline{
  display:block;margin-bottom:3px;
  font:600 clamp(11.5px,1.1vw,13px)/1.3 "Space Grotesk",sans-serif;
  letter-spacing:.22em;text-transform:uppercase;color:var(--sky);
}

/* Sculpted Automotive Instrument Cluster */
.cluster-shell{
  position:relative;
  width:min(94vw,660px);
  margin-top:clamp(10px,1.5vh,16px);
  padding:1.5px;
  border-radius:32px 32px 24px 24px;
  background:linear-gradient(180deg, rgba(255,255,255,.26), rgba(255,106,19,.32) 48%, rgba(10,108,241,.35));
  box-shadow:
    0 24px 64px rgba(0,0,0,.68),
    0 0 60px rgba(255,106,19,.14),
    0 0 90px rgba(10,108,241,.10);
}
.cluster{
  position:relative;
  border-radius:31px 31px 23px 23px;
  padding:clamp(12px,1.6vh,16px) clamp(14px,2.4vw,26px) clamp(34px,4.2vh,40px);
  background:
    radial-gradient(85% 65% at 50% 0%, rgba(255,122,42,.12), transparent 62%),
    linear-gradient(180deg, rgba(25,31,40,.95) 0%, rgba(12,15,21,.97) 58%, rgba(8,11,16,.98) 100%);
  backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);
}
.cluster-top{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding-bottom:8px;margin-bottom:10px;
  border-bottom:1px solid rgba(255,255,255,.08);
  font:600 12px/1 "Space Grotesk",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);
}
.cluster-top .status-msg{color:#e8eff8;letter-spacing:.06em;text-transform:none;font-family:"DM Sans",sans-serif;font-weight:500;font-size:13.5px}
.cluster-top .ist-clock{color:var(--gold);font-variant-numeric:tabular-nums;white-space:nowrap}

.gauges{
  --g:min(calc((min(90vw,610px) - 34px)/3), 138px, 16.5vh);
  display:flex;justify-content:center;align-items:center;
  gap:clamp(8px,2vw,24px);
}
.gauge{position:relative;width:var(--g);height:var(--g)}
.gauge svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.g-bezel{fill:none;stroke:rgba(255,255,255,.16);stroke-width:1.4}
.g-face{fill:#090c11;stroke:rgba(255,255,255,.08);stroke-width:1}
.t-min{stroke:rgba(255,255,255,.22);stroke-width:1}
.t-maj{stroke:rgba(255,255,255,.78);stroke-width:1.6}
.g-track,.g-arc{fill:none;stroke-width:4.5;stroke-linecap:round}
.g-track{stroke:rgba(255,255,255,.08)}
.g-arc{stroke-dasharray:0 200;transition:stroke-dasharray .65s cubic-bezier(.25,.8,.25,1);filter:drop-shadow(0 0 6px rgba(255,106,19,.55))}
.g-needle{transform-origin:60px 60px;transform:rotate(-135deg);transition:transform .65s cubic-bezier(.25,.8,.25,1);filter:drop-shadow(0 0 6px rgba(255,166,77,.85))}
.g-readout{
  position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding-top:6%;pointer-events:none;
}
.g-readout strong{
  font:700 calc(var(--g)*.38)/1 "Barlow Condensed",sans-serif;
  font-variant-numeric:tabular-nums;
  color:#fff5e2;
  text-shadow:0 0 22px rgba(255,118,38,.55);
}
.g-readout span{
  margin-top:4px;
  font:600 clamp(10px,calc(var(--g)*.08),12.5px)/1 "Space Grotesk",sans-serif;
  letter-spacing:.18em;text-transform:uppercase;color:var(--muted);
}

/* Midnight Charge Telemetry Bar */
.charge-wrap{margin-top:14px}
.charge-head{
  display:flex;justify-content:space-between;align-items:center;
  font:600 11.5px/1 "Space Grotesk",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);
  margin-bottom:7px;
}
.charge-head b{color:var(--gold);font-variant-numeric:tabular-nums}
.charge-bar{
  height:6px;border-radius:999px;background:rgba(255,255,255,.08);overflow:hidden;position:relative;
}
.charge-fill{
  height:100%;width:0%;border-radius:999px;
  background:linear-gradient(90deg, var(--blue), var(--orange) 60%, var(--gold));
  box-shadow:0 0 14px rgba(255,106,19,.7);
  transition:width .7s ease;
}

/* Live launch state CTA */
.live-cta{
  display:none;margin:18px auto 6px;padding:14px 32px;border-radius:999px;
  background:linear-gradient(135deg, #ff7a26, #ffb347);color:#111419;
  font:700 16px/1 "Space Grotesk",sans-serif;letter-spacing:.04em;text-decoration:none;
  box-shadow:0 12px 32px rgba(255,106,19,.45);
  transition:transform .2s, box-shadow .2s;
}
.live-cta:hover{transform:translateY(-2px);box-shadow:0 16px 40px rgba(255,106,19,.65)}
.live .live-cta{display:inline-flex;align-items:center;gap:10px}
.live .gauges,.live .charge-wrap{display:none}

/* Center Ignition Push-Start Button docked into the lower bezel */
.ignition-dock{
  position:relative;z-index:4;
  display:flex;flex-direction:column;align-items:center;
  margin-top:-24px;
}
.ignite-btn{
  position:relative;
  display:inline-flex;align-items:center;gap:11px;
  height:52px;padding:0 26px 0 16px;border-radius:999px;
  border:2px solid rgba(255,175,92,.72);
  background:linear-gradient(180deg, #27303c, #11161e);
  color:#fff;
  font:700 14px/1 "Space Grotesk",sans-serif;letter-spacing:.14em;text-transform:uppercase;
  cursor:pointer;touch-action:manipulation;
  box-shadow:
    0 0 0 5px #07090d,
    0 10px 28px rgba(0,0,0,.65),
    0 0 28px rgba(255,106,19,.42);
  transition:transform .16s ease, box-shadow .25s ease, background .25s ease;
  animation:pulse-ring 2.6s ease-in-out infinite;
}
@keyframes pulse-ring{
  50%{box-shadow:0 0 0 5px #07090d, 0 10px 30px rgba(0,0,0,.7), 0 0 42px rgba(255,106,19,.78)}
}
.ignite-btn:hover{
  background:linear-gradient(180deg, #ff7a26, #d94d08);
  border-color:#ffe0b2;color:#111419;
}
.ignite-btn:active{transform:scale(.95)}
.ignite-icon{
  width:28px;height:28px;border-radius:50%;
  display:grid;place-items:center;
  background:rgba(255,106,19,.2);border:1.5px solid var(--orange);color:var(--gold);
  transition:background .2s, color .2s, border-color .2s;
}
.ignite-btn:hover .ignite-icon{background:#111419;border-color:#111419;color:var(--gold)}
.ignite-icon svg{width:15px;height:15px}
.live .ignition-dock{display:none}

/* Interactive 4-Circuit Product Bus */
.circuits{
  list-style:none;padding:0;
  width:100%;
  margin-top:clamp(24px,3.6vh,38px);
  display:grid;grid-template-columns:repeat(4, minmax(0,1fr));
  gap:clamp(10px,1.4vw,18px);
}
.circuit-card{
  position:relative;
  display:flex;flex-direction:column;
  border-radius:16px;
  padding:10px 10px 12px;
  background:linear-gradient(180deg, rgba(22,27,36,.88), rgba(12,15,21,.92));
  border:1px solid rgba(255,255,255,.11);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  cursor:pointer;outline:none;
  transition:transform .3s cubic-bezier(.2,.8,.2,1), border-color .3s, box-shadow .35s;
}
.circuit-card:hover,.circuit-card:focus-visible{transform:translateY(-4px);border-color:rgba(255,166,77,.65)}
.circuit-card.on{
  border-color:rgba(255,106,19,.88);
  box-shadow:0 16px 40px rgba(0,0,0,.55), 0 0 32px rgba(255,106,19,.28);
}
/* Metallic 3-pin automotive connector at top center */
.plug{
  position:absolute;top:-11px;left:50%;transform:translateX(-50%);
  display:flex;gap:4px;padding:3px 8px;border-radius:5px 5px 2px 2px;
  background:#222833;border:1px solid rgba(255,255,255,.28);
  transition:border-color .3s, box-shadow .3s;
}
.plug span{width:4px;height:6px;border-radius:1px;background:#7e8a9a;transition:background .3s}
.circuit-card.on .plug{border-color:var(--gold);box-shadow:0 0 12px rgba(255,106,19,.65)}
.circuit-card.on .plug span{background:var(--gold)}

.card-top{
  display:flex;align-items:center;justify-content:space-between;gap:6px;
  margin-bottom:8px;padding:0 2px;
}
.ch-tag{
  display:inline-flex;align-items:center;gap:5px;
  font:700 10.5px/1 "Space Grotesk",sans-serif;letter-spacing:.12em;color:var(--muted);
}
.ch-tag i{width:6px;height:6px;border-radius:50%;background:#4a5566;transition:background .3s, box-shadow .3s}
.circuit-card.on .ch-tag{color:var(--gold)}
.circuit-card.on .ch-tag i{background:var(--orange);box-shadow:0 0 10px var(--orange)}
.part-caption{
  font:500 11px/1 "DM Sans",sans-serif;color:#8e9bab;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
}
.circuit-card.on .part-caption{color:#e6eef8}

/* Optical specimen lightbox for clean white-background product cutouts */
.bay{
  position:relative;
  aspect-ratio:16/9;
  border-radius:10px;overflow:hidden;
  background:radial-gradient(circle at 50% 45%, #ffffff 62%, #e8edf3 100%);
  border:1px solid rgba(255,255,255,.16);
  box-shadow:inset 0 0 18px rgba(10,16,26,.16);
}
.bay img{
  position:absolute;inset:0;width:100%;height:100%;
  object-fit:contain;padding:8px;
  opacity:0;transform:scale(.96);
  transition:opacity .5s ease, transform .6s cubic-bezier(.2,.8,.2,1);
}
.bay img.show{opacity:1;transform:scale(1)}

.card-foot{margin-top:9px;padding:0 2px;text-align:left}
.card-foot strong{
  display:block;font:600 15px/1.2 "Space Grotesk",sans-serif;color:#fff;letter-spacing:-.01em;
}
.card-foot small{display:block;margin-top:3px;font-size:12px;color:var(--muted)}
.circuit-card.on .card-foot strong{color:var(--gold)}

/* Footer */
footer{
  width:min(1320px,100%);margin:6px auto 0;
  padding-top:12px;border-top:1px solid rgba(255,255,255,.08);
  display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 20px;
  font-size:13.5px;color:var(--muted);
}
.foot-hint{display:inline-flex;align-items:center;gap:8px;font-size:12.5px}
.foot-hint b{color:#dce5f0;font-weight:600}
.foot-links{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px}
.foot-links a{
  color:#e4ecf6;text-decoration:none;font-weight:500;
  transition:color .2s;
}
.foot-links a:hover{color:var(--gold)}
.foot-wa{
  display:inline-flex;align-items:center;gap:6px;
  padding:6px 12px;border-radius:999px;
  background:rgba(0,196,106,.14);border:1px solid rgba(0,196,106,.42);
  color:#8ff5c0 !important;font-weight:600 !important;font-size:12.5px;
}
.foot-wa:hover{background:rgba(0,196,106,.24);color:#fff !important}

/* Final 10-second full-screen countdown + midnight headlight bloom */
.finale{
  position:fixed;inset:0;z-index:20;
  display:none;place-items:center;pointer-events:none;
  background:radial-gradient(circle at center, rgba(255,106,19,.24), rgba(7,9,13,.86) 62%);
}
.ten .finale{display:grid}
.finale i{
  font:700 min(68vw,64vh)/1 "Barlow Condensed",sans-serif;font-style:normal;
  background:linear-gradient(180deg,#fff7e6,#ff8c38);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 0 60px rgba(255,106,19,.85));
  animation:beat .95s cubic-bezier(.15,.85,.3,1);
}
@keyframes beat{from{transform:scale(1.45);opacity:0}35%{transform:scale(1);opacity:1}}
.drive::after{
  content:"";position:fixed;inset:0;z-index:30;
  background:radial-gradient(circle at 50% 45%, #ffffff, #fff2d6 55%, #ff9944);
  animation:flash 1.45s ease-in forwards;
}
@keyframes flash{0%,18%{opacity:0}to{opacity:1}}

a:focus-visible,button:focus-visible,.circuit-card:focus-visible{outline:2px solid var(--gold);outline-offset:3px}

/* Responsive */
@media (max-width:960px){
  .cert-badge{display:none}
  .circuits{grid-template-columns:repeat(2, minmax(0,1fr));gap:18px 14px;margin-top:36px}
  .hud-pill{font-size:11px;padding:7px 12px}
}
@media (max-width:600px){
  header{flex-wrap:wrap;justify-content:space-between}
  .hud-pill{order:3;width:100%;justify-content:center}
  .cluster-top{flex-direction:column;align-items:flex-start;gap:4px}
  .gauges{--g:min(calc((92vw - 38px)/3), 124px)}
  .g-readout span{letter-spacing:.1em;font-size:10px}
  .circuits{gap:18px 10px}
  .card-foot strong{font-size:13.5px}
  .card-foot small{font-size:11px}
  .part-caption{display:none}
  footer{justify-content:center;text-align:center}
  .foot-links{justify-content:center}
}
/* Phones and tablets: same look, without effects that redraw blurred areas on every frame */
@media (max-width:960px),(pointer:coarse){
  .hud-pill,.cluster,.circuit-card{backdrop-filter:none;-webkit-backdrop-filter:none}
  .hud-pill{background:rgba(16,20,27,.9)}
  .beam{filter:none}
  .beam-l{background:radial-gradient(closest-side, rgba(255,150,70,.17), transparent)}
  .beam-r{background:radial-gradient(closest-side, rgba(110,150,220,.15), transparent)}
  .surge .beams{filter:none}
  .wish{animation:rise .95s cubic-bezier(.2,.8,.2,1) both}
  .digit .d-spark{display:none}
  .ignite-btn{animation:none}
  .g-arc,.g-needle,#wires g.on .w-base,#wires g.on .w-pulse{filter:none}
}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important;transition:none!important}
  .digit .d-spark,#wires .w-pulse{display:none}
  .cap{opacity:1}
}
</style>
</head>
<body>
<canvas id="sky" aria-hidden="true"></canvas>
<div class="beams" aria-hidden="true"><div class="beam beam-l"></div><div class="beam beam-r"></div></div>
<div class="grid-bg" aria-hidden="true"></div>
<svg id="wires" aria-hidden="true"></svg>

<header>
  <a class="logo-link" href="#top" aria-label="${company.name}">
    <img src="/daepl-logo-white.svg" alt="${company.name}">
  </a>
  <div class="hud-pill"><i></i><span id="pill-text">Launch Ignition · 1 Jan 2027 · 12:00 AM IST</span></div>
  <div class="hud-right">
    <div class="cert-badge"><b>IATF 16949</b> · ISO 9001 · Since 1998</div>
    <button type="button" class="sound-btn" id="sound-btn" aria-pressed="false" aria-label="Sound">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 5L6 9H2v6h4l5 4V5z"/>
        <path id="snd-wave" d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" opacity=".35"/>
      </svg>
      <span id="snd-lbl">Tap for sound</span>
    </button>
  </div>
</header>

<main id="top">
  <section class="hero">
    <h1>
      <span class="wish">Happy New Year</span>
      <span class="year-wrap">
        <svg class="year" viewBox="0 8 978 318" role="img" aria-label="2027">
          <defs>
            <linearGradient id="cable-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffb85c"/>
              <stop offset="45%" stop-color="#ff6a13"/>
              <stop offset="100%" stop-color="#d94506"/>
            </linearGradient>
          </defs>
          ${digitsSvg}
        </svg>
      </span>
    </h1>
    <p class="subline">
      <span class="tagline">Trust On Quality · Powering Every Connection Into 2027</span>
      <span id="when" aria-live="polite">Our new website goes live at <b>12:00 AM</b> on <b>1 January 2027</b></span>
    </p>
  </section>

  <section class="cluster-shell" aria-label="Launch countdown cockpit">
    <div class="cluster">
      <div class="cluster-top">
        <span class="status-msg" id="ecu-msg">ECU Diagnostics Ready · Tap any circuit or Ignite 2027</span>
        <span class="ist-clock" id="ist-clock">IST --:--:--</span>
      </div>
      <div class="gauges" role="timer" aria-label="Time remaining until website launch">
        ${gaugeHtml("h", "Hours", "#ff6a13")}
        ${gaugeHtml("m", "Minutes", "#ffb14d")}
        ${gaugeHtml("s", "Seconds", "#45a6ff")}
      </div>
      <div class="charge-wrap">
        <div class="charge-head">
          <span>2027 Midnight Ignition Charge</span>
          <b id="charge-pct">0%</b>
        </div>
        <div class="charge-bar"><div class="charge-fill" id="charge-fill"></div></div>
      </div>
      <a class="live-cta" id="live-cta" href="">Enter Deep Auto Electricals &rarr;</a>
    </div>
  </section>

  <div class="ignition-dock">
    <button type="button" class="ignite-btn" id="ignite">
      <span class="ignite-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
          <path d="M12 3v8"/>
          <path d="M18.36 6.64a9 9 0 1 1-12.73 0"/>
        </svg>
      </span>
      <span>Ignite 2027</span>
    </button>
  </div>

  <ul class="circuits" aria-label="Deep Auto Electricals product divisions">
    ${circuitCardsHtml}
  </ul>
</main>

<footer>
  <div class="foot-hint">
    <span>Tap the night sky for <b>fireworks</b> · Click any <b>circuit module</b> to energize</span>
  </div>
  <div class="foot-links">
    <a href="${phoneHref}">${company.phone}</a>
    <a href="mailto:${company.email}">${company.email}</a>
    <a class="foot-wa" href="${company.whatsappHref}" target="_blank" rel="noreferrer">WhatsApp Team</a>
  </div>
</footer>

<div class="finale" aria-hidden="true"></div>

<script>
(function(){
  var launch = ${launchAt}, skew = ${now} - Date.now(), live = false;
  var B = document.body.classList;
  var $ = function(id){ return document.getElementById(id); };
  var q = function(sel){ return document.querySelector(sel); };
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var light = matchMedia("(max-width:960px),(pointer:coarse)").matches;

  // --- Synthesized sound (no audio files). Browsers only allow it after a tap or key press. ---
  var actx = null, master = null, noise = null, cracks = [], wantSound = true, lastGesture = 0;
  function running(){ return !!actx && actx.state === "running"; }
  function ready(){ return wantSound && !!actx && (running() || Date.now() - lastGesture < 600); }
  function showSound(){
    var on = wantSound && running(), btn = $("sound-btn");
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-pressed", String(on));
    $("snd-lbl").textContent = on ? "Sound on" : wantSound ? "Tap for sound" : "Sound off";
    $("snd-wave").setAttribute("opacity", on ? "1" : ".35");
  }
  function initAudio(){
    if(!actx){
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if(!Ctx) return;
      try { if(navigator.audioSession) navigator.audioSession.type = "playback"; } catch(err){}
      actx = new Ctx();
      master = actx.createGain(); master.gain.value = 0.9;
      var limiter = actx.createDynamicsCompressor();
      master.connect(limiter); limiter.connect(actx.destination);
      noise = actx.createBuffer(1, actx.sampleRate, actx.sampleRate);
      var d = noise.getChannelData(0);
      for(var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      for(var v = 0; v < 6; v++) cracks.push(makeCrack(0.007 + v * 0.0025));
      actx.onstatechange = showSound;
      setInterval(playStrings, 200);
    }
    if(wantSound && !running()){ var p = actx.resume(); if(p) p.then(showSound, function(){}); }
  }
  function setSound(on){
    wantSound = on;
    if(on) initAudio();
    if(master) master.gain.setTargetAtTime(on ? 0.9 : 0, actx.currentTime, 0.03);
    showSound();
  }
  $("sound-btn").onclick = function(){
    lastGesture = Date.now();
    if(wantSound && running()) setSound(false);
    else { setSound(true); playClick(); }
  };
  ["pointerdown", "pointerup", "touchend", "click", "keydown"].forEach(function(name){
    addEventListener(name, function(e){
      if(!wantSound || running() || (e.target.closest && e.target.closest("#sound-btn"))) return;
      lastGesture = Date.now();
      initAudio();
    }, { capture: true, passive: true });
  });
  document.addEventListener("visibilitychange", function(){
    if(!actx) return;
    if(document.hidden) actx.suspend(); else if(wantSound) actx.resume();
  });

  function tone(type, from, to, at, len, vol){
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = type; o.frequency.setValueAtTime(from, at);
    if(to !== from) o.frequency.exponentialRampToValueAtTime(to, at + len);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(g); g.connect(master); o.start(at); o.stop(at + len + 0.02);
  }
  function hiss(kind, from, to, at, len, vol){
    var n = actx.createBufferSource(), f = actx.createBiquadFilter(), g = actx.createGain();
    n.buffer = noise; n.loop = true; f.type = kind;
    f.frequency.setValueAtTime(from, at); f.frequency.exponentialRampToValueAtTime(to, at + len);
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    n.connect(f); f.connect(g); g.connect(master);
    n.start(at, Math.random() * 0.8); n.stop(at + len + 0.02);
  }
  // One firecracker: an instant snap, a short crackling tail and a small thump
  function makeCrack(decay){
    var rate = actx.sampleRate, buf = actx.createBuffer(1, Math.floor(rate * 0.2), rate), d = buf.getChannelData(0), prev = 0;
    for(var i = 0; i < d.length; i++){
      var t = i / rate, n = Math.random() * 2 - 1;
      var snap = (n - prev * 0.55) * Math.exp(-t / decay);
      prev = n;
      d[i] = Math.max(-1, Math.min(1, snap * 1.3 + n * 0.16 * Math.exp(-t / 0.045) + Math.sin(6.283 * 150 * t) * 0.4 * Math.exp(-t / 0.022)));
    }
    return buf;
  }
  function crack(at, vol){
    var n = actx.createBufferSource(), g = actx.createGain();
    n.buffer = cracks[(Math.random() * cracks.length) | 0];
    n.playbackRate.value = 0.75 + Math.random() * 0.6;
    g.gain.value = vol * (0.55 + Math.random() * 0.45);
    n.connect(g); g.connect(master); n.start(at);
  }
  function boom(at, vol){
    var k = 0.75 + Math.random() * 0.5;
    crack(at, vol * 1.3);
    tone("sine", 125 * k, 32, at, 0.6, vol);
    hiss("lowpass", 1700 * k, 90, at, 0.95, vol * 0.8);
  }
  function playClick(){
    if(!ready()) return;
    var now = actx.currentTime;
    crack(now, 0.6); crack(now + 0.07 + Math.random() * 0.04, 0.45);
  }
  function playBeep(left){
    if(!ready()) return;
    tone("triangle", left > 3 ? 660 : 990, left > 3 ? 660 : 990, actx.currentTime, 0.4, 0.45);
  }
  function playPop(){
    if(!ready()) return;
    var now = actx.currentTime;
    boom(now, 0.45);
    for(var i = 0; i < 6; i++) crack(now + 0.25 + Math.random() * 0.75, 0.16);
  }
  function playIgnite(){
    if(!ready()) return;
    var now = actx.currentTime, at = now + 0.5;
    // The fuse burns, a long string goes off, then three big ones
    hiss("highpass", 3800, 7000, now, 0.55, 0.16);
    while(at < now + 2.5){ crack(at, 0.75); at += 0.03 + Math.random() * 0.06; }
    [0.55, 1.5, 2.55].forEach(function(s){ boom(now + s, 0.6); });
  }

  // Strings of firecrackers in the background: now and then before midnight, almost non-stop after it
  var left = 0, nextAt = 0;
  function playStrings(){
    if(!wantSound || !running()) return;
    var now = actx.currentTime;
    if(nextAt < now) nextAt = now + 0.05;
    while(nextAt < now + 0.7){
      if(left <= 0) left = 16 + Math.random() * 22;
      crack(nextAt, live ? 0.6 : 0.4);
      nextAt += 0.035 + Math.random() * 0.075;
      if(--left <= 0){
        boom(nextAt, live ? 0.5 : 0.3);
        nextAt += live ? 0.3 + Math.random() * 0.4 : 1.6 + Math.random() * 2;
      }
    }
  }
  showSound();

  // --- Subtle Pointer Parallax for Ambient Glow ---
  if(!still && !light){
    addEventListener("pointermove", function(e){
      document.documentElement.style.setProperty("--mx", (e.clientX / innerWidth * 100).toFixed(1) + "%");
      document.documentElement.style.setProperty("--my", (e.clientY / innerHeight * 100).toFixed(1) + "%");
    }, { passive: true });
  }

  // --- Countdown Gauges + IST Clock + Charge Telemetry ---
  var sweep = false, shownTen = 0;
  var shown = {};
  // Touch the page only when a value really changed
  function changed(key, value){
    if(shown[key] === value) return false;
    shown[key] = value;
    return true;
  }
  function setGauge(id, val, max){
    var txt = (val < 10 ? "0" : "") + val;
    var frac = sweep ? 1 : Math.min(1, val / Math.max(1, max));
    var el = $(id);
    if(!changed(id, txt + "|" + frac)) return;
    el.textContent = txt;
    $(id + "a").style.strokeDasharray = (frac * 100).toFixed(2) + " 200";
    $(id + "n").style.transform = "rotate(" + (270 * frac - 135).toFixed(1) + "deg)";
  }

  function updateClock(nowMs){
    // Compute IST (UTC+5:30) cleanly without relying on browser timezone
    var ist = new Date(nowMs + 19800000);
    var hh = String(ist.getUTCHours()).padStart(2, "0");
    var mm = String(ist.getUTCMinutes()).padStart(2, "0");
    var ss = String(ist.getUTCSeconds()).padStart(2, "0");
    if(changed("clock", ss)) $("ist-clock").textContent = "IST " + hh + ":" + mm + ":" + ss;
  }

  function tick(){
    if(live) return;
    var nowMs = Date.now() + skew;
    updateClock(nowMs);
    var leftMs = launch - nowMs;
    var left = Math.ceil(leftMs / 1000);
    if(left <= 0) return goLive();

    var hrs = Math.floor(left / 3600);
    var mins = Math.floor(left / 60) % 60;
    var secs = left % 60;
    setGauge("h", hrs, Math.max(24, hrs));
    setGauge("m", mins, 60);
    setGauge("s", secs, 60);

    // 24-hour final-day ignition charge percentage
    var daySpan = 86400000;
    var pct = Math.max(2, Math.min(99.9, (1 - leftMs / daySpan) * 100));
    if(changed("charge", pct.toFixed(2))){
      $("charge-pct").textContent = pct.toFixed(1) + "%";
      $("charge-fill").style.width = pct.toFixed(2) + "%";
    }

    if(left <= 10 && left !== shownTen){
      shownTen = left;
      B.add("ten");
      q(".finale").innerHTML = "<i>" + left + "</i>";
      playBeep(left);
    }
    setTimeout(tick, 120);
  }

  function goLive(){
    live = true;
    B.remove("ten");
    B.add("live", "surge");
    energize(-1);
    $("pill-text").textContent = "HAPPY NEW YEAR 2027 · WEBSITE LIVE";
    $("when").innerHTML = "<b>Happy New Year 2027!</b> Our new website is officially live.";
    $("ecu-msg").textContent = "All Systems Live · Welcome to Deep Auto Electricals";
    $("live-cta").href = location.href;
    step = 0; beat = 0;
    playIgnite();
    var wait = 6200 + Math.random() * 2400;
    if(!still) setTimeout(function(){ B.add("drive"); }, wait - 1400);
    setTimeout(function(){ location.reload(); }, wait);
  }
  document.addEventListener("visibilitychange", function(){ if(!document.hidden) tick(); });

  // --- Interactive 4-Circuit Wiring Harness ---
  var cards = [].slice.call(document.querySelectorAll(".circuit-card"));
  var wiresSvg = $("wires"), turn = 0, holdUntil = 0;

  function energize(index){
    cards.forEach(function(card, i){
      var on = index < 0 || i === index;
      card.classList.toggle("on", on);
      if(wiresSvg.children[i]) wiresSvg.children[i].classList.toggle("on", on);
    });
  }

  function cyclePhoto(card){
    var imgs = [].slice.call(card.querySelectorAll(".bay img"));
    if(imgs.length < 2) return;
    var cur = imgs.findIndex(function(im){ return im.classList.contains("show"); });
    var next = (cur + 1) % imgs.length;
    imgs.forEach(function(im, idx){ im.classList.toggle("show", idx === next); });
    var cap = card.querySelector("[data-caption]");
    if(cap) cap.textContent = imgs[next].getAttribute("data-label") || "";
  }

  function autoStep(){
    if(live || Date.now() < holdUntil) return;
    var idx = turn % cards.length;
    if(turn >= cards.length) cyclePhoto(cards[idx]);
    energize(idx);
    turn++;
  }

  cards.forEach(function(card, i){
    var activate = function(){
      holdUntil = Date.now() + 4500;
      energize(i);
      cyclePhoto(card);
      playClick(460 + i * 75);
      $("ecu-msg").textContent = "Circuit CH-0" + (i + 1) + " Energized · " + card.querySelector("strong").textContent;
      var r = card.getBoundingClientRect();
      fire(r.left + r.width / 2, Math.max(90, r.top - 110));
    };
    card.addEventListener("click", activate);
    card.addEventListener("keydown", function(e){
      if(e.key === "Enter" || e.key === " "){ e.preventDefault(); activate(); }
    });
  });

  function routeWires(){
    var bodyR = document.body.getBoundingClientRect();
    var hub = $("ignite").getBoundingClientRect();
    var cluster = q(".cluster-shell").getBoundingClientRect();
    var xStart = (hub.width ? hub.left + hub.width / 2 : cluster.left + cluster.width / 2) - bodyR.left;
    var yStart = (hub.height ? hub.bottom - 14 : cluster.bottom) - bodyR.top;

    wiresSvg.setAttribute("width", Math.ceil(bodyR.width));
    wiresSvg.setAttribute("height", Math.ceil(bodyR.height));

    var wide = innerWidth > 960;
    wiresSvg.innerHTML = cards.map(function(card, i){
      var plug = card.querySelector(".plug").getBoundingClientRect();
      var tx = plug.left + plug.width / 2 - bodyR.left;
      var ty = plug.top - bodyR.top + 3;
      var spread = (i - 1.5) * (wide ? 18 : 10);
      var sx = xStart + spread;
      var sy = yStart;
      var midY = sy + (ty - sy) * (wide ? 0.52 : 0.35);
      var on = card.classList.contains("on") ? ' class="on"' : "";

      var strands = [
        { c: "#ff6a13", off: -4 },
        { c: "#45a6ff", off: 0 },
        { c: "#ffd07a", off: 4 },
      ];
      function makePath(off){
        if(!wide && i >= 2){
          // Route row-2 harness cleanly down the center spine between columns, then branch out
          var spineX = xStart + (i === 2 ? -5 : 5) + off * 0.5;
          var branchY = ty - 14;
          return "M" + (sx + off * 0.5).toFixed(1) + " " + sy.toFixed(1) +
            " L" + spineX.toFixed(1) + " " + (sy + 14).toFixed(1) +
            " L" + spineX.toFixed(1) + " " + (branchY - 10).toFixed(1) +
            " Q" + spineX.toFixed(1) + " " + branchY.toFixed(1) + " " + (tx + off * 0.6).toFixed(1) + " " + branchY.toFixed(1) +
            " L" + (tx + off * 0.6).toFixed(1) + " " + ty.toFixed(1);
        }
        return "M" + (sx + off * 0.6).toFixed(1) + " " + sy.toFixed(1) +
          " C" + (sx + off).toFixed(1) + " " + midY.toFixed(1) +
          " " + (tx + off).toFixed(1) + " " + midY.toFixed(1) +
          " " + (tx + off * 0.75).toFixed(1) + " " + ty.toFixed(1);
      }
      var mainD = makePath(0);

      var paths = '<path class="w-sheath" d="' + mainD + '"/>';
      strands.forEach(function(st){
        paths += '<path class="w-base" stroke="' + st.c + '" d="' + makePath(st.off) + '"/>';
      });
      paths += '<path class="w-pulse" pathLength="100" d="' + mainD + '"/>';
      return "<g" + on + ">" + paths + "</g>";
    }).join("");
  }

  routeWires();
  var wiredWidth = innerWidth;
  addEventListener("resize", function(){
    if(light && innerWidth === wiredWidth) return;
    wiredWidth = innerWidth;
    routeWires();
  });
  addEventListener("load", routeWires);
  if(document.fonts) document.fonts.ready.then(routeWires);

  // --- Ignite 2027 Button ---
  var wishes = [
    "Ignition Confirmed · Wishing You a Powerful & Prosperous 2027!",
    "All 4 Circuits Live · Trust On Quality Since 1998",
    "High-Beam Ready · Launching Our New Digital Home at Midnight!",
    "Precision Crimped & Energized · Happy New Year 2027 from DAEPL!"
  ];
  var wishIdx = 0;

  function triggerIgnition(withSalvo){
    sweep = true;
    holdUntil = Date.now() + 3600;
    energize(-1);
    B.add("surge");
    setTimeout(function(){ sweep = false; }, 950);
    setTimeout(function(){ if(!live) B.remove("surge"); }, 1800);
    if(withSalvo){
      $("ecu-msg").textContent = wishes[wishIdx++ % wishes.length];
      playIgnite();
      var spreadX = [0.14, 0.28, 0.42, 0.58, 0.72, 0.86];
      spreadX.forEach(function(px, k){
        setTimeout(function(){
          fire(innerWidth * px, innerHeight * (0.14 + Math.random() * 0.24));
        }, k * 140);
      });
    }
  }
  $("ignite").onclick = function(){ triggerIgnition(true); };

  // --- Cinematic Fireworks + Floating Copper Embers Canvas ---
  var canvas = $("sky"), ctx = canvas.getContext("2d");
  var W = innerWidth, H = innerHeight, rockets = [], sparks = [], embers = [];
  var palette = ["#ff6a13", "#ffb84d", "#ffe3a8", "#45a6ff", "#ffffff", "#ff8e53"];

  function resizeSky(){
    var dpr = Math.min(devicePixelRatio || 1, light ? 1.5 : 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    if(ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeSky();
  // A phone's address bar sliding away changes only the height a little: ignore that
  addEventListener("resize", function(){
    if(light && innerWidth === W && Math.abs(innerHeight - H) < 160) return;
    resizeSky();
  });

  for(var e = 0; e < (light ? 22 : 38); e++){
    embers.push({
      x: Math.random() * W, y: Math.random() * H,
      r: 0.8 + Math.random() * 1.8,
      vy: 10 + Math.random() * 24,
      vx: (Math.random() - 0.5) * 10,
      a: 0.15 + Math.random() * 0.45,
      c: e % 4 === 0 ? "#45a6ff" : "#ffb85c"
    });
  }

  function fire(px, py){
    if(!ctx || still) return;
    var side = Math.random() < 0.5 ? (0.08 + Math.random() * 0.24) : (0.68 + Math.random() * 0.24);
    var tx = px == null ? W * side : px;
    var ty = py == null ? H * (0.11 + Math.random() * 0.34) : Math.max(55, Math.min(py, H * 0.65));
    rockets.push({
      x: tx + (Math.random() - 0.5) * 50,
      y: H + 10,
      tx: tx,
      ty: ty,
      color: palette[(Math.random() * palette.length) | 0]
    });
  }

  function burst(r){
    var count = light ? 40 : 96;
    var speed = (W < 600 ? 125 : 220) * (0.75 + Math.random() * 0.45);
    var style = Math.random();
    playPop();
    sparks.push({ x: r.x, y: r.y, flash: speed * 0.72, age: 0, life: 0.32, color: r.color });
    for(var i = 0; i < count; i++){
      var angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
      var mag = style < 0.32 ? speed * (i % 2 ? 1 : 0.52) : speed * (0.25 + 0.85 * Math.sqrt(Math.random()));
      sparks.push({
        x: r.x, y: r.y,
        vx: Math.cos(angle) * mag,
        vy: Math.sin(angle) * mag,
        age: 0,
        life: (style > 0.68 ? 1.9 : 1.35) + Math.random() * 0.7,
        color: i % 5 === 0 ? "#ffffff" : r.color,
        tail: style > 0.68 ? 0.19 : 0.11,
        terminal: i % 10 === 0,
        rot: angle
      });
    }
  }

  if(ctx && !still){
    var last = 0, nextAuto = 900;
    function frame(t){
      var dt = Math.min((t - last) / 1000, 0.04);
      last = t;
      if(!document.hidden){
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = "lighter";

        // Floating ambient sparks
        for(var k = 0; k < embers.length; k++){
          var em = embers[k];
          em.y -= em.vy * dt; em.x += em.vx * dt;
          if(em.y < -10){ em.y = H + 10; em.x = Math.random() * W; }
          ctx.globalAlpha = em.a;
          ctx.fillStyle = em.c;
          ctx.beginPath(); ctx.arc(em.x, em.y, em.r, 0, 6.283); ctx.fill();
        }

        nextAuto -= dt * 1000;
        if(nextAuto <= 0){
          fire();
          if(live) fire();
          nextAuto = live ? 260 : 1250 + Math.random() * 1400;
        }

        for(var i = rockets.length - 1; i >= 0; i--){
          var rk = rockets[i];
          var dx = rk.tx - rk.x, dy = rk.ty - rk.y;
          var dist = Math.hypot(dx, dy);
          var step = H * 1.18 * dt;
          if(dist <= step){
            rk.x = rk.tx; rk.y = rk.ty;
            burst(rk);
            rockets.splice(i, 1);
            continue;
          }
          var nx = rk.x + (dx / dist) * step, ny = rk.y + (dy / dist) * step;
          ctx.globalAlpha = 0.85;
          ctx.strokeStyle = rk.color; ctx.lineWidth = 2.2; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(rk.x - (dx / dist) * 26, rk.y - (dy / dist) * 26); ctx.stroke();
          rk.x = nx; rk.y = ny;
        }

        for(var j = sparks.length - 1; j >= 0; j--){
          var sp = sparks[j];
          sp.age += dt;
          if(sp.age >= sp.life){ sparks.splice(j, 1); continue; }
          if(sp.flash){
            var g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.flash);
            g.addColorStop(0, sp.color); g.addColorStop(1, "transparent");
            ctx.globalAlpha = 0.36 * (1 - sp.age / sp.life);
            ctx.fillStyle = g;
            ctx.fillRect(sp.x - sp.flash, sp.y - sp.flash, sp.flash * 2, sp.flash * 2);
            continue;
          }
          var drag = Math.pow(0.24, dt);
          sp.vx *= drag; sp.vy = sp.vy * drag + 66 * dt;
          sp.x += sp.vx * dt; sp.y += sp.vy * dt;
          var alpha = Math.min(1, (1 - sp.age / sp.life) * 1.45);
          ctx.globalAlpha = alpha;
          if(sp.terminal){
            sp.rot += dt * 5.2;
            ctx.save(); ctx.translate(sp.x, sp.y); ctx.rotate(sp.rot);
            ctx.strokeStyle = "#ffd99c"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(0, 0, 4, 0, 6.283); ctx.moveTo(4, 0); ctx.lineTo(11.5, 0); ctx.stroke();
            ctx.restore();
            continue;
          }
          ctx.strokeStyle = sp.color; ctx.lineWidth = 2; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(sp.x, sp.y); ctx.lineTo(sp.x - sp.vx * sp.tail, sp.y - sp.vy * sp.tail); ctx.stroke();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(function(t){ last = t; frame(t); });

    addEventListener("pointerdown", function(e){
      if(!e.target.closest("a,button,.circuit-card")) fire(e.clientX, e.clientY);
    });
  }

  // Boot sequence
  if(still){ energize(-1); }
  else {
    triggerIgnition(false);
    setTimeout(function(){ autoStep(); setInterval(autoStep, 2600); }, 1900);
  }
  tick();
})();
</script>
</body>
</html>`;
}
