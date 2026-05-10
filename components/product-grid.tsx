"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/product";
import { parseProductListResponse } from "@/lib/parse-product-list";
import { formatProductPrice } from "@/lib/format-price";
import { earnWalletPoints, TOKEN_STORAGE_KEY } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

export type { Product } from "@/lib/product";

type CategoryOption = {
  label: string;
  keywords: string[];
};

const CATEGORIES: CategoryOption[] = [
  { label: "All", keywords: [] },
  { label: "Phones", keywords: ["phone", "iphone", "android"] },
  { label: "Laptops", keywords: ["laptop", "macbook", "notebook"] },
  { label: "Audio", keywords: ["audio", "headphone", "earbud", "speaker"] },
  { label: "Shoes", keywords: ["shoe", "sneaker", "footwear"] },
  { label: "Watches", keywords: ["watch", "smartwatch"] },
];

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

export function ProductGrid() {
  const [catalogProducts, setCatalogProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]?.label ?? "All");

  const loadProducts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("https://xyra-backend-production.up.railway.app/products/", {
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`Failed to load products: ${res.status}`);
      }
      const data = await res.json();
      const list = parseProductListResponse(data);
      setCatalogProducts(list as Product[]);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Unable to load products. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const products = useMemo(() => {
    const normalized = [...catalogProducts].sort(
      (a, b) => Number(a.price) - Number(b.price)
    );
    const selected = CATEGORIES.find((c) => c.label === activeCategory);
    if (!selected || selected.keywords.length === 0) return normalized;
    return normalized.filter((product) => {
      const name = product.name?.toLowerCase?.() ?? "";
      return selected.keywords.some((keyword) => name.includes(keyword));
    });
  }, [activeCategory, catalogProducts]);

  const handleAffiliateClick = async (
    product: Product,
    platform: "amazon" | "flipkart"
  ) => {
    const url =
      platform === "amazon" ? product.affiliate_url_amazon : product.affiliate_url_flipkart;
    if (!url) return;

    const token =
      typeof window !== "undefined" ? localStorage.getItem(TOKEN_STORAGE_KEY) : null;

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

  if (error) {
    return (
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-md text-center space-y-4">
            <p className="text-center text-destructive">{error}</p>
            <Button
              variant="outline"
              className="rounded-full"
              onClick={loadProducts}
            >
              Retry
            </Button>
          </div>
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

        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = category.label === activeCategory;
            return (
              <Button
                key={category.label}
                size="sm"
                variant={isActive ? "default" : "secondary"}
                className={`rounded-full ${
                  isActive
                    ? "bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
                    : ""
                }`}
                onClick={() => setActiveCategory(category.label)}
              >
                {category.label}
              </Button>
            );
          })}
        </div>

        {!isLoading && products.length === 0 && (
          <p className="text-center text-muted-foreground">No products found.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 8 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))
            : products.map((product, index) => (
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
              ))}
        </div>
      </div>
    </section>
  );
}
