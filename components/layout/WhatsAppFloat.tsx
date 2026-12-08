"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Floating contact button. Enquiries go through the contact form, which
 * emails the business inbox via FormSubmit (see lib/formsubmit.ts).
 */
const ContactFloat = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Link
      href="/contact"
      aria-label="Get a free quote from NRCS Solar System"
      className={cn(
        "fixed right-4 bottom-4 z-50 inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#F59E0B_0%,#F97316_100%)] px-4 text-solar-foreground shadow-[0_16px_36px_-12px_rgb(245_158_11/0.7)] transition-all duration-300 hover:scale-105 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:right-6 sm:bottom-6 sm:px-5",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <span
        className="absolute inset-0 rounded-full bg-solar animate-pulse-ring"
        aria-hidden="true"
      />
      <Mail className="relative size-6 shrink-0" aria-hidden="true" />
      <span className="relative hidden text-sm font-bold sm:inline">
        Get a Quote
      </span>
    </Link>
  );
};

export default ContactFloat;
