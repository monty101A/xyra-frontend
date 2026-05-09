"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/product";
import { parseProductListResponse } from "@/lib/parse-product-list";
import { useProductSearch } from "@/contexts/product-search-context";

export type { Product } from "@/lib/product";

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProductGrid() {
  const { searchResults } = useProductSearch();
  const [catalogProducts, setCatalogProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch(
          "https://xyra-backend-production.up.railway.app/products/"
        );
        const data = await res.json();
        const list = parseProductListResponse(data);
        setCatalogProducts(list as Product[]);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Failed to load products.");
      }
    };

    try {
      loadProducts();
    } catch (err) {
      console.error(err);
      setError("Unexpected error while loading products.");
    }
  }, []);

  const products = searchResults !== null ? searchResults : catalogProducts;

  if (error) {
    return (
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-center text-destructive">{error}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Today&apos;s Best Deals
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {searchResults !== null
              ? "Showing products that match your search."
              : "Curated deals from top platforms with maximum savings"}
          </p>
        </div>

        {products.length === 0 && (
          <p className="text-center text-muted-foreground">No products found.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <div
              key={product.id ?? index}
              className="group relative rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={product.image_url || "https://via.placeholder.com/300x300"}
                alt={product.name}
                className="w-full h-48 object-cover rounded-lg mb-3"
              />

              <div className="p-4 space-y-4">
                <h3 className="font-medium text-sm leading-tight line-clamp-2 min-h-[2.5rem]">
                  {product.name}
                </h3>

                <p className="text-2xl font-bold">
                  {formatPrice(Number(product.price))}
                </p>

                <div className="grid grid-cols-1 gap-2">
                  <Button asChild className="w-full rounded-xl">
                    <a
                      href={product.affiliate_url_amazon}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      View on Amazon
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                  <Button asChild variant="secondary" className="w-full rounded-xl">
                    <a
                      href={product.affiliate_url_flipkart}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      View on Flipkart
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
