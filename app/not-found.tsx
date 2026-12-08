import Link from "next/link";
import { Home, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 pt-44 pb-24 text-center sm:px-6">
        <p className="font-display text-gradient-solar text-7xl font-extrabold sm:text-8xl">
          404
        </p>
        <h1 className="font-display mt-4 text-3xl font-bold text-white sm:text-4xl">
          This page is in the shade
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
          The page you are looking for does not exist or may have moved. Head
          back home, or send us a message.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
            className="border-white/25 bg-white/5 text-white hover:border-primary hover:text-primary"
          >
            <Link href="/contact">
              <MessageCircle aria-hidden="true" />
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
