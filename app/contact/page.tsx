import { Suspense } from "react";
import type { Metadata } from "next";

import { siteImages } from "@/lib/constants";
import { getProduct } from "@/lib/products";
import ContactCards from "@/components/contact/ContactCards";
import ContactSection from "@/components/contact/ContactSection";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a free solar quotation from NRCS Solar System, Shop No. 5–6, Adnan Market, Near HBL Bank, Bara Bazar. Call 0333-9988467 or 0307-0520447, email, or send an online enquiry. Serving across Pakistan.",
};

interface ContactPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

/**
 * Resolves the optional ?product=<slug> quote link from product pages and
 * prefills the form message. Rendered inside Suspense because it reads
 * search params at request time.
 */
async function ContactSectionWithProduct({
  searchParams,
}: ContactPageProps) {
  const params = await searchParams;
  const slug = typeof params.product === "string" ? params.product : undefined;
  const product = slug ? getProduct(slug) : undefined;
  const initialMessage = product
    ? `I would like a quote for: ${product.name}. `
    : undefined;

  return <ContactSection initialMessage={initialMessage} />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get your free solar quotation"
        description="Call, email or visit our Bara Bazar shop. Share your electricity bill and load details for the most accurate quotation."
        image={siteImages.contactHero}
        imageAlt={siteImages.contactHeroAlt}
        breadcrumb="Contact"
      />
      <div className="scale-100 lg:scale-85 2xl:scale-100">
        <ContactCards />
        <Suspense fallback={<ContactSection />}>
          <ContactSectionWithProduct searchParams={searchParams} />
        </Suspense>
      </div>
      <CtaBand
        title="Prefer to talk it through first?"
        description="Call us and describe your home, shop or factory load — we will guide you on system type, size and next steps."
      />
    </>
  );
}
