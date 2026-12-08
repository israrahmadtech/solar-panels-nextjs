import Image from "next/image";
import {
  ArrowUpRight,
  Clock3,
  Facebook,
  Mail,
  MapPin,
  MapPinned,
  Phone,
} from "lucide-react";

import { siteConfig } from "@/lib/config";
import { siteImages } from "@/lib/constants";
import ContactForm from "@/components/contact/ContactForm";
import Reveal from "@/components/shared/Reveal";

interface ContactSectionProps {
  /** Prefilled form message, e.g. from a product page quote link. */
  initialMessage?: string;
}

const ContactSection = ({ initialMessage }: ContactSectionProps) => {
  return (
    <section className="bg-background">
      <div className="container-x grid gap-10 py-16 lg:grid-cols-[1.4fr_1fr] lg:py-24 2xl:py-28">
        <Reveal>
          <div className="rounded-[2rem] border border-border bg-card p-6 shadow-[0_28px_60px_-38px_rgb(0_51_122/0.55)] sm:p-9">
            <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
              Request your free quotation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Fill this in and your enquiry will go straight to our email
              inbox. The more load detail you share, the more accurate your
              quotation.
            </p>
            <div className="mt-7">
              <ContactForm initialMessage={initialMessage} />
            </div>
          </div>
        </Reveal>

        <Reveal className="space-y-6">
          <div className="group relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-[0_24px_55px_-35px_rgb(0_51_122/0.6)]">
            <Image
              src={siteImages.shopDesk}
              alt={siteImages.shopDeskAlt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent"
              aria-hidden="true"
            />
            <p className="absolute bottom-4 left-4 text-sm font-bold text-white">
              Inside our Bara Bazar shop
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-ink p-7 text-white">
            <div
              className="bg-panel-grid absolute inset-0"
              aria-hidden="true"
            />
            <div
              className="absolute -top-20 right-0 h-52 w-52 rounded-full bg-primary/30 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative space-y-6">
              <div>
                <h3 className="font-display inline-flex items-center gap-2 text-lg font-bold">
                  <MapPin className="size-5 text-accent" aria-hidden="true" />
                  Visit Us
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {siteConfig.address.line}
                  <br />
                  {siteConfig.address.area}
                </p>
                <a
                  href={siteConfig.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold text-white/85 transition-colors hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink focus-visible:outline-none"
                >
                  Find us on Google
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </div>

              <div>
                <h3 className="font-display inline-flex items-center gap-2 text-lg font-bold">
                  <Phone className="size-5 text-accent" aria-hidden="true" />
                  Call or Email
                </h3>
                <div className="mt-2 space-y-1">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="flex min-h-11 items-center text-base font-bold text-white tabular-nums transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                    >
                      {phone.label}
                    </a>
                  ))}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex min-h-11 items-center gap-2 text-sm font-bold break-all text-white/85 transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden="true" />
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-display inline-flex items-center gap-2 text-lg font-bold">
                  <MapPinned
                    className="size-5 text-accent"
                    aria-hidden="true"
                  />
                  Service Area
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {siteConfig.serviceArea}. From our Bara Bazar base we serve
                  Peshawar and Khyber Pakhtunkhwa, with installations and
                  service delivered across Pakistan.
                </p>
              </div>

              <div>
                <h3 className="font-display inline-flex items-center gap-2 text-lg font-bold">
                  <Clock3 className="size-5 text-accent" aria-hidden="true" />
                  What Happens Next
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  Send the form with your load details and, if you can, a
                  recent electricity bill. Our team replies with guidance on
                  the right system type and size, and arranges a site survey
                  and clear quotation where needed. For anything urgent, call
                  us directly.
                </p>
              </div>

              <a
                href={siteConfig.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-bold text-white/85 transition-colors hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink focus-visible:outline-none"
              >
                <Facebook className="size-4" aria-hidden="true" />
                See our work on Facebook
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactSection;
