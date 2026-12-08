"use client";

import { useMemo, useState } from "react";
import { PackageSearch, RotateCcw, Search } from "lucide-react";

import { productCategories, products } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/shared/Reveal";
import ProductCard from "@/components/products/ProductCard";

const ALL = "All Products";

const ProductsExplorer = () => {
  const [category, setCategory] = useState<string>(ALL);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return products.filter((product) => {
      const inCategory = category === ALL || product.category === category;
      if (!inCategory) return false;
      if (!term) return true;
      const haystack = [
        product.name,
        product.category,
        product.tagline,
        product.description,
        ...product.features,
        ...product.suitableFor,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [category, query]);

  const reset = () => {
    setCategory(ALL);
    setQuery("");
  };

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter products by category"
        >
          {[ALL, ...productCategories].map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={cn(
                  "min-h-11 rounded-full px-4 py-2 text-sm font-bold transition-all focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none",
                  active
                    ? "bg-[linear-gradient(135deg,#00337A_0%,#0060C0_100%)] text-white shadow-[0_12px_28px_-12px_rgb(0_51_122/0.65)]"
                    : "border border-deep/20 bg-white/70 text-deep hover:border-primary hover:text-primary",
                )}
              >
                {item}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full max-w-md shrink-0">
          <span className="sr-only">Search products</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search panels, inverters, batteries…"
            className="h-12 w-full rounded-full border border-border bg-white pr-4 pl-12 text-sm text-foreground shadow-[0_14px_30px_-22px_rgb(0_51_122/0.6)] transition-all placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none"
          />
        </label>
      </div>

      <p className="mt-6 text-sm font-semibold text-muted-foreground" role="status">
        Showing {filtered.length} of {products.length} products
        {category !== ALL ? ` in ${category}` : ""}
        {query.trim() ? ` matching “${query.trim()}”` : ""}
      </p>

      {filtered.length > 0 ? (
        <Reveal
          key={`${category}-${query.trim().toLowerCase()}`}
          stagger
          className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {filtered.map((product) => (
            <div key={product.slug} data-reveal-item className="h-full">
              <ProductCard product={product} />
            </div>
          ))}
        </Reveal>
      ) : (
        <div className="mt-6 rounded-[2rem] border border-dashed border-deep/25 bg-sand px-6 py-14 text-center">
          <PackageSearch
            className="mx-auto size-10 text-primary"
            aria-hidden="true"
          />
          <h3 className="font-display mt-4 text-xl font-bold text-foreground">
            No products match that search
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
            Try a different category or a shorter search term — or send us an
            enquiry and we will guide you to the right product for your load.
          </p>
          <Button type="button" variant="secondary" className="mt-6" onClick={reset}>
            <RotateCcw aria-hidden="true" />
            Show all products
          </Button>
        </div>
      )}
    </div>
  );
};

export default ProductsExplorer;
