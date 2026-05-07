"use client";

import { ExternalLink, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    price: 24990,
    originalPrice: 29990,
    platform: "Amazon",
    platformColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    savings: 5000,
    cheaperOn: "Amazon",
    rewards: 125,
    image: "from-violet-500/30 to-purple-500/30",
  },
  {
    id: 2,
    name: "Apple MacBook Air M3 (15-inch, 8GB RAM, 256GB)",
    price: 124900,
    originalPrice: 134900,
    platform: "Flipkart",
    platformColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    savings: 10000,
    cheaperOn: "Flipkart",
    rewards: 625,
    image: "from-blue-500/30 to-cyan-500/30",
  },
  {
    id: 3,
    name: "Samsung Galaxy S24 Ultra 5G (256GB)",
    price: 129999,
    originalPrice: 139999,
    platform: "Amazon",
    platformColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    savings: 8500,
    cheaperOn: "Amazon",
    rewards: 650,
    image: "from-emerald-500/30 to-teal-500/30",
  },
  {
    id: 4,
    name: "LG 55-inch 4K OLED Smart TV (C4 Series)",
    price: 119990,
    originalPrice: 149990,
    platform: "Flipkart",
    platformColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    savings: 30000,
    cheaperOn: "Flipkart",
    rewards: 600,
    image: "from-pink-500/30 to-rose-500/30",
  },
  {
    id: 5,
    name: "Apple iPad Pro 11-inch (M4, Wi-Fi, 256GB)",
    price: 99900,
    originalPrice: 109900,
    platform: "Amazon",
    platformColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    savings: 5200,
    cheaperOn: "Amazon",
    rewards: 500,
    image: "from-amber-500/30 to-orange-500/30",
  },
  {
    id: 6,
    name: "Dyson V15 Detect Absolute Cordless Vacuum",
    price: 62900,
    originalPrice: 68900,
    platform: "Flipkart",
    platformColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    savings: 6000,
    cheaperOn: "Flipkart",
    rewards: 315,
    image: "from-indigo-500/30 to-violet-500/30",
  },
  {
    id: 7,
    name: "Bose QuietComfort Ultra Earbuds",
    price: 29900,
    originalPrice: 34900,
    platform: "Amazon",
    platformColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    savings: 3200,
    cheaperOn: "Amazon",
    rewards: 150,
    image: "from-cyan-500/30 to-blue-500/30",
  },
  {
    id: 8,
    name: "PlayStation 5 Slim Digital Edition Console",
    price: 44990,
    originalPrice: 49990,
    platform: "Flipkart",
    platformColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    savings: 5000,
    cheaperOn: "Flipkart",
    rewards: 225,
    image: "from-slate-500/30 to-zinc-500/30",
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProductGrid() {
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Product Image Placeholder */}
              <div
                className={`w-full h-48 bg-gradient-to-br ${product.image} flex items-center justify-center`}
              >
                <div className="w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-sm" />
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                {/* Platform Badge */}
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border ${product.platformColor}`}
                  >
                    {product.platform}
                  </span>
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                </div>

                {/* Product Name */}
                <h3 className="font-medium text-sm leading-tight line-clamp-2 min-h-[2.5rem]">
                  {product.name}
                </h3>

                {/* Price */}
                <p className="text-2xl font-bold">{formatPrice(product.price)}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">
                    {formatPrice(product.savings)} cheaper on {product.cheaperOn}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                    <Sparkles className="h-3 w-3" />
                    Earn {formatPrice(product.rewards)}
                  </span>
                </div>

                {/* CTA Button */}
                <Button
                  className="w-full mt-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity rounded-xl"
                >
                  View Deal
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
