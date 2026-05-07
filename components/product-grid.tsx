"use client";

import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

type Product = {
  id: string | number;
  name: string;
  price: number;
  affiliate_url_amazon: string;
  affiliate_url_flipkart: string;
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await fetch(
          "https://xyra-backend-production.up.railway.app/products/"
        );
        const data = await res.json();
        const list = Array.isArray(data)
          ? data
          : (data.products || data.items || []);
        setProducts(list);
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
            Curated deals from top platforms with maximum savings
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
              {/* Product Image Placeholder */}
              <div
                className="w-full h-48 bg-gradient-to-br from-violet-500/30 to-purple-500/30 flex items-center justify-center"
              >
                <div className="w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-sm" />
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                {/* Product Name */}
                <h3 className="font-medium text-sm leading-tight line-clamp-2 min-h-[2.5rem]">
                  {product.name}
                </h3>

                {/* Price */}
                <p className="text-2xl font-bold">
                  {formatPrice(Number(product.price))}
                </p>

                {/* CTA Buttons */}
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
