"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Menu, Phone, X } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { navLinks } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Logo from "@/components/shared/Logo";

const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const lastYRef = useRef(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 24);
      // Hide while scrolling down (past the header's own height),
      // bring it back as soon as the user scrolls up.
      if (y > 160 && y > lastYRef.current + 4) {
        setHidden(true);
      } else if (y < lastYRef.current - 4 || y <= 160) {
        setHidden(false);
      }
      lastYRef.current = y;
      // Scroll progress bar: plain scroll listener, no GSAP needed.
      const bar = progressRef.current;
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(y / max, 1) : 0;
        bar.style.transform = `scaleX(${progress})`;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      onFocus={() => setHidden(false)}
      className={cn(
        // Sticky with a negative top offset on md+ so the utility bar
        // scrolls away and only the main bar sticks. Scrolling down
        // slides the whole header out of view; scrolling up returns it.
        "sticky top-0 z-50 transition-transform duration-300 ease-out md:-top-9",
        hidden && !menuOpen ? "-translate-y-full" : "translate-y-0",
      )}
    >
      {/* Top utility bar */}
      <div className="hidden bg-[linear-gradient(90deg,var(--color-ink)_0%,var(--color-deep)_60%,var(--color-primary)_130%)] text-white md:block">
        <div className="container-x flex h-9 items-center justify-between text-xs">
          <p className="inline-flex items-center gap-1.5 text-white/75">
            <MapPin className="size-3.5 text-solar" aria-hidden="true" />
            Bara Bazar, Khyber Pakhtunkhwa — serving across Pakistan
          </p>
          <div className="flex items-center gap-5">
            {siteConfig.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex min-h-9 items-center gap-1.5 font-semibold text-white/85 transition-colors hover:text-solar"
              >
                <Phone className="size-3.5 text-accent" aria-hidden="true" />
                {phone.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main bar: light glass */}
      <div
        className={cn(
          "relative border-b transition-all duration-300",
          scrolled || menuOpen
            ? "border-border/70 bg-white/85 shadow-[0_12px_40px_-18px_rgb(4_30_58/0.35)] backdrop-blur-xl"
            : "border-transparent bg-white/70 backdrop-blur-md",
        )}
      >
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-11 items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isActive(link.href)
                    ? "text-deep"
                    : "text-foreground/75 hover:text-deep",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-4 bottom-1.5 h-0.5 origin-left rounded-full bg-solar transition-transform duration-300",
                    isActive(link.href) ? "scale-x-100" : "scale-x-0",
                  )}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={siteConfig.phones[0].href}
              className="hidden min-h-11 items-center gap-2 rounded-full px-3 text-sm font-bold text-deep transition-colors hover:text-primary xl:inline-flex"
            >
              <span className="grid size-9 place-items-center rounded-full bg-sand text-primary ring-1 ring-accent/25">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              {siteConfig.phones[0].label}
            </a>
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/contact">Get a Free Quote</Link>
            </Button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white text-deep transition-colors hover:border-accent hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
            >
              {menuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu (below lg) */}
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
                      "flex min-h-11 items-center rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                      isActive(link.href)
                        ? "bg-sand text-deep shadow-[inset_3px_0_0_var(--color-solar)]"
                        : "text-foreground/80 hover:bg-muted hover:text-deep",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-3">
                <Button asChild className="w-full" size="lg">
                  <Link href="/contact">Get a Free Quote</Link>
                </Button>
              </li>
              <li className="flex gap-2 pt-2">
                {siteConfig.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-white px-3 py-2.5 text-sm font-semibold text-deep"
                  >
                    <Phone className="size-4 text-primary" aria-hidden="true" />
                    {phone.label}
                  </a>
                ))}
              </li>
            </ul>
          </nav>
        </div>

        {/* Scroll progress bar */}
        <div
          ref={progressRef}
          className="bg-gradient-brand absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0"
          aria-hidden="true"
        />
      </div>
    </header>
  );
};

export default Header;
