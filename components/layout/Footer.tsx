import Link from "next/link";
import { Clock3, Facebook, MapPin, MessageCircle, Phone } from "lucide-react";

import { siteConfig, whatsappLink } from "@/lib/config";
import { navLinks } from "@/lib/constants";
import Logo from "@/components/shared/Logo";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

const Footer = async () => {
  const year = await getCopyrightYear();

  return (
    <footer className="bg-ink text-white">
      <div className="bg-panel-grid">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              Solar, electrical and electronics solutions for homes, businesses
              and industry — quality products, honest guidance and complete
              installation services.
            </p>
            <p className="mt-4 text-sm font-semibold text-primary">
              Powering every home, business &amp; industry across Pakistan.
            </p>
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-primary hover:text-primary"
            >
              <Facebook className="size-4" aria-hidden="true" />
              Follow us on Facebook
            </a>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-display text-base font-bold">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/65 transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-base font-bold">Our Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              <li>Residential solar systems</li>
              <li>Commercial &amp; industrial solar</li>
              <li>On-grid, off-grid &amp; hybrid</li>
              <li>Panels, inverters &amp; batteries</li>
              <li>Electrical products</li>
              <li>Electronics products</li>
              <li>Installation, maintenance &amp; repair</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold">Contact</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/65">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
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
                    className="flex gap-2.5 transition-colors hover:text-primary"
                  >
                    <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {phone.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappLink(
                    "Assalam-o-Alaikum, I want a quotation for a solar system.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 transition-colors hover:text-primary"
                >
                  <MessageCircle className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock3 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{siteConfig.serviceArea}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-white/50 sm:px-6 md:flex-row md:text-left lg:px-8">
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
