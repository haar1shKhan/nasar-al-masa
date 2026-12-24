import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import ServiceEntry, { type ServiceLayout } from "@/components/services/ServiceEntry";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { services } from "@/data/services";

export const metadata: Metadata = pageMetadata({
  title: "Technical Services in Fujairah and the UAE",
  description:
    "Technical services from one company: elevators and escalators, air conditioning and swimming pool construction, from design and supply to repair and maintenance.",
  path: "/services",
});

const layouts: ServiceLayout[] = ["wide-left", "portrait-right", "square-left"];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What Nasar Al Masa does."
        intro="Two core disciplines, vertical transport and HVAC, each handled from design and supply through installation to maintenance and repair. Existing equipment from other manufacturers is serviced too. Swimming pool construction is offered alongside."
      />
      <section className="gutter space-y-section-sm pb-section">
        {services.map((service, i) => (
          <ServiceEntry key={service.slug} service={service} layout={layouts[i % layouts.length]} headingAs="h2" />
        ))}
      </section>
      <ClosingCTA />
    </>
  );
}
