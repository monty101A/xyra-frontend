"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  getWalletBalance,
  getWalletTransactions,
  type WalletTransaction,
} from "@/lib/api";
import { clearAuth, getStoredUser } from "@/lib/auth";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(() => getStoredUser());
  const [balance, setBalance] = useState<number | null>(null);
  const [transactions, setTransactions] = useState<WalletTransaction[] | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);

  const loadWalletData = async () => {
    setIsLoading(true);
    try {
      const [bal, txns] = await Promise.allSettled([
        getWalletBalance(),
        getWalletTransactions(),
      ]);

      if (bal.status === "fulfilled") {
        const raw = bal.value as unknown as Record<string, unknown>;
        const nextBalance = Number(
          raw.balance ?? raw.points ?? raw.wallet_points ?? raw.total ?? 0
        );
        setBalance(Number.isFinite(nextBalance) ? nextBalance : 0);
      } else {
        setBalance(null);
      }

      if (txns.status === "fulfilled") {
        setTransactions(Array.isArray(txns.value) ? txns.value : null);
      } else {
        setTransactions(null);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const stored = getStoredUser();
    setUser(stored);

    if (!stored) {
      setIsLoading(false);
      setBalance(null);
      setTransactions(null);
      return;
    }

    loadWalletData();

    const onWalletUpdated = () => {
      loadWalletData();
    };
    window.addEventListener("xyra_wallet_updated", onWalletUpdated);
    return () => window.removeEventListener("xyra_wallet_updated", onWalletUpdated);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    clearAuth();
    window.dispatchEvent(new Event("xyra_wallet_updated"));
    setUser(null);
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-10 space-y-2">
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              My Profile
            </h1>
            <p className="text-muted-foreground text-lg">
              View your account and wallet details.
            </p>
          </div>

          {!user ? (
            <div className="rounded-2xl border border-border bg-card p-6 text-center">
              <p className="text-muted-foreground">
                You&apos;re not logged in. Please login from the header to view your
                profile.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-3">
              <section className="lg:col-span-1 rounded-2xl border border-border bg-card p-6 space-y-5">
                <div>
                  <p className="text-xs text-muted-foreground">Name</p>
                  <p className="text-base font-semibold">{user.name}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-base font-medium break-all">{user.email}</p>
                </div>

                <div className="rounded-xl border border-border/70 bg-secondary/40 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">Wallet points</p>
                    <p className="text-lg font-semibold text-amber-400">
                      {isLoading ? "..." : balance ?? 0}
                    </p>
                  </div>
                </div>

                <Button
                  variant="destructive"
                  className="w-full rounded-xl"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </section>

              <section className="lg:col-span-2 rounded-2xl border border-border bg-card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">Transactions</h2>
                  <Button
                    variant="outline"
                    className="rounded-full"
                    onClick={loadWalletData}
                    disabled={isLoading}
                  >
                    Refresh
                  </Button>
                </div>

                {isLoading ? (
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-14 rounded-xl border border-border/70 bg-secondary/40 animate-pulse"
                      />
                    ))}
                  </div>
                ) : transactions && transactions.length > 0 ? (
                  <div className="space-y-3">
                    {transactions.slice(0, 20).map((txn, idx) => (
                      <div
                        key={txn.id ?? idx}
                        className="flex flex-col gap-1 rounded-xl border border-border/70 bg-secondary/30 px-4 py-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-sm font-medium text-foreground">
                            {txn.platform ?? "Purchase"}
                          </p>
                          <p className="text-sm font-semibold text-amber-400">
                            +{txn.points ?? 0} pts
                          </p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {txn.created_at
                            ? new Date(txn.created_at).toLocaleString()
                            : "—"}
                          {typeof txn.order_amount === "number"
                            ? ` • Order: ₹${txn.order_amount}`
                            : ""}
                        </p>
                        {txn.description && (
                          <p className="text-xs text-muted-foreground">
                            {txn.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    No transaction history available yet.
                  </p>
                )}
              </section>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
