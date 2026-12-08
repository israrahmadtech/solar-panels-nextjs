import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { products } from "@/lib/products";

const productSlugs = new Set(products.map((product) => product.slug));

/**
 * Returns a real 404 for unknown product slugs.
 *
 * With Cache Components the prerendered shell streams first with a 200
 * status, so a notFound() inside the page cannot change the status code.
 * Checking the slug here, before streaming starts, keeps unknown product
 * URLs as true 404 responses (Next.js loading.md, "Status codes").
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  // Static product images live under public/products/*.png and share this
  // URL prefix; only page slugs (no file extension) get the 404 check.
  if (slug && !slug.includes(".") && !productSlugs.has(slug)) {
    return NextResponse.rewrite(new URL("/not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/products/:slug",
};
