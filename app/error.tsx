"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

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
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 pt-44 pb-24 text-center sm:px-6">
      <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
        Something went wrong
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        An unexpected error occurred while loading this page. Please try again,
        or contact us on WhatsApp if the problem continues.
      </p>
      <Button onClick={retry} size="lg" className="mt-8">
        <RotateCcw aria-hidden="true" />
        Try Again
      </Button>
    </section>
  );
}
