import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/lib/config";
import Reveal from "@/components/shared/Reveal";

const cardClasses =
  "group rounded-3xl border border-border bg-card p-7 shadow-[0_18px_45px_-32px_rgb(0_51_122/0.5)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_28px_55px_-24px_rgb(0_96_192/0.45)]";

const iconClasses =
  "grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white";

const linkClasses =
  "mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none";

const ContactCards = () => {
  return (
    <section className="bg-background">
      <div className="container-x pt-16 lg:pt-20">
        <Reveal stagger>
          <div className="grid gap-6 md:grid-cols-3">
            <article data-reveal-item className={cardClasses}>
              <span className={iconClasses}>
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
                className={linkClasses}
              >
                Find us on Google
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </article>

            <article data-reveal-item className={cardClasses}>
              <span className={iconClasses}>
                <Phone className="size-6" aria-hidden="true" />
              </span>
              <h2 className="font-display mt-5 text-xl font-bold text-foreground">
                Call Us
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Talk to our team about systems, products, maintenance or
                repair.
              </p>
              <div className="mt-2">
                {siteConfig.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="flex min-h-11 items-center text-base font-bold text-foreground tabular-nums transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {phone.label}
                  </a>
                ))}
              </div>
            </article>

            <article data-reveal-item className={cardClasses}>
              <span className={iconClasses}>
                <Mail className="size-6" aria-hidden="true" />
              </span>
              <h2 className="font-display mt-5 text-xl font-bold text-foreground">
                Email Us
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Send your electricity bill and load details — website
                enquiries reach this inbox directly.
              </p>
              <a href={`mailto:${siteConfig.email}`} className={linkClasses}>
                <span className="break-all">{siteConfig.email}</span>
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </a>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default ContactCards;
