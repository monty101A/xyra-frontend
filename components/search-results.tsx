"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  earnWalletPoints,
  fetchProductSearchResponse,
  TOKEN_STORAGE_KEY,
} from "@/lib/api";
import type { Product } from "@/lib/product";
import { parseProductListResponse } from "@/lib/parse-product-list";
import { formatProductPrice } from "@/lib/format-price";
import { toast } from "@/hooks/use-toast";

function extractEarnedPoints(data: unknown): number | null {
  if (!data || typeof data !== "object") return null;
  const maybe = data as Record<string, unknown>;
  const value =
    maybe.points_earned ?? maybe.earned_points ?? maybe.points ?? maybe.point;
  return typeof value === "number" ? value : null;
}

function ProductCardSkeleton() {
  return (
    <div className="relative rounded-2xl bg-card border border-border overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-secondary/60" />
      <div className="p-4 space-y-4">
        <div className="h-4 bg-secondary/60 rounded w-5/6" />
        <div className="h-4 bg-secondary/60 rounded w-2/3" />
        <div className="h-8 bg-secondary/60 rounded w-1/2" />
        <div className="space-y-2">
          <div className="h-10 bg-secondary/60 rounded-xl w-full" />
          <div className="h-10 bg-secondary/60 rounded-xl w-full" />
        </div>
      </div>
    </div>
  );
}

type SearchResultsProps = {
  query: string;
};

export function SearchResults({ query }: SearchResultsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadResults = async () => {
    if (!query) return;
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchProductSearchResponse(query);
      const list = parseProductListResponse(data) as Product[];
      setProducts(list);
    } catch (err) {
      console.error(err);
      setProducts([]);
      setError("Unable to load products. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!query) {
      setProducts([]);
      setError(null);
      setIsLoading(false);
      return;
    }
    loadResults();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => Number(a.price) - Number(b.price));
  }, [products]);

  const handleAffiliateClick = async (
    product: Product,
    platform: "amazon" | "flipkart"
  ) => {
    const url =
      platform === "amazon" ? product.affiliate_url_amazon : product.affiliate_url_flipkart;
    if (!url) return;

    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    try {
      const result = await earnWalletPoints({
        order_amount: Number(product.price),
        platform,
      });
      const earned = extractEarnedPoints(result);
      toast({
        title: "Points earned",
        description:
          earned === null ? "You earned points!" : `You earned ${earned} points!`,
      });
      window.dispatchEvent(new Event("xyra_wallet_updated"));
    } catch (err) {
      console.error(err);
    } finally {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  if (!query) {
    return (
      <p className="text-muted-foreground text-lg">
        Enter a query in the search bar above, or go back home to browse all
        deals.
      </p>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <p className="text-destructive">{error}</p>
        <Button variant="outline" className="rounded-full" onClick={loadResults}>
          Retry
        </Button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-8">
        <p className="text-muted-foreground text-lg">
          Loading results for &apos;{query}&apos;...
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      </div>
    );
  }

  if (sortedProducts.length === 0) {
    return (
      <p className="text-muted-foreground text-lg">
        No products found for &apos;{query}&apos;
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <p className="text-muted-foreground text-lg">
        {sortedProducts.length} results for &apos;{query}&apos;
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sortedProducts.map((product, index) => {
          const hasTwoPlatforms =
            Boolean(product.affiliate_url_amazon) && Boolean(product.affiliate_url_flipkart);

          return (
            <div
              key={product.id ?? index}
              className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative">
                <img
                  src={product.image_url || "https://via.placeholder.com/300x300"}
                  alt={product.name}
                  className="h-48 w-full object-cover"
                />
                {hasTwoPlatforms && (
                  <span className="absolute left-3 top-3 rounded-full border border-primary/30 bg-primary/20 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
                    Available on 2 platforms
                  </span>
                )}
              </div>

              <div className="space-y-4 p-4">
                <h2 className="line-clamp-2 min-h-[2.5rem] text-sm font-medium leading-tight">
                  {product.name}
                </h2>

                <p className="text-2xl font-bold">
                  {formatProductPrice(Number(product.price))}
                </p>

                <div className="grid grid-cols-1 gap-2">
                  <Button
                    className="w-full rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                    onClick={() => handleAffiliateClick(product, "amazon")}
                  >
                    View on Amazon
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    variant="secondary"
                    className="w-full rounded-xl"
                    onClick={() => handleAffiliateClick(product, "flipkart")}
                  >
                    View on Flipkart
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

