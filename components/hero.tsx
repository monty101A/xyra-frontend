"use client";

import { ArrowRight, Play, Sparkles, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 lg:py-36">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/30 rounded-full blur-[120px] opacity-50" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
              <Sparkles className="h-4 w-4" />
              <span>New: Price History Tracking</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              Shop Smart.{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Earn Every Time.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
              Find the best price across platforms and earn rewards on every
              purchase. Compare Amazon vs Flipkart instantly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity rounded-full px-8 h-12 text-base font-medium"
              >
                Start Shopping
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 h-12 text-base font-medium border-border hover:bg-secondary"
              >
                <Play className="mr-2 h-5 w-5" />
                See How It Works
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/60 to-accent/60 border-2 border-background"
                    />
                  ))}
                </div>
                <span>1000+ active users</span>
              </div>
            </div>
          </div>

          {/* Right Content - Floating Cards */}
          <div className="relative hidden lg:block">
            <div className="relative h-[500px]">
              {/* Main Product Card */}
              <div className="absolute top-8 left-8 w-64 p-4 rounded-2xl bg-card/80 backdrop-blur-xl border border-border shadow-2xl animate-float">
                <div className="w-full h-32 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 mb-3" />
                <h3 className="font-semibold text-sm">Wireless Headphones</h3>
                <p className="text-xl font-bold mt-1">₹2,499</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-medium">
                    ₹300 cheaper
                  </span>
                </div>
              </div>

              {/* Savings Card */}
              <div className="absolute top-32 right-4 w-48 p-4 rounded-2xl bg-card/80 backdrop-blur-xl border border-border shadow-2xl animate-float-delayed">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Total Saved
                    </p>
                    <p className="text-lg font-bold">₹12,450</p>
                  </div>
                </div>
              </div>

              {/* Rewards Card */}
              <div className="absolute bottom-16 left-16 w-56 p-4 rounded-2xl bg-card/80 backdrop-blur-xl border border-border shadow-2xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Rewards Earned
                    </p>
                    <p className="text-lg font-bold">2,340 pts</p>
                  </div>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="absolute bottom-8 right-8 w-44 p-3 rounded-xl bg-card/80 backdrop-blur-xl border border-border shadow-xl animate-float-delayed">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium">Verified Deals</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
