"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, Phone, RotateCcw } from "lucide-react";

import { siteConfig } from "@/lib/config";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="bg-panel-grid absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-32 right-0 h-80 w-80 rounded-full bg-primary/30 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center px-4 pt-44 pb-24 text-center sm:px-6 lg:pb-32">
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Something went wrong
        </h1>
        <p className="mt-4 text-base leading-relaxed text-white/70">
          An unexpected error occurred while loading this page. Please try
          again, or contact us if the problem continues.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Button onClick={retry} size="lg">
            <RotateCcw aria-hidden="true" />
            Try Again
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/25 bg-white/5 text-white hover:border-accent hover:text-accent"
          >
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
