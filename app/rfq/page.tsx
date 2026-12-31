import { Metadata } from "next";
import { RfqPage } from "@/components/pages";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: content.rfq.lead,
};

export default async function RequestQuote({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product = "" } = await searchParams;
  return <RfqPage product={product} />;
}
