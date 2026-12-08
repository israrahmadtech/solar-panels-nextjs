"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

import { whatsappLink } from "@/lib/config";
import { cn } from "@/lib/utils";

const WhatsAppFloat = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(
        "Assalam-o-Alaikum, I want a quotation for a solar system.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NRCS Solar System on WhatsApp"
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
      <MessageCircle className="relative size-6" aria-hidden="true" />
    </a>
  );
};

export default WhatsAppFloat;
