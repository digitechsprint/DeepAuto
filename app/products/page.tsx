import type { Metadata } from "next";
import { ProductOverview } from "@/components/pages";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: "Products",
  description: content.products.lead,
};

export default function Products() {
  return <ProductOverview />;
}
