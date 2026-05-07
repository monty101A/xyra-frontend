"use client";

import { BarChart3, Coins, Clock } from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Price Comparison",
    description: "Compare Amazon vs Flipkart instantly",
    color: "from-primary to-accent",
    iconBg: "bg-primary/20",
    iconColor: "text-primary",
  },
  {
    icon: Coins,
    title: "Earn Rewards",
    description: "Get points on every purchase",
    color: "from-amber-500 to-orange-500",
    iconBg: "bg-amber-500/20",
    iconColor: "text-amber-400",
  },
  {
    icon: Clock,
    title: "Best Time to Buy",
    description: "Track price history (coming soon)",
    color: "from-emerald-500 to-teal-500",
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    comingSoon: true,
  },
];

export function Features() {
  return (
    <section className="py-16 border-y border-border/50 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`w-12 h-12 rounded-xl ${feature.iconBg} flex items-center justify-center shrink-0`}
                >
                  <feature.icon className={`h-6 w-6 ${feature.iconColor}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                    {feature.comingSoon && (
                      <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs">
                        Soon
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground mt-1">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
