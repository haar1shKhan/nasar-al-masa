import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/ui/JsonLd";
import PlainList from "@/components/ui/PlainList";
import RowList from "@/components/ui/RowList";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Eyebrow from "@/components/ui/Eyebrow";
import ArrowLink from "@/components/ui/ArrowLink";
import Media from "@/components/ui/Media";
import ProductTile from "@/components/catalogue/ProductTile";
import { categoryName, getProduct, products, productsByCategory } from "@/data/products";
import { productDetails } from "@/data/product-details";
import { productEnquiry } from "@/lib/contact";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: productDetails[slug]?.seoTitle ?? product.name,
    description: `${product.description ?? product.name} Supplied by Nasar Al Masa in the UAE.`,
    path: `/catalogue/${product.slug}`,
    // Transparent cutouts preview badly on dark chat backgrounds, so those pages use the default image
    image: product.image && product.imageFit !== "cutout" ? { url: product.image, alt: product.name } : undefined,
  });
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const enquiry = productEnquiry(product.name, product.model);
  const category = categoryName(product.category);
  const gallery = (product.images ?? []).filter((src) => src !== product.image);
  const detail = productDetails[product.slug];
  const related = detail
    ? detail.related.map(getProduct).filter((p) => p !== undefined)
    : productsByCategory(product.category)
        .filter((p) => p.slug !== product.slug)
        .slice(0, 3);
  const serviceLink =
    product.category === "hvac"
      ? { href: "/services/hvac", label: "HVAC services" }
      : { href: "/services/elevators-escalators", label: "Elevator and escalator services" };
  const meta = (
    [
      ["Category", category],
      ["Brand", product.brand],
      ["Model", product.model],
    ] as [string, string | undefined][]
  ).filter(([, v]) => v);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Catalogue", path: "/catalogue" },
          { name: product.name, path: `/catalogue/${product.slug}` },
        ])}
      />
      {/* Header */}
      <header className="gutter pb-section-sm pt-36 md:pt-48">
        <p className="eyebrow">
          <Link href="/catalogue" className="opacity-50 transition-opacity hover:opacity-100">
            Catalogue
          </Link>
          <span className="opacity-50"> / </span>
          <Link href={`/catalogue?category=${product.category}`}>{category}</Link>
        </p>

        <div className="grid-12 mt-10 items-end gap-y-12 md:mt-16">
          <div className="col-span-12 md:col-span-5">
            <h1 data-reveal="heading" className="t-headline">
              {product.name}
            </h1>
            {product.description && (
              <p data-reveal="fade" className="t-body-lg mt-8 text-smoke">
                {product.description}
              </p>
            )}
            <dl data-reveal="fade" className="mt-10 border-t hairline">
              {meta.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b hairline py-3.5 text-[0.9375rem]">
                  <dt className="eyebrow pt-1 text-smoke">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div data-reveal="fade" className="mt-10 flex flex-col items-start gap-5">
              <ArrowLink href={enquiry.whatsapp} className="text-[1.125rem] md:text-[1.25rem]">
                Enquire About This Product
              </ArrowLink>
              <a href={enquiry.email} className="eyebrow text-smoke transition-colors hover:text-ink">
                Or enquire by email
              </a>
            </div>
          </div>

          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <Media
              src={product.image ?? product.images?.[0]}
              alt={product.name}
              ratio={product.imageRatio ?? "4 / 5"}
              mobileRatio={product.imageRatio ?? "4 / 5"}
              position={product.imagePosition}
              fit={product.imageFit}
              hover={false}
              priority
              sizes="(min-width: 768px) 48vw, 100vw"
            />
          </div>
        </div>
      </header>

      {detail && (
        <section className="gutter py-section-sm">
          <div className="grid-12 gap-y-10">
            <Eyebrow as="h2" className="col-span-12 md:col-span-3">
              Overview
            </Eyebrow>
            <div className="col-span-12 space-y-6 md:col-span-9">
              {detail.overview.map((p, i) => (
                <p key={i} data-reveal="fade" className={i === 0 ? "t-body-lg" : "t-body text-smoke"}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Technical information — only what exists */}
      <section className="gutter py-section-sm">
        <div className="grid-12 gap-y-10">
          <Eyebrow as="h2" className="col-span-12 md:col-span-3">
            Technical information
          </Eyebrow>
          <div className="col-span-12 md:col-span-9">
            {product.specifications && product.specifications.length > 0 ? (
              <dl className="border-t hairline">
                {product.specifications.map((s) => (
                  <div key={s.label} className="grid grid-cols-1 gap-1 border-b hairline py-5 md:grid-cols-[1fr_2fr] md:gap-8">
                    <dt className="eyebrow pt-1 text-smoke">{s.label}</dt>
                    <dd className="text-[1.0625rem] leading-relaxed">{s.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="t-body-lg text-smoke">Load, dimensions and speed are set for each project. Send your building details and the specification is confirmed with the quotation.</p>
            )}
          </div>
        </div>
      </section>

      {detail && (
        <section className="bg-stone">
          <div className="gutter py-section-sm">
            <Eyebrow as="h2" className="mb-10">
              Features and benefits
            </Eyebrow>
            <RowList items={detail.features} />
            <PlainList heading="Applications" items={detail.applications} className="mt-section-sm" />
            <div className="grid-12 mt-section-sm gap-y-8">
              <Eyebrow as="h2" className="col-span-12 md:col-span-3">
                Installation and service
              </Eyebrow>
              <div data-reveal="fade" className="col-span-12 md:col-span-8 md:col-start-5">
                <p className="t-body-lg">{detail.service}</p>
                <div className="mt-8">
                  <ArrowLink href={serviceLink.href}>{serviceLink.label}</ArrowLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Gallery — only when more than the cover image exists */}
      {gallery.length > 0 && (
        <section className="gutter py-section-sm">
          <Eyebrow className="mb-10">Gallery</Eyebrow>
          <div className="grid-12 gap-y-6 md:gap-y-10">
            {gallery.map((src, i) => (
              <div key={src} className="col-span-6 md:col-span-4">
                <Media src={src} alt={`${product.name}, image ${i + 2}`} ratio="4 / 5" fit={product.imageFit} hover={false} sizes="(min-width: 768px) 30vw, 50vw" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="gutter border-t hairline py-section">
          <div className="grid-12 mb-16 items-end gap-y-8 md:mb-24">
            <Eyebrow as="h2" className="col-span-12 md:col-span-3">
              Related products
            </Eyebrow>
            <div className="col-span-12 md:col-span-3 md:col-start-10 md:justify-self-end">
              <ArrowLink href={`/catalogue?category=${product.category}`}>View all</ArrowLink>
            </div>
          </div>
          <div className="grid-12 gap-y-16">
            {related.map((p) => (
              <div key={p.slug} className="col-span-12 sm:col-span-6 lg:col-span-4">
                <ProductTile product={p} />
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
