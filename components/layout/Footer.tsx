import Link from "next/link";
import { Clock3, Facebook, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { navLinks } from "@/lib/constants";
import Logo from "@/components/shared/Logo";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

const serviceLinks = [
  { label: "Residential solar systems", href: "/solar-systems" },
  { label: "Commercial & industrial solar", href: "/solar-systems" },
  { label: "On-grid, off-grid & hybrid", href: "/solar-systems" },
  { label: "Panels, inverters & batteries", href: "/services" },
  { label: "Electrical products", href: "/services" },
  { label: "Electronics products", href: "/services" },
  { label: "Installation, maintenance & repair", href: "/services" },
];

const Footer = async () => {
  const year = await getCopyrightYear();

  return (
    <footer className="bg-[linear-gradient(160deg,var(--color-ink)_0%,var(--color-ink-soft)_55%,var(--color-deep)_120%)] text-white">
      <div className="bg-gradient-brand h-1" aria-hidden="true" />
      <div className="bg-panel-grid">
        <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-20">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Solar, electrical and electronics solutions for homes, businesses
              and industry — quality products, honest guidance and complete
              installation services.
            </p>
            <p className="mt-4 text-sm font-semibold text-accent">
              Powering every home, business &amp; industry across Pakistan.
            </p>
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-solar hover:text-solar"
            >
              <Facebook className="size-4" aria-hidden="true" />
              Follow us on Facebook
            </a>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-display text-base font-bold">
              Quick Links
              <span
                className="mt-2 block h-0.5 w-8 rounded-full bg-solar"
                aria-hidden="true"
              />
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-white/65 transition-colors hover:text-solar"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-base font-bold">
              Our Services
              <span
                className="mt-2 block h-0.5 w-8 rounded-full bg-solar"
                aria-hidden="true"
              />
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {serviceLinks.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="inline-flex min-h-9 items-center text-white/65 transition-colors hover:text-solar"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold">
              Contact
              <span
                className="mt-2 block h-0.5 w-8 rounded-full bg-solar"
                aria-hidden="true"
              />
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/65">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {siteConfig.address.line}
                  <br />
                  {siteConfig.address.area}
                </span>
              </li>
              {siteConfig.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="flex min-h-9 gap-2.5 transition-colors hover:text-solar"
                  >
                    <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {phone.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex min-h-9 gap-2.5 transition-colors hover:text-solar"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-white/80">Service area: </span>
                  {siteConfig.serviceArea}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-white/50 md:flex-row md:text-left">
            <p>
              © {year} {siteConfig.name}. All rights reserved.
            </p>
            <p>Quality Products | Best Services | Nationwide Coverage</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
