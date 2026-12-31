import type { Metadata, Viewport } from "next";
import { Allura, Barlow_Condensed, DM_Sans, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { FloatingActions, SiteFooter, SiteHeader } from "@/components/site";
import { ScrollEffects } from "@/components/scroll-effects";
import { FestivalBanner } from "@/components/festival-banner";
import { content } from "@/lib/content";
import { company, plants } from "@/lib/company";
import "./globals.css";

/* Fonts are served from our own site, so no page waits for another server. */
const display = Space_Grotesk({ subsets: ["latin"], variable: "--gf-display" });
const impact = Barlow_Condensed({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--gf-impact", preload: false });
const body = DM_Sans({ subsets: ["latin"], variable: "--gf-body" });
const ui = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--gf-ui" });
const signature = Allura({ subsets: ["latin"], weight: "400", variable: "--gf-signature", preload: false });
const fonts = [display, impact, body, ui, signature].map((font) => font.variable).join(" ");

export const metadata: Metadata = {
  metadataBase: new URL("https://www.deepautoelectricals.com"),
  title: {
    default: "Deep Auto Electricals Pvt. Ltd. | IATF 16949:2016, ISO 9001:2015 & ISO 14001:2015 Certified · Since 1998",
    template: "%s | Deep Auto Electricals",
  },
  description: content.about.lead,
  openGraph: { siteName: "Deep Auto Electricals", locale: "en_IN", type: "website", images: ["/daepl-logo.svg"] },
};

export const viewport: Viewport = { themeColor: "#1f2329" };

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  alternateName: "DAEPL",
  slogan: company.tagline,
  foundingDate: "1998-11",
  url: "https://www.deepautoelectricals.com",
  logo: "https://www.deepautoelectricals.com/daepl-logo.svg",
  email: company.email,
  telephone: company.phone,
  address: { "@type": "PostalAddress", streetAddress: "Khasra No. 23/8, 23/9, Samaypur Ext. Industrial Area, Badli Station Road, Opp. Yadav Nagar", addressLocality: "Delhi", postalCode: "110042", addressCountry: "IN" },
  location: plants.map((p) => ({ "@type": "Place", name: `${p.name} — ${p.city}`, address: p.address })),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={fonts} data-scroll-behavior="smooth">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <FestivalBanner />
        <SiteHeader />
        <ScrollEffects />
        <main>{children}</main>
        <SiteFooter />
        <FloatingActions />
      </body>
    </html>
  );
}
