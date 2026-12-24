import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import CatalogueBrowser from "@/components/catalogue/CatalogueBrowser";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { isProductCategory, products } from "@/data/products";

export const metadata: Metadata = pageMetadata({
  title: "HVAC, Elevator and Escalator Catalogue",
  description:
    "Compare GAMI chillers, AHUs, fan coils and rooftop units with FUJI Universal elevators and escalators. Specifications, applications and enquiry for each product.",
  path: "/catalogue",
});

export default async function CataloguePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title="Equipment supplied by Nasar Al Masa."
        intro="HVAC equipment from GAMI, and elevators and escalators from FUJI Universal. Each page sets out what the equipment does, where it fits and the specifications the manufacturer publishes. Enquire by WhatsApp or email for selection and pricing."
      />
      <CatalogueBrowser products={products} initial={isProductCategory(category) ? category : "all"} />
      <ClosingCTA heading="Need a specific model?" topic="equipment from your catalogue" />
    </>
  );
}
