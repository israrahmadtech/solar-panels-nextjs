import type { Metadata } from "next";

import { siteImages } from "@/lib/constants";
import ContactCards from "@/components/contact/ContactCards";
import ContactSection from "@/components/contact/ContactSection";
import CtaBand from "@/components/shared/CtaBand";
import PageHero from "@/components/shared/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact NRCS Solar System at Shop No. 5-6, Adnan Market, Near HBL Bank, Bara Bazar. Call 0333-9988467 or 0307-0520447, or send a WhatsApp enquiry for a free solar quotation. Serving across Pakistan.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get your free solar quotation"
        description="Call, WhatsApp or visit our Bara Bazar shop. Send your electricity bill and load details for the most accurate quotation."
        image={siteImages.contactHero}
        imageAlt={siteImages.contactHeroAlt}
        breadcrumb="Contact"
      />
      <ContactCards />
      <ContactSection />
      <CtaBand
        title="Prefer to talk it through first?"
        description="Call us and describe your home, shop or factory load — we will guide you on system type, size and next steps."
      />
    </>
  );
}
