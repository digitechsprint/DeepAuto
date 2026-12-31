/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { PhotoFill } from "@/components/photo-fill";
import { photo } from "@/lib/photo";
import { ArrowIcon } from "@/components/site";
import { EnquiryForm } from "@/components/forms";
import { HomeHero } from "@/components/home-hero";
import { OfficeMap } from "@/components/office-map";
import { MilestoneDrive, MilestoneRoad, RoadAhead } from "@/components/road";
import { ScrollReveal } from "@/components/scroll-reveal";
import { StackCards } from "@/components/stack-cards";
import { Counter, Gallery, JobBoard, ShareJob } from "@/components/interactive";
import { StoryScroller } from "@/components/story/story-sections";
import { content } from "@/lib/content";
import {
  categories, certificates, company, directCustomers, facilities, img, jobs, labEquipment, machineGroups, managingDirector, milestones,
  oemBrands, plants, qualityAspects, qualityLab, qualityPolicy, roadmap, salesContact, stats, strengths, vision, type Category, type Product,
} from "@/lib/company";
import { legalAddress, legalSubject, legalUpdated, privacyPolicy, termsOfUse, type LegalBlock } from "@/lib/legal";

/*
 * Every sentence shown to visitors comes from the approved content document
 * (lib/content.ts and lib/company.ts). Change the wording there, not here.
 */

/** Gives the last sentence (or last two words) of a heading the accent colour. */
function Accent({ text, tag: Tag = "span" }: { text: string; tag?: "span" | "em" }) {
  const m = text.match(/^(.+[.!?,])\s+(.+)$/);
  const words = text.split(" ");
  const [a, b] = m ? [m[1], m[2]] : [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
  return <>{a} <Tag>{b}</Tag></>;
}


function ImagePanel({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <div className={`image-panel ${className}`} role="img" aria-label={alt}><PhotoFill src={src} sizes="(max-width: 900px) 100vw, 60vw" /><span className="image-shade" /></div>;
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`eyebrow${light ? " eyebrow-light" : ""}`}><span className="eyebrow-dot" />{children}</span>;
}

export function PageHero({ eyebrow, title, lead, image, compact = false, crumbs }: { eyebrow: string; title: React.ReactNode; lead?: string; image?: string; compact?: boolean; crumbs?: { href?: string; label: string }[] }) {
  const trail = crumbs ?? [{ label: eyebrow.split("·")[0].trim() }];
  return (
    <section className={`page-hero${compact ? " page-hero-compact" : ""}`}>
      {image && <><PhotoFill src={image} sizes="100vw" priority /><span className="page-hero-shade" /></>}
      <div className="container page-hero-inner">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        {lead && <p>{lead}</p>}
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {trail.map((c) => <span key={c.label} className="crumb"><span aria-hidden="true">/</span>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</span>)}
        </nav>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, text, centered = false, light = false }: { eyebrow: string; title: React.ReactNode; text?: string; centered?: boolean; light?: boolean }) {
  return <div className={`section-title${centered ? " section-title-center" : ""}${light ? " section-title-light" : ""}`}><Eyebrow light={light}>{eyebrow}</Eyebrow><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function CtaBand({ eyebrow, title, text, href = "/rfq", label = "Request a Quote" }: { eyebrow?: string; title: React.ReactNode; text: string; href?: string; label?: string }) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>{eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}<h2>{title}</h2><p>{text}</p></div>
        <div className="cta-band-actions">
          <Link href={href} className="button button-lime">{label} <ArrowIcon /></Link>
          <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="button button-outline-light">WhatsApp Our Team <ArrowIcon /></a>
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ category }: { category: Category }) {
  return (
    <Link className="category-feature" href={`/products/${category.slug}`}>
      <div className="category-feature-image category-feature-photo" role="img" aria-label={category.name}><PhotoFill src={category.image} sizes="(max-width: 900px) 90vw, 460px" /></div>
      <span className="category-feature-index">{category.number}</span>
      <div className="category-feature-copy"><span className="category-tagline">{category.tagline}</span><h3>{category.name}</h3><p>{category.summary}</p><span className="text-button" aria-hidden="true"><ArrowIcon /></span></div>
    </Link>
  );
}

function ProductTile({ product, index }: { product: Product; index: number }) {
  return (
    <div className="product-tile">
      <div className="product-tile-image product-tile-photo" role="img" aria-label={product.name}><PhotoFill src={product.image} sizes="(max-width: 600px) 90vw, 400px" /><span>0{index + 1}</span></div>
      <div className="product-tile-copy"><h3>{product.name}</h3></div>
    </div>
  );
}


