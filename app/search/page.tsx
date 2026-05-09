import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { fetchProductSearchResponse } from "@/lib/api";
import type { Product } from "@/lib/product";
import { parseProductListResponse } from "@/lib/parse-product-list";
import { formatProductPrice } from "@/lib/format-price";

export const dynamic = "force-dynamic";

type SearchPageProps = {
  searchParams?: Promise<{ q?: string }> | { q?: string };
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const sp = await Promise.resolve(searchParams ?? {});
  const rawQ = sp.q ?? "";
  const query = typeof rawQ === "string" ? rawQ.trim() : "";

  let products: Product[] = [];
  let fetchFailed = false;

  if (query) {
    try {
      const data = await fetchProductSearchResponse(query);
      products = parseProductListResponse(data) as Product[];
    } catch {
      fetchFailed = true;
      products = [];
    }
  }

  const titleLine =
    !query ? null : fetchFailed ? (
      <p className="text-destructive">Could not load results. Try again soon.</p>
    ) : products.length === 0 ? (
      <p className="text-muted-foreground text-lg">
        No products found for &apos;{query}&apos;
      </p>
    ) : (
      <p className="text-muted-foreground text-lg">
        {products.length} results found for &apos;{query}&apos;
      </p>
    );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button
              variant="outline"
              className="w-fit rounded-full border-border bg-secondary/50 hover:bg-secondary"
              asChild
            >
              <Link href="/">
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden />
                Back to home
              </Link>
            </Button>
          </div>

          <div className="mb-10 space-y-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Search results
            </h1>
            {!query ? (
              <p className="text-muted-foreground text-lg">
                Enter a query in the search bar above, or go back home to browse all
                deals.
              </p>
            ) : (
              titleLine
            )}
          </div>

          {query && !fetchFailed && products.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product, index) => (
                <div
                  key={product.id ?? index}
                  className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
                >
                  <img
                    src={
                      product.image_url || "https://via.placeholder.com/300x300"
                    }
                    alt={product.name}
                    className="h-48 w-full object-cover"
                  />

                  <div className="space-y-4 p-4">
                    <h2 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-tight">
                      {product.name}
                    </h2>

                    <p className="text-2xl font-bold">
                      {formatProductPrice(Number(product.price))}
                    </p>

                    <div className="grid grid-cols-1 gap-2">
                      <Button
                        asChild
                        className="w-full rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                      >
                        <a
                          href={product.affiliate_url_amazon}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          Amazon
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                      <Button
                        asChild
                        variant="secondary"
                        className="w-full rounded-xl"
                      >
                        <a
                          href={product.affiliate_url_flipkart}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          Flipkart
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
