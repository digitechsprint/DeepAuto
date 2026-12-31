import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AboutPage, ApplicationPage, CareersPage, ContactPage, CustomersPage, HowWeWorkPage, InfrastructurePage,
  JobDetailPage, LegalPage, LifePage, ProductCategoryPage, QualityPage, ThankYouPage,
} from "@/components/pages";
import { categories, company, jobs } from "@/lib/company";
import { content } from "@/lib/content";

type Props = { params: Promise<{ slug: string[] }> };

const general = `${company.name} | ${company.certifications} Certified · Since ${company.since}`;

const pages: Record<string, { title: string; description: string }> = {
  about: { title: "About DAEPL", description: content.about.lead },
  "how-we-work": { title: "How we work", description: general },
  infrastructure: { title: "Infrastructure", description: content.infrastructure.lead },
  quality: { title: "Quality & certifications", description: content.quality.lead },
  customers: { title: "Our customers", description: content.customers.lead },
  "life-at-daepl": { title: "CSR & life at DAEPL", description: general },
  careers: { title: "Careers", description: content.careers.lead },
  "careers/apply": { title: "Submit General Application", description: content.careers.cta.text },
  contact: { title: "Contact", description: content.contact.lead },
  privacy: { title: "Privacy Policy", description: general },
  terms: { title: "Terms of Use", description: general },
  "thank-you": { title: "Thank you", description: general },
};

export function generateStaticParams() {
  return [
    ...Object.keys(pages),
    ...categories.map((category) => `products/${category.slug}`),
    ...jobs.map((job) => `careers/${job.slug}`),
  ].map((path) => ({ slug: path.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const path = slug.join("/");
  const page = pages[path];
  if (page) return { ...page, ...(path === "thank-you" ? { robots: { index: false } } : {}) };
  if (slug.length === 2 && slug[0] === "products") {
    const category = categories.find((item) => item.slug === slug[1]);
    if (category) return { title: category.name, description: category.summary };
  }
  if (slug.length === 2 && slug[0] === "careers") {
    const job = jobs.find((item) => item.slug === slug[1]);
    if (job) return { title: job.title, description: job.summary };
  }
  return {};
}

export default async function RoutePage({ params }: Props) {
  const { slug } = await params;
  const [first, second] = slug;
  if (slug.length > 2) notFound();
  if (first === "products" && second) return <ProductCategoryPage slug={second} />;
  if (first === "careers" && second === "apply") return <ApplicationPage />;
  if (first === "careers" && second) return <JobDetailPage slug={second} />;
  if (second) notFound();

  switch (first) {
    case "about": return <AboutPage />;
    case "how-we-work": return <HowWeWorkPage />;
    case "infrastructure": return <InfrastructurePage />;
    case "quality": return <QualityPage />;
    case "customers": return <CustomersPage />;
    case "life-at-daepl": return <LifePage />;
    case "careers": return <CareersPage />;
    case "contact": return <ContactPage />;
    case "privacy": return <LegalPage type="privacy" />;
    case "terms": return <LegalPage type="terms" />;
    case "thank-you": return <ThankYouPage />;
    default: notFound();
  }
}
