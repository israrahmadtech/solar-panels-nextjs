import Link from "next/link";
import { Home, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-primary/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 left-0 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 pt-44 pb-24 text-center sm:px-6 lg:pb-32">
        <p className="font-display text-gradient-solar text-7xl font-extrabold tabular-nums sm:text-8xl lg:text-9xl">
          404
        </p>
        <h1 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl">
          This page is in the shade
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
          The page you are looking for does not exist or may have moved. Head
          back home, or send us a message.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg">
            <Link href="/">
              <Home aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/25 bg-white/5 text-white hover:border-accent hover:text-accent"
          >
            <Link href="/contact">
              <MessageCircle aria-hidden="true" />
              Contact Us
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/25 bg-white/5 text-white hover:border-accent hover:text-accent"
          >
            <a href={siteConfig.phones[0].href}>
              <Phone aria-hidden="true" />
              {siteConfig.phones[0].label}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
