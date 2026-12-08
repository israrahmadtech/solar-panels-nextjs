import { productImageData } from "@/lib/productImageData";

/**
 * Serves the generated product shots (transparent PNGs) stored as base64
 * in lib/productImageData.ts. The images ship as text because the GitHub
 * connector used to publish this site cannot push binary files; if the
 * PNGs are later added under public/products/, point lib/products.ts at
 * those paths and delete this route and the data module.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const base64 = productImageData[name];

  if (typeof base64 !== "string" || base64.length === 0) {
    return new Response("Product image not found", { status: 404 });
  }

  const bytes = new Uint8Array(Buffer.from(base64, "base64"));

  return new Response(bytes, {
    headers: {
      "Content-Type": "image/png",
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
