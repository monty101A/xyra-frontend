"use client";

import { Users, Wallet, ShieldCheck } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "1,000+",
    label: "Smart Shoppers",
    color: "text-primary",
    bg: "bg-primary/20",
  },
  {
    icon: Wallet,
    value: "₹50,000+",
    label: "Total Saved",
    color: "text-emerald-400",
    bg: "bg-emerald-500/20",
  },
  {
    icon: ShieldCheck,
    value: "100%",
    label: "Verified Deals",
    color: "text-amber-400",
    bg: "bg-amber-500/20",
  },
];

export function TrustSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-secondary/50 to-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-3">
            Trusted by Smart Shoppers
          </h2>
          <p className="text-muted-foreground">
            Join thousands who save money on every purchase
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center mx-auto mb-4`}
              >
                <stat.icon className={`h-7 w-7 ${stat.color}`} />
              </div>
              <p className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