function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={`marquee${reverse ? " marquee-reverse" : ""}`}>
      <div className="marquee-track">
        {[0, 1].map((n) => <div className="marquee-set" key={n} aria-hidden={n === 1}>{items.map((item) => <span key={item}>{item}</span>)}</div>)}
      </div>
    </div>
  );
}


/* ------------------------------------------------------------ how we work */

export function HowWeWorkPage() {
  const { capability } = content.infrastructure;
  return (
    <>
      <section className="page-hero page-hero-split">
        <div className="container page-hero-grid">
          <div className="page-hero-inner">
            <Eyebrow light>How we work</Eyebrow>
            <h1><Accent text={capability.title} tag="em" /></h1>
            <p>{capability.intro}</p>
            <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>How we work</span></nav>
          </div>
          <div className="page-hero-visual" aria-hidden="true"><img {...photo("/images/story/hero.webp", "(max-width: 900px) 100vw, 60vw")} alt="" fetchPriority="high" /></div>
        </div>
      </section>
      <StoryScroller />
      <CtaBand eyebrow={content.about.cta.eyebrow} title={<Accent text={content.about.cta.title} />} text={content.about.cta.text} />
    </>
  );
}

/* ------------------------------------------------------------------- home */

export function HomePage() {
  const { about, products, infrastructure, quality, customers, careers } = content;
  return (
    <div className="home-page">
      <HomeHero />

      <section className="intro-section section-space">
        <div className="container intro-grid">
          <ScrollReveal className="intro-aside"><Eyebrow>{about.story.eyebrow}</Eyebrow></ScrollReveal>
          <ScrollReveal className="intro-copy" delay={100}>
            <h2><Accent text={about.story.title} /></h2>
            <p>{about.story.paras[0]}</p>
            <Link href="/about" className="text-button">About DAEPL <ArrowIcon /></Link>
          </ScrollReveal>
          <ScrollReveal className="intro-visual" delay={180} direction="right"><ImagePanel src={img.shopFloor} alt="Wire harness assembly line" className="intro-image" /></ScrollReveal>
        </div>
      </section>

      <section className="metrics-strip">
        <div className="container metrics-grid">
          {stats.map((s, i) => <ScrollReveal className="metric-item" key={s.label} delay={i * 80}><strong><Counter value={s.value} suffix={s.suffix} /></strong><span>{s.label}</span></ScrollReveal>)}
        </div>
      </section>

      <section className="products-section section-space">
        <div className="container">
          <ScrollReveal className="section-heading heading-split">
            <div><Eyebrow>{products.portfolio.eyebrow}</Eyebrow><h2><Accent text={products.portfolio.title} /></h2></div>
            <div className="heading-side"><p>{products.portfolio.intro}</p><Link href="/products" className="text-button">Products <ArrowIcon /></Link></div>
          </ScrollReveal>
          <div className="product-card-grid product-card-grid-4">
            {categories.map((c, i) => (
              <ScrollReveal key={c.slug} delay={i * 80}>
                <Link href={`/products/${c.slug}`} className="product-card">
                  <div className="product-card-image product-card-photo" role="img" aria-label={c.name}><PhotoFill src={c.image} sizes="(max-width: 600px) 90vw, 440px" /><span className="product-number">{c.number}</span><span className="product-open"><ArrowIcon diagonal /></span></div>
                  <div className="product-card-copy"><div><h3>{c.name}</h3><p>{c.tagline}</p></div><span className="product-link-icon"><ArrowIcon /></span></div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <StackCards />

      <section className="industries-section section-space">
        <div className="container">
          <SectionTitle eyebrow="Our customers" title={<Accent text={customers.industriesTitle} />} centered />
          <div className="industries-grid">{customers.industries.map((x, i) => <ScrollReveal className="industry-card" key={x.title} delay={i * 80}><span>{x.number}</span><h3>{x.title}</h3><p>{x.text}</p></ScrollReveal>)}</div>
        </div>
      </section>

      <section className="factory-editorial section-space">
        <div className="container">
          <ScrollReveal className="factory-editorial-heading">
            <div><Eyebrow>{infrastructure.capability.eyebrow}</Eyebrow><h2><Accent text={infrastructure.capability.title} /></h2></div>
            <p>{infrastructure.capability.intro}</p>
          </ScrollReveal>
          <div className="factory-mosaic">
            <ScrollReveal className="factory-frame factory-frame-large" direction="left"><ImagePanel src={img.crimping} alt="Terminal and joint crimping" className="factory-image" /><span className="factory-image-caption">Terminal &amp; joint crimping</span></ScrollReveal>
            <ScrollReveal className="factory-frame factory-frame-tall" direction="right" delay={120}><ImagePanel src={img.womenTall} alt="Wire harness assembly line" className="factory-image" /><span className="factory-image-caption">Wire harness assembly line</span></ScrollReveal>
            <ScrollReveal className="factory-note"><p>{infrastructure.capability.highlight}</p><Link href="/infrastructure" className="text-button">Infrastructure <ArrowIcon /></Link></ScrollReveal>
            <ScrollReveal className="factory-frame factory-frame-wide" delay={100}><ImagePanel src={img.toolRoom} alt="In-house tool room" className="factory-image" /><span className="factory-image-caption">In-house tool room</span></ScrollReveal>
          </div>
        </div>
      </section>

      <section className="quality-band quality-feature">
        <div className="container quality-band-inner">
          <ScrollReveal className="quality-feature-image" direction="left"><ImagePanel src={img.lab} alt="Internal laboratory" className="quality-lab-image" /><span className="factory-image-caption">Internal laboratory</span></ScrollReveal>
          <ScrollReveal className="quality-feature-copy" direction="right">
            <Eyebrow>{quality.policy.eyebrow}</Eyebrow>
            <h2><Accent text={quality.policy.title} /></h2>
            <p>{qualityPolicy}</p>
            <div className="quality-seals">
              <div className="quality-seal"><span>IATF</span><strong>16949</strong><small>2016</small></div>
              <div className="quality-seal"><span>ISO</span><strong>9001</strong><small>2015</small></div>
              <div className="quality-seal"><span>ISO</span><strong>14001</strong><small>2015</small></div>
            </div>
            <Link href="/quality" className="text-button">Quality &amp; certifications <ArrowIcon /></Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="oem-section">
        <div className="container oem-head">
          <ScrollReveal><Eyebrow>{customers.oem.eyebrow}</Eyebrow><h2><Accent text={customers.oem.title} /></h2></ScrollReveal>
          <ScrollReveal delay={100}><p>{customers.oem.intro}</p><Link href="/customers" className="text-button">Our customers <ArrowIcon /></Link></ScrollReveal>
        </div>
        <Marquee items={oemBrands} />
        <Marquee items={directCustomers} reverse />
        <p className="container partner-disclaimer">{customers.disclaimer}</p>
      </section>

      <section className="milestone-section section-space">
        <div className="container">
          <div className="milestone-head"><SectionTitle eyebrow={about.milestones.eyebrow} title={<Accent text={about.milestones.title} />} /><Link href="/about#milestones" className="text-button">Key milestones <ArrowIcon /></Link></div>
          <MilestoneRoad items={milestones} />
        </div>
      </section>

      <section className="careers-teaser">
        <div className="container careers-teaser-inner">
          <div><Eyebrow light>Careers</Eyebrow><h2><Accent text={careers.title} /></h2><p>{careers.lead}</p><Link href="/careers" className="button button-lime">Careers <ArrowIcon /></Link></div>
          <ImagePanel src={img.harnessOperator} alt="Wire harness assembly" className="careers-image" />
          <div className="careers-shape" aria-hidden="true">D<span>/</span>A</div>
        </div>
      </section>

      <section className="home-cta">
        <div className="container home-cta-inner">
          <Eyebrow>{about.cta.eyebrow}</Eyebrow>
          <h2><Accent text={about.cta.title} /></h2>
          <Link href="/rfq" className="button button-dark">Request a Quote <ArrowIcon /></Link>
          <p>{about.cta.text}</p>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ about */

const mdPhoto = "/images/team/managing-director.webp";

export function AboutPage() {
  const { about } = content;
  return (
    <>
      <PageHero eyebrow="About" title={<Accent text={about.title} tag="em" />} lead={about.lead} image={img.assemblyHall} />

      <section className="section-space">
        <div className="container about-intro">
          <div className="about-story-visual">
            <div><Eyebrow>{about.story.eyebrow}</Eyebrow><h2><Accent text={about.story.title} /></h2></div>
            <ImagePanel src={img.harnessFloor} alt="Wire harness assembly line" className="about-story-photo" />
          </div>
          <div className="about-story-copy">{about.story.paras.map((p, i) => <p key={p} className={i === 0 ? "body-lead" : undefined}>{p}</p>)}</div>
        </div>
      </section>

      <section className="section-space policy-section">
        <div className="container md-message">
          <div className="md-head"><Eyebrow>{about.md.eyebrow}</Eyebrow><h2><Accent text={about.md.title} /></h2></div>
          <aside className="md-aside">
            <figure className="md-portrait">
              <img loading="lazy" {...photo(mdPhoto, "(max-width: 900px) 90vw, 480px")} alt={`${managingDirector.name}, ${managingDirector.role}`} />
              <figcaption><strong>{managingDirector.name}</strong>{managingDirector.role}</figcaption>
            </figure>
            <blockquote>{about.md.quote}</blockquote>
          </aside>
          <div className="md-copy">
            <p><strong>{about.md.greeting}</strong></p>
            {about.md.paras.map((p) => <p key={p}>{p}</p>)}
            <div className="md-sign">
              <span className="md-sign-regards">{about.md.regards}</span>
              <span className="md-sign-name">{managingDirector.name.replace("Mr. ", "")}</span>
              <span className="md-sign-role">Managing Director</span>
              <span className="md-sign-company">{company.name}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow="DAEPL" title={<Accent text={about.glance.title} />} />
          <div className="about-facts">{about.glance.items.map(([v, l]) => <div key={v}><strong>{v}</strong>{l && <span>{l}</span>}</div>)}</div>
        </div>
      </section>

      <section className="vision-section section-space">
        <div className="container">
          <SectionTitle eyebrow={about.vision.eyebrow} title={<Accent text={about.vision.title} />} light />
          <div className="vision-grid">{vision.map((v, i) => <ScrollReveal key={v.title} delay={i * 90} className="vision-card"><span>0{i + 1}</span><h3>{v.title}</h3><p>{v.text}</p></ScrollReveal>)}</div>
        </div>
      </section>

      <PolicySection {...about.policy} />

      <section className="timeline-section section-space" id="milestones">
        <div className="container">
          <SectionTitle eyebrow={about.milestones.eyebrow} title={<Accent text={about.milestones.title} />} text={about.milestones.intro} />
          <MilestoneDrive items={milestones} />
        </div>
      </section>

      <section className="roadmap-section section-space">
        <div className="container">
          <SectionTitle light eyebrow={about.roadmap.eyebrow} title={<Accent text={about.roadmap.title} />} text={about.roadmap.intro} />
          <RoadAhead items={roadmap} />
        </div>
      </section>

      <section className="section-space strengths-section">
        <div className="container">
          <SectionTitle eyebrow={about.strengths.eyebrow} title={<Accent text={about.strengths.title} />} />
          <div className="strengths-grid">{strengths.map((s, i) => <ScrollReveal key={s.title} delay={(i % 5) * 60} className="strength-card"><span>{String(i + 1).padStart(2, "0")}</span><h3>{s.title}</h3><p>{s.text}</p></ScrollReveal>)}</div>
        </div>
      </section>

      <CtaBand eyebrow={about.cta.eyebrow} title={<Accent text={about.cta.title} />} text={about.cta.text} />
    </>
  );
}

function PolicySection({ eyebrow, title, intro, pillars }: { eyebrow: string; title: string; intro: string; pillars: readonly { title: string; text: string }[] }) {
  return (
    <section className="section-space policy-section">
      <div className="container policy-grid">
        <div><Eyebrow>{eyebrow}</Eyebrow><h2><Accent text={title} /></h2><blockquote>{qualityPolicy}</blockquote></div>
        <div className="policy-pillars"><span className="policy-label">{intro}</span>{pillars.map((p, i) => <ScrollReveal key={p.title} delay={i * 80} className="policy-pillar"><i style={{ background: ["var(--orange)", "var(--deep-lift)", "var(--blue)"][i] }} /><div><h3>{p.title}</h3><p>{p.text}</p></div></ScrollReveal>)}</div>
      </div>
    </section>
  );
}


/* ------------------------------------------------------------------ products */

export function ProductOverview() {
  const { products } = content;
  return (
    <>
      <PageHero eyebrow="Products" title={<Accent text={products.title} tag="em" />} lead={products.lead} image={img.harnessTaping} />
      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow={products.portfolio.eyebrow} title={<Accent text={products.portfolio.title} />} text={products.portfolio.intro} />
          <div className="category-grid category-grid-4">
            {categories.map((category) => <CategoryCard key={category.slug} category={category} />)}
          </div>
          <div className="portfolio-strip">
            {categories.flatMap((category) => category.products.map((product) => (
              <Link key={`${category.slug}-${product.slug}`} href={`/products/${category.slug}`} className="portfolio-chip">
                <img loading="lazy" {...photo(product.image, "(max-width: 900px) 90vw, 480px")} alt="" />
                <span>{product.name}</span>
              </Link>
            )))}
          </div>
          <ProductCta href="/rfq" />
        </div>
      </section>
    </>
  );
}

function ProductCta({ href }: { href: string }) {
  const { cta } = content.products;
  return (
    <div className="note-banner">
      <span className="note-icon">↗</span>
      <p><strong>{cta.title}</strong> {cta.text}</p>
      <Link href={href} className="button button-dark">Request a Quote <ArrowIcon /></Link>
    </div>
  );
}

export function ProductCategoryPage({ slug }: { slug: string }) {
  const category = categories.find((item) => item.slug === slug);
  if (!category) return <NotFoundPage />;
  const words = category.name.split(" ");
  const last = words.pop();
  const { portfolio } = content.products;
  return (
    <>
      <PageHero
        eyebrow={`Products · ${category.number}`}
        title={<>{words.join(" ")} <em>{last}</em></>}
        lead={category.summary}
        image={category.photo}
        crumbs={[{ href: "/products", label: "Products" }, { label: category.name }]}
      />
      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow={category.name} title={category.tagline} />
        </div>
        <div className="container product-tiles-grid">
          {category.products.map((product, index) => <ProductTile key={product.slug} product={product} index={index} />)}
        </div>
        <div className="container">
          <ProductCta href={`/rfq?product=${encodeURIComponent(category.name)}`} />
        </div>
      </section>
      <section className="related-section section-space">
        <div className="container">
          <SectionTitle eyebrow={portfolio.eyebrow} title={<Accent text={portfolio.title} />} />
          <div className="related-grid">
            {categories.filter((item) => item.slug !== slug).map((item) => <CategoryCard key={item.slug} category={item} />)}
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------ infrastructure */

const galleryItems = [
  { src: img.shopFloor, caption: "Wire harness assembly line" },
  { src: img.crimping, caption: "Terminal & joint crimping" },
  { src: img.wireStripping, caption: "Wire cutting & stripping" },
  { src: img.toolRoom, caption: "In-house tool room" },
  { src: img.powerPress, caption: "Auto & semi-auto power presses" },
  { src: img.moulding, caption: "Plastic injection moulding" },
  { src: img.welding, caption: "Spot welding & heat sealing" },
  { src: img.lab, caption: "Internal laboratory" },
  { src: img.storage, caption: "FIFO material storage" },
  { src: img.office, caption: "Office & planning team" },
];

function FacilityCards() {
  return (
    <div className="facility-cards">
      {facilities.map((item) => (
        <article key={item.title} className="facility-card">
          <img loading="lazy" {...photo(item.image, "(max-width: 900px) 100vw, 50vw")} alt={item.title} />
          <div>
            <h3>{item.title}</h3>
            <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}

function LabSection({ eyebrow, title, intro, items, photos }: {
  eyebrow: string; title: string; intro: string; items: { name: string; use: string }[]; photos: string[];
}) {
  return (
    <section className="section-space lab-section">
      <div className="container lab-grid">
        <div>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h2><Accent text={title} /></h2>
          <p>{intro}</p>
          <ul className="lab-list">
            {items.map((item) => <li key={item.name}><strong>{item.name}</strong><span>{item.use}</span></li>)}
          </ul>
        </div>
        <div className="lab-photos">
          {photos.map((src) => <img key={src} loading="lazy" {...photo(src, "(max-width: 900px) 100vw, 60vw")} alt="Internal laboratory" />)}
        </div>
      </div>
    </section>
  );
}

export function InfrastructurePage() {
  const { infrastructure } = content;
  const { capability, lab, standards, tour, cta } = infrastructure;
  return (
    <>
      <PageHero eyebrow="Infrastructure" title={<Accent text={infrastructure.title} tag="em" />} lead={infrastructure.lead} image={img.autoCrimping} />
      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow={capability.eyebrow} title={<Accent text={capability.title} />} text={capability.intro} />
          <div className="capability-stats-grid">
            {stats.map((stat) => (
              <div key={stat.label} className="capability-stat">
                <strong><Counter value={stat.value} suffix={stat.suffix} /></strong>
                <h3>{stat.label}</h3>
                <p>{stat.text}</p>
              </div>
            ))}
          </div>
          <p className="capability-highlight">{capability.highlight}</p>
        </div>
      </section>
      <section className="machines-section section-space">
        <div className="container">
          <SectionTitle eyebrow="Infrastructure" title={<Accent text={infrastructure.machines} />} />
          <div className="machine-list">
            {machineGroups.map((group, index) => (
              <ScrollReveal key={group.title} className={`machine-block${index % 2 ? " machine-block-flip" : ""}`}>
                <div className="machine-photo">
                  <img loading="lazy" {...photo(group.image, "(max-width: 900px) 100vw, 50vw")} alt={group.title} />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="machine-copy">
                  <span className="machine-total"><strong>{group.total}</strong> machines</span>
                  <h3>{group.title}</h3>
                  <table className="machine-table">
                    <thead><tr><th>Machine / utility</th><th>Qty.</th><th>Make</th></tr></thead>
                    <tbody>{group.rows.map((row) => <tr key={row.join("|")}><td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody>
                  </table>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <LabSection {...lab} items={labEquipment} photos={[img.labTesting, img.labInstruments, img.wireSectionTester]} />
      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow={standards.eyebrow} title={<Accent text={standards.title} />} />
          <FacilityCards />
        </div>
      </section>
      <section className="section-space gallery-section">
        <div className="container">
          <SectionTitle eyebrow={tour.eyebrow} title={<Accent text={tour.title} />} />
          <Gallery items={galleryItems} />
        </div>
      </section>
      <CtaBand title={cta.title} text={cta.text} href="/contact" label="Plan a Visit" />
    </>
  );
}

/* ------------------------------------------------------------------- quality */

export function QualityPage() {
  const { quality } = content;
  const { certs, aspects, lab, cta } = quality;
  return (
    <>
      <PageHero eyebrow="Quality & Certification" title={<Accent text={quality.title} tag="em" />} lead={quality.lead} image={img.labTesting} />
      <PolicySection {...quality.policy} />
      <section className="section-space cert-section">
        <div className="container">
          <SectionTitle eyebrow={certs.eyebrow} title={<Accent text={certs.title} />} text={certs.intro} light />
          <div className="cert-showcase">
            {certificates.map((cert) => (
              <ScrollReveal key={cert.code} className="cert-tile">
                <div className="cert-image"><img loading="lazy" {...photo(cert.image, "(max-width: 700px) 90vw, 420px")} alt={`${cert.code} certificate`} /></div>
                <div className="cert-copy">
                  <h3>{cert.code}</h3>
                  {cert.title && <p>{cert.title}</p>}
                  <dl>{cert.details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow={aspects.eyebrow} title={<Accent text={aspects.title} />} text={aspects.intro} />
          <div className="aspect-grid">
            {qualityAspects.map((aspect) => (
              <ScrollReveal key={aspect.number} className="aspect-card">
                <span>{aspect.number}</span>
                <h3>{aspect.title}</h3>
                <p>{aspect.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <LabSection eyebrow="Internal laboratory" title={lab.title} intro={lab.intro} items={qualityLab} photos={[img.labTesting, img.microscope, img.lab]} />
      <CtaBand title={cta.title} text={cta.text} href="/contact" label="Contact Quality Team" />
    </>
  );
}

/* ----------------------------------------------------------------- customers */

export function CustomersPage() {
  const { customers } = content;
  const { direct, oem, cta } = customers;
  return (
    <>
      <PageHero eyebrow="Customers" title={<Accent text={customers.title} tag="em" />} lead={customers.lead} image={img.meetingRoom} />
      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow={direct.eyebrow} title={<Accent text={direct.title} />} text={direct.intro} />
          <div className="logo-wall">{directCustomers.map((name) => <div key={name} className="logo-tile">{name}</div>)}</div>
        </div>
      </section>
      <section className="section-space oem-wall-section">
        <div className="container">
          <SectionTitle eyebrow={oem.eyebrow} title={<Accent text={oem.title} />} text={oem.intro} light />
          <div className="logo-wall logo-wall-dark">{oemBrands.map((name) => <div key={name} className="logo-tile">{name}</div>)}</div>
        </div>
      </section>
      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow="Customers" title={<Accent text={customers.industriesTitle} />} />
          <div className="industries-grid">
            {customers.industries.map((item) => (
              <div key={item.number} className="industry-card"><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={cta.title} text={cta.text} />
    </>
  );
}

/* ------------------------------------------------------------ life at DAEPL */

export function LifePage() {
  const { about, careers } = content;
  return (
    <>
      <PageHero eyebrow="CSR & life at DAEPL" title={<>CSR & life <em>at DAEPL</em></>} image={img.womenLine} />
      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow={about.vision.eyebrow} title={<Accent text={about.vision.title} />} />
          <div className="csr-cards">
            {vision.map((item, index) => (
              <ScrollReveal key={item.title} delay={(index % 3) * 90} className="csr-card">
                <span style={{ background: ["var(--orange)", "var(--deep-lift)", "var(--blue)"][index % 3] }} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space gallery-section">
        <div className="container">
          <SectionTitle eyebrow={content.infrastructure.tour.eyebrow} title={<Accent text={content.infrastructure.tour.title} />} />
          <Gallery items={galleryItems} />
        </div>
      </section>
      <CtaBand title={careers.cta.title} text={careers.cta.text} href="/careers/apply" label="Submit General Application" />
    </>
  );
}

/* ------------------------------------------------------------------- careers */

export function CareersPage() {
  const { careers } = content;
  const { why, hiring, cta } = careers;
  return (
    <>
      <PageHero eyebrow="Careers" title={<Accent text={careers.title} tag="em" />} lead={careers.lead} image={img.harnessOperator} />
      <section className="section-space">
        <div className="container careers-intro">
          <div><Eyebrow>{why.eyebrow}</Eyebrow><h2><Accent text={why.title} /></h2><p>{why.intro}</p></div>
          <div className="careers-value-cards">
            {why.points.map((point, index) => (
              <div key={point.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{point.title}</h3><p>{point.text}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="job-listings section-space" id="openings">
        <div className="container">
          <div className="jobs-heading"><div><Eyebrow>Careers</Eyebrow><h2><Accent text={careers.openings} /></h2></div></div>
          <JobBoard jobs={jobs} />
        </div>
      </section>
      <section className="section-space">
        <div className="container">
          <SectionTitle eyebrow={hiring.eyebrow} title={<Accent text={hiring.title} />} />
          <ol className="hire-steps">
            {hiring.steps.map((step) => <li key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}
          </ol>
        </div>
      </section>
      <CtaBand title={cta.title} text={cta.text} href="/careers/apply" label="Submit General Application" />
    </>
  );
}

export function JobDetailPage({ slug }: { slug: string }) {
  const job = jobs.find((item) => item.slug === slug);
  if (!job) return <NotFoundPage />;
  const facts = [["Plant", job.plant], ["Experience", job.experience], ["Vacancies", String(job.openings)]];
  return (
    <>
      <PageHero compact eyebrow={`Careers · ${job.department}`} title={job.title} lead={job.summary} crumbs={[{ href: "/careers", label: "Careers" }, { label: job.title }]} />
      <section className="section-space">
        <div className="container form-layout job-layout">
          <div className="job-detail">
            <dl className="job-facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <ShareJob title={job.title} path={`/careers/${job.slug}`} />
            <Link href="/careers#openings" className="text-button">Current openings <ArrowIcon /></Link>
          </div>
          <EnquiryForm kind="apply" role={job.title} />
        </div>
      </section>
    </>
  );
}

export function ApplicationPage() {
  const { why, cta } = content.careers;
  return (
    <>
      <PageHero compact eyebrow="Careers" title={<>Submit General <em>Application</em></>} lead={cta.text} crumbs={[{ href: "/careers", label: "Careers" }, { label: "Submit General Application" }]} />
      <section className="section-space">
        <div className="container form-layout">
          <div className="form-side-note">
            <Eyebrow>{why.eyebrow}</Eyebrow>
            <h2><Accent text={why.title} /></h2>
            <p>{why.intro}</p>
          </div>
          <EnquiryForm kind="apply" />
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------- contact & rfq */

const telHref = (phone: string) => `tel:+91${phone.replace(/\D/g, "").slice(-10)}`;

export function ContactPage() {
  const { contact } = content;
  const [head, branch] = plants;
  const [days, hours] = company.hours.split(" | ");
  return (
    <>
      <PageHero compact eyebrow="Contact" title={<Accent text={contact.title} tag="em" />} lead={contact.lead} />
      <section className="section-space">
        <div className="container contact-cards-grid">
          <div className="contact-card contact-card-main">
            <span>{head.name}</span>
            <h3>{company.name}</h3>
            <address>{company.address.map((line) => <span key={line}>{line}</span>)}</address>
            <a href={company.phoneHref}>{company.phone}</a>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
          <div className="contact-card">
            <span>{branch.name}</span>
            <h3>{company.name}</h3>
            <address>{(branch.lines ?? [branch.address]).map((line) => <span key={line}>{line}</span>)}</address>
            <a href={company.phoneHref}>{company.phone}</a>
          </div>
          <div className="contact-card">
            <span>{contact.business}</span>
            <h3>{salesContact.name}</h3>
            <p>{salesContact.role}</p>
            <a href={telHref(salesContact.phone)}>{salesContact.phone}</a>
            <a href={telHref(salesContact.alt)}>{salesContact.alt}</a>
            <a href={`mailto:${salesContact.email}`}>{salesContact.email}</a>
          </div>
        </div>
        <div className="container">
          <div className="office-hours">
            <div><span>Office Timing</span><strong>Head office and branch office</strong></div>
            <p>{days}</p>
            <p>{hours}</p>
          </div>
          <div className="office-maps">
            {plants.map((p) => <OfficeMap key={p.slug} plant={p} company={company.name} />)}
          </div>
        </div>
        <div className="container contact-layout">
          <div className="contact-side">
            <Eyebrow>{contact.write.eyebrow}</Eyebrow>
            <h2><Accent text={contact.write.title} /></h2>
            <p>{contact.write.intro}</p>
            <div className="contact-quick">
              <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="button button-dark">Chat on WhatsApp <ArrowIcon /></a>
              <a href={company.phoneHref} className="button button-outline-dark">Call {company.phone}</a>
            </div>
          </div>
          <EnquiryForm kind="contact" />
        </div>
      </section>
    </>
  );
}

export function RfqPage({ product = "" }: { product?: string }) {
  const { rfq } = content;
  return (
    <>
      <PageHero compact eyebrow="Request a quote" title={<Accent text={rfq.title} tag="em" />} lead={rfq.lead} />
      <section className="section-space">
        <div className="container form-layout">
          <div className="form-side-note">
            <Eyebrow>{rfq.include.eyebrow}</Eyebrow>
            <h2><Accent text={rfq.include.title} /></h2>
            <ol className="rfq-steps">{rfq.include.points.map((point) => <li key={point.title}><strong>{point.title}</strong><span>{point.text}</span></li>)}</ol>
            <div className="form-privacy"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg><p>{rfq.privacy}</p></div>
            <p className="rfq-direct">For assistance: <a href={company.phoneHref}>{company.phone}</a> | <a href={`mailto:${salesContact.email}`}>{salesContact.email}</a></p>
          </div>
          <EnquiryForm key={product} kind="rfq" product={product} />
        </div>
      </section>
    </>
  );
}

/* --------------------------------------------------- legal, thank-you and 404 */

/* Groups consecutive bullets into one list so each document reads as headings, paragraphs and lists. */
function LegalBlocks({ blocks }: { blocks: LegalBlock[] }) {
  const out: React.ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (!items.length) return;
    out.push(<ul key={`list-${out.length}`}>{items.map((item) => <li key={item}>{item}</li>)}</ul>);
    items = [];
  };
  const policyLabel = "Privacy Policy: ";
  for (const [kind, text] of blocks) {
    if (kind === "li") { items.push(text); continue; }
    flush();
    const key = `${kind}-${out.length}`;
    if (kind === "h2") out.push(<h2 key={key}>{text}</h2>);
    else if (kind === "h3") out.push(<h3 key={key}>{text}</h3>);
    else if (text.startsWith(policyLabel)) out.push(<p key={key}><Link href="/privacy">Privacy Policy</Link>: {text.slice(policyLabel.length)}</p>);
    else out.push(<p key={key}>{text}</p>);
  }
  flush();
  return <>{out}</>;
}

export function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const privacy = type === "privacy";
  return (
    <>
      <PageHero compact eyebrow={company.short} title={privacy ? <>Privacy <em>Policy</em></> : <>Terms <em>of Use</em></>} />
      <section className="section-space">
        <article className="container legal-content">
          <p className="legal-updated">Last Updated: {legalUpdated}</p>
          <LegalBlocks blocks={privacy ? privacyPolicy : termsOfUse} />
          <address className="legal-contact">
            <strong>{company.name}</strong>
            {legalAddress.map((line) => <span key={line}>{line}</span>)}
            <span><b>Email:</b> <a href={`mailto:${company.email}`}>{company.email}</a></span>
            {!privacy && <span><b>Website:</b> <a href="https://www.deepautoelectricals.com">www.deepautoelectricals.com</a></span>}
            <em>Please mention &ldquo;{legalSubject[type]}&rdquo; in the subject line of your email to help us direct your communication appropriately.</em>
          </address>
        </article>
      </section>
    </>
  );
}

export function ThankYouPage() {
  return (
    <section className="thankyou-page">
      <div className="container thankyou-inner">
        <span className="thankyou-check">✓</span>
        <h1>Thank <span>you</span></h1>
        <p>For assistance: <a href={company.phoneHref}>{company.phone}</a> | <a href={`mailto:${salesContact.email}`}>{salesContact.email}</a></p>
        <div className="hero-actions">
          <Link href="/" className="button button-dark">Home <ArrowIcon /></Link>
          <Link href="/products" className="button button-outline-dark">Products <ArrowIcon /></Link>
        </div>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return (
    <section className="thankyou-page notfound-page">
      <div className="container thankyou-inner">
        <span className="notfound-code">404</span>
        <h1>Page <span>not found</span></h1>
        <div className="hero-actions">
          <Link href="/" className="button button-dark">Home <ArrowIcon /></Link>
          <Link href="/products" className="button button-outline-dark">Products <ArrowIcon /></Link>
          <Link href="/contact" className="button button-outline-dark">Contact <ArrowIcon /></Link>
        </div>
      </div>
    </section>
  );
}
