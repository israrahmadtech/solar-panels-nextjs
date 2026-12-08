import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";

import { siteConfig, whatsappLink } from "@/lib/config";
import Reveal from "@/components/shared/Reveal";

const ContactCards = () => {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <Reveal stagger>
          <div className="grid gap-6 md:grid-cols-3">
            <article
              data-reveal-item
              className="rounded-3xl border border-border bg-card p-7 shadow-[0_18px_45px_-32px_rgb(10_30_46/0.5)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary">
                <MapPin className="size-6" aria-hidden="true" />
              </span>
              <h2 className="font-display mt-5 text-xl font-bold text-foreground">
                Visit Our Shop
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {siteConfig.address.line}
                <br />
                {siteConfig.address.area}
              </p>
              <a
                href={siteConfig.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-ink"
              >
                Find us on Google
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>

            <article
              data-reveal-item
              className="rounded-3xl border border-border bg-card p-7 shadow-[0_18px_45px_-32px_rgb(10_30_46/0.5)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary">
                <Phone className="size-6" aria-hidden="true" />
              </span>
              <h2 className="font-display mt-5 text-xl font-bold text-foreground">
                Call Us
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Talk to our team about systems, products, maintenance or
                repair.
              </p>
              <div className="mt-4 space-y-1.5">
                {siteConfig.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="block text-base font-bold text-foreground transition-colors hover:text-primary"
                  >
                    {phone.label}
                  </a>
                ))}
              </div>
            </article>

            <article
              data-reveal-item
              className="rounded-3xl border border-border bg-card p-7 shadow-[0_18px_45px_-32px_rgb(10_30_46/0.5)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/15 text-accent">
                <MessageCircle className="size-6" aria-hidden="true" />
              </span>
              <h2 className="font-display mt-5 text-xl font-bold text-foreground">
                WhatsApp
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                The fastest way to get a quotation — send your electricity
                bill and load details.
              </p>
              <a
                href={whatsappLink(
                  "Assalam-o-Alaikum, I want a quotation for a solar system. I can share my electricity bill.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-colors hover:text-ink"
              >
                Start a chat
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactCards;
