import type { Metadata } from "next";
import { company } from "@/data/company";

/**
 * Canonical origin. nasaralmasa.com does not resolve yet, so the live Vercel address is the default.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://www.nasaralmasa.com) once the domain is connected.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://nasar-al-masa.vercel.app").replace(/\/$/, "");
export const absoluteUrl = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

const DEFAULT_IMAGE = { url: "/images/og-default.jpg", width: 1200, height: 630, alt: "Elevator lobby with an escalator and a view of the Dubai skyline" };

/** Title, description, canonical, Open Graph and Twitter for one page. Nested metadata does not merge, so it is built whole. */
export function pageMetadata({
  title,
  description,
  path,
  image,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  /** Skip the "| Nasar Al Masa" suffix */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${company.name}`;
  const images = [image ?? DEFAULT_IMAGE];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: company.name, locale: "en_AE", type: "website", images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

const businessId = `${siteUrl}/#business`;

/** Only details printed in the company documents: no opening hours, ratings or founding date. */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": businessId,
  name: company.name,
  legalName: company.legalName,
  url: siteUrl,
  logo: absoluteUrl("/images/logo-192.png"),
  image: absoluteUrl("/images/og-default.jpg"),
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Residence 1072, Entrance Offices Block B, M Floor, Office 16C, Muteena",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  founder: { "@type": "Person", name: "Khan Salim Yasin" },
};

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const serviceJsonLd = (service: { title: string; description: string; path: string }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.title,
  serviceType: service.title,
  description: service.description,
  url: absoluteUrl(service.path),
  provider: { "@id": businessId },
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
});
