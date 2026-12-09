import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getPopularProducts } from "@/lib/products";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/products/ProductCard";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";

const PopularProducts = () => {
  const popular = getPopularProducts();

  return (
    <section className="relative overflow-hidden bg-background">
      <div
        className="absolute -top-28 left-0 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative py-16 lg:py-24 2xl:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Popular Products"
            title={
              <>
                Products our customers{" "}
                <span className="bg-[linear-gradient(100deg,#0060C0_0%,#1E9BE0_55%,#F59E0B_115%)] bg-clip-text text-transparent">
                  ask for most
                </span>
              </>
            }
            description="Panels, inverters, batteries and complete packages — every product is quoted to your load and site, with installation by our own team."
          />
        </Reveal>

        <Reveal
          stagger
          className="mt-6 2xl:mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4"
        >
          {popular.map((product) => (
            <div key={product.slug} data-reveal-item className="h-full">
              <ProductCard product={product} />
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-8 2xl:mt-10 text-center">
          <Button asChild size="lg" variant="secondary">
            <Link href="/products">
              Browse all products
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
};

export default PopularProducts;
