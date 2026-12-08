import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import { siteConfig } from "@/lib/config";
import {
  brandsNote,
  getProduct,
  getRelatedProducts,
  products,
  specsNote,
} from "@/lib/products";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/products/ProductCard";
import ProductGallery from "@/components/products/ProductGallery";
import CtaBand from "@/components/shared/CtaBand";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    notFound();
  }
  return {
    title: product.name,
    description: `${product.tagline} ${product.description}`,
    openGraph: {
      title: `${product.name} | NRCS Solar System`,
      description: product.tagline,
      images: [{ url: product.images[0].src, alt: product.images[0].alt }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product);

  return (
    <>
      <section className="relative overflow-hidden bg-ink">
        <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
        <div
          className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative pt-[4.5rem] pb-12 sm:pt-13 lg:pt-19 lg:pb-16 2xl:pt-27">
          <Reveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 inline-flex min-h-11 flex-wrap items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/70 backdrop-blur"
            >
              <Link href="/" className="transition-colors hover:text-solar">
                Home
              </Link>
              <ChevronRight className="size-4" aria-hidden="true" />
              <Link
                href="/products"
                className="transition-colors hover:text-solar"
              >
                Products
              </Link>
              <ChevronRight className="size-4" aria-hidden="true" />
              <span className="text-solar" aria-current="page">
                {product.name}
              </span>
            </nav>

            <p className="mb-4 flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.22em] text-accent uppercase">
              <span
                className="inline-block size-1.5 rounded-full bg-solar"
                aria-hidden="true"
              />
              {product.category}
              <span className="rounded-full bg-solar px-3 py-1 text-[0.65rem] tracking-[0.16em] text-solar-foreground">
                Quote only
              </span>
            </p>
            <h1 className="font-display max-w-3xl text-4xl leading-[1.08] font-extrabold text-balance text-white sm:text-5xl lg:text-6xl">
              {product.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg lg:text-xl">
              {product.tagline}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.5fr_1fr] lg:py-20 2xl:py-24">
          <div className="min-w-0">
            <Reveal>
              <ProductGallery
                images={product.images}
                productName={product.name}
              />
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {product.description}
              </p>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Key features
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed font-medium text-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Typical specifications
              </h2>
              <div className="mt-5 overflow-x-auto rounded-[1.75rem] border border-border bg-card shadow-[0_20px_45px_-32px_rgb(0_51_122/0.5)]">
                <table className="w-full min-w-[520px] text-left text-sm sm:text-base">
                  <tbody>
                    {product.specs.map((spec, index) => (
                      <tr
                        key={spec.label}
                        className={
                          index % 2 === 0 ? "bg-sand/60" : "bg-card"
                        }
                      >
                        <th
                          scope="row"
                          className="w-2/5 px-5 py-3.5 align-top font-bold text-deep"
                        >
                          {spec.label}
                        </th>
                        <td className="px-5 py-3.5 text-muted-foreground">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-sm font-medium text-muted-foreground">
                {specsNote}
              </p>
            </Reveal>

            <Reveal className="mt-12">
              <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                Suitable for
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {product.suitableFor.map((item) => (
                  <li
                    key={item}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-deep/20 bg-white px-4 py-2 text-sm font-bold text-deep"
                  >
                    <BadgeCheck
                      className="size-4 text-primary"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {brandsNote}
              </p>
            </Reveal>
          </div>

          <aside className="min-w-0">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_28px_60px_-38px_rgb(0_51_122/0.55)] sm:p-8">
                  <p className="text-xs font-bold tracking-[0.22em] text-primary uppercase">
                    Get a quote
                  </p>
                  <h2 className="font-display mt-3 text-2xl font-bold text-foreground">
                    {product.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Share your load, roof or site details and we will confirm
                    the exact model, brand and price in a clear quotation.
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    <Button asChild size="lg">
                      <Link href={`/contact?product=${product.slug}`}>
                        <Send aria-hidden="true" />
                        Request a Quote
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="secondary">
                      <a href={siteConfig.phones[0].href}>
                        <Phone aria-hidden="true" />
                        Call {siteConfig.phones[0].label}
                      </a>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                      <Link href="/solar-systems">
                        <Calculator aria-hidden="true" />
                        Estimate my load first
                      </Link>
                    </Button>
                  </div>

                  <ul className="mt-7 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      {siteConfig.address.line}, {siteConfig.address.area}
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Mail
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-semibold break-all text-deep transition-colors hover:text-primary"
                      >
                        {siteConfig.email}
                      </a>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      Installation, maintenance and repair by our own team,
                      serving across Pakistan.
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-sand/60">
          <div className="container-x py-16 lg:py-20 2xl:py-24">
            <Reveal>
              <SectionHeading
                eyebrow="Related Products"
                title="You may also need"
                description="Products commonly paired with this one in our installations."
              />
            </Reveal>
            <Reveal
              stagger
              className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {related.map((item) => (
                <div key={item.slug} data-reveal-item className="h-full">
                  <ProductCard product={item} />
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <CtaBand
        title={`Interested in the ${product.name}?`}
        description="Send an enquiry with your load and site details, and we will reply with guidance and a clear quotation."
      />
    </>
  );
}
