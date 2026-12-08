import Image from "next/image";
import { Facebook, MapPinned } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { siteImages } from "@/lib/constants";
import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/shared/Reveal";

const ContactSection = () => {
  return (
    <section className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8 lg:py-24">
        <Reveal>
          <div className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_28px_60px_-38px_rgb(10_30_46/0.55)] sm:p-9">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Request your free quotation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Fill this in and we will open WhatsApp with your enquiry ready
              to send. The more load detail you share, the more accurate your
              quotation.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </Reveal>

        <Reveal className="space-y-6">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-[0_24px_55px_-35px_rgb(10_30_46/0.6)]">
            <Image
              src={siteImages.shopDesk}
              alt={siteImages.shopDeskAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent"
              aria-hidden="true"
            />
            <p className="absolute bottom-4 left-4 text-sm font-bold text-white">
              Inside our Bara Bazar shop
            </p>
          </div>

          <div className="rounded-[2rem] bg-ink p-7 text-white">
            <h3 className="font-display inline-flex items-center gap-2 text-lg font-bold">
              <MapPinned className="size-5 text-primary" aria-hidden="true" />
              Service Area
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {siteConfig.serviceArea}. From our Bara Bazar base we serve
              Peshawar and Khyber Pakhtunkhwa, with installations and service
              delivered across Pakistan.
            </p>
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold text-white/85 transition-colors hover:border-primary hover:text-primary"
            >
              <Facebook className="size-4" aria-hidden="true" />
              See our work on Facebook
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
