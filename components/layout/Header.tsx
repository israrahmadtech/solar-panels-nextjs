"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, Phone, X } from "lucide-react";

import { siteConfig, whatsappLink } from "@/lib/config";
import { navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Logo from "@/components/shared/Logo";

const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top bar */}
      <div className="hidden bg-ink text-white md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-1.5 text-white/75">
            <MapPin className="size-3.5 text-primary" aria-hidden="true" />
            Bara Bazar, Khyber Pakhtunkhwa — serving across Pakistan
          </p>
          <div className="flex items-center gap-5">
            {siteConfig.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex items-center gap-1.5 font-semibold text-white/85 transition-colors hover:text-primary"
              >
                <Phone className="size-3.5 text-primary" aria-hidden="true" />
                {phone.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "transition-all duration-300",
          scrolled || menuOpen
            ? "bg-background/90 shadow-[0_12px_40px_-18px_rgb(10_30_46/0.35)] backdrop-blur-xl"
            : "bg-background/70 backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  isActive(link.href)
                    ? "text-primary"
                    : "text-foreground/75 hover:text-foreground",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary transition-transform duration-300",
                    isActive(link.href) ? "scale-x-100" : "scale-x-0",
                  )}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <a
                href={whatsappLink(
                  "Assalam-o-Alaikum, I want a quotation for a solar system.",
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get a Free Quote
              </a>
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
            >
              {menuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            "grid overflow-hidden transition-[grid-template-rows] duration-300 lg:hidden",
            menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <nav
            className="min-h-0 overflow-hidden"
            aria-label="Mobile"
            aria-hidden={!menuOpen}
          >
            <ul className="space-y-1 px-4 pt-2 pb-5 sm:px-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                      isActive(link.href)
                        ? "bg-muted text-primary"
                        : "text-foreground/80 hover:bg-muted",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Button asChild className="w-full" size="lg">
                  <a
                    href={whatsappLink(
                      "Assalam-o-Alaikum, I want a quotation for a solar system.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get a Free Quote on WhatsApp
                  </a>
                </Button>
              </li>
              <li className="flex gap-2 pt-2">
                {siteConfig.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-border px-3 py-2.5 text-sm font-semibold"
                  >
                    <Phone className="size-4 text-primary" aria-hidden="true" />
                    {phone.label}
                  </a>
                ))}
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
