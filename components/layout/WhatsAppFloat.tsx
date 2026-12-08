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
        "fixed right-4 bottom-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-accent text-white shadow-[0_16px_36px_-12px_var(--color-accent)] transition-all duration-300 hover:scale-105 sm:right-6 sm:bottom-6",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <span
        className="absolute inset-0 rounded-full bg-accent animate-pulse-ring"
        aria-hidden="true"
      />
      <Mail className="relative size-6" aria-hidden="true" />
    </Link>
  );
};

export default ContactFloat;
