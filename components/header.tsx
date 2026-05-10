"use client";

import Link from "next/link";
import { Search, Coins, ChevronDown } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePathname, useRouter } from "next/navigation";
import {
  getWalletBalance,
  loginUser,
  signupUser,
  TOKEN_STORAGE_KEY,
  type AuthResponse,
  type LoginRequest,
  type SignupRequest,
} from "@/lib/api";
import {
  clearAuth,
  getStoredUser,
  USER_STORAGE_KEY,
  type StoredUser,
} from "@/lib/auth";

type AuthFormState = {
  email: string;
  password: string;
};

type SignupFormState = AuthFormState & {
  name: string;
};

function extractToken(response: AuthResponse): string | null {
  return response.access_token ?? null;
}

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isSubmittingLogin, setIsSubmittingLogin] = useState(false);
  const [isSubmittingSignup, setIsSubmittingSignup] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [walletPoints, setWalletPoints] = useState(0);
  const [currentUser, setCurrentUser] = useState<StoredUser | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [loginForm, setLoginForm] = useState<AuthFormState>({
    email: "",
    password: "",
  });
  const [signupForm, setSignupForm] = useState<SignupFormState>({
    name: "",
    email: "",
    password: "",
  });

  const fetchWalletBalance = async () => {
    try {
      const response = await getWalletBalance();
      setWalletPoints(response.balance);
    } catch {
      setWalletPoints(0);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    setCurrentUser(getStoredUser());

    if (!token) {
      return;
    }
    fetchWalletBalance();

    const onWalletUpdated = () => {
      fetchWalletBalance();
    };
    window.addEventListener("xyra_wallet_updated", onWalletUpdated);
    return () => window.removeEventListener("xyra_wallet_updated", onWalletUpdated);
  }, []);

  useEffect(() => {
    if (pathname !== "/search" || typeof window === "undefined") {
      return;
    }
    const params = new URLSearchParams(window.location.search);
    setSearchQuery(params.get("q") ?? "");
  }, [pathname]);

  const handleAuthSuccess = async (
    response: AuthResponse,
    user: StoredUser
  ) => {
    const token = extractToken(response);
    if (!token) {
      throw new Error("Token not found in response.");
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    setCurrentUser(user);
    setAuthError(null);
    setIsLoginOpen(false);
    setIsSignupOpen(false);
    setIsProfileOpen(false);
    await fetchWalletBalance();
  };

  const handleLoginSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmittingLogin(true);
    setAuthError(null);
    try {
      const payload: LoginRequest = {
        email: loginForm.email,
        password: loginForm.password,
      };
      const response = await loginUser(payload);
      await handleAuthSuccess(response, {
        name: loginForm.email.split("@")[0] || "User",
        email: loginForm.email,
      });
      setLoginForm({ email: "", password: "" });
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Unable to login right now."
      );
    } finally {
      setIsSubmittingLogin(false);
    }
  };

  const handleSignupSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmittingSignup(true);
    setAuthError(null);
    try {
      const payload: SignupRequest = {
        name: signupForm.name,
        email: signupForm.email,
        password: signupForm.password,
      };
      const response = await signupUser(payload);
      await handleAuthSuccess(response, {
        name: signupForm.name,
        email: signupForm.email,
      });
      setSignupForm({ name: "", email: "", password: "" });
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Unable to sign up right now."
      );
    } finally {
      setIsSubmittingSignup(false);
    }
  };

  const handleLogout = () => {
    clearAuth();
    setCurrentUser(null);
    setWalletPoints(0);
    setIsProfileOpen(false);
    setAuthError(null);
  };

  const submitProductSearch = () => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      router.push("/");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Xyra
          </span>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl mx-8">
          <form
            className="relative w-full"
            onSubmit={(e) => {
              e.preventDefault();
              submitProductSearch();
            }}
          >
            <button
              type="submit"
              aria-label="Search"
              className="absolute left-1.5 top-1/2 -translate-y-1/2 rounded-full p-2 text-muted-foreground hover:bg-secondary/90 hover:text-foreground transition-colors"
            >
              <Search className="h-4 w-4 shrink-0" />
            </button>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for best deals..."
              className="w-full h-11 rounded-full bg-secondary border border-border pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            />
          </form>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Points Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/80 border border-border text-sm">
            <Coins className="h-4 w-4 text-amber-400" />
            <span className="font-medium">{walletPoints} pts</span>
          </div>

          {currentUser ? (
            <div className="relative">
              <Button
                variant="ghost"
                className="flex items-center gap-2 rounded-full border border-border/60 bg-secondary/50 hover:bg-secondary/80"
                onClick={() => setIsProfileOpen((prev) => !prev)}
              >
                <span className="max-w-[130px] truncate text-foreground">
                  {currentUser.name || currentUser.email}
                </span>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </Button>
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl border border-border/70 bg-card/95 backdrop-blur-md shadow-2xl shadow-primary/10 p-3 space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Signed in as</p>
                    <p className="text-sm font-medium text-foreground break-all">
                      {currentUser.email}
                    </p>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary/60 px-3 py-2">
                    <span className="text-xs text-muted-foreground">
                      Wallet points
                    </span>
                    <span className="text-sm font-semibold text-amber-400">
                      {walletPoints}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full"
                    asChild
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <Link href="/profile">My Profile</Link>
                  </Button>
                  <Button
                    variant="destructive"
                    className="w-full"
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Auth Buttons */}
              <Button
                variant="ghost"
                className="text-muted-foreground hover:text-foreground"
                onClick={() => {
                  setAuthError(null);
                  setIsSignupOpen(false);
                  setIsLoginOpen(true);
                }}
              >
                Login
              </Button>
              <Button
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity rounded-full px-5"
                onClick={() => {
                  setAuthError(null);
                  setIsLoginOpen(false);
                  setIsSignupOpen(true);
                }}
              >
                Sign Up
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-3">
        <form
          className="relative w-full"
          onSubmit={(e) => {
            e.preventDefault();
            submitProductSearch();
          }}
        >
          <button
            type="submit"
            aria-label="Search"
            className="absolute left-1.5 top-1/2 -translate-y-1/2 rounded-full p-2 text-muted-foreground hover:bg-secondary/90 hover:text-foreground transition-colors"
          >
            <Search className="h-4 w-4 shrink-0" />
          </button>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for best deals..."
            className="w-full h-10 rounded-full bg-secondary border border-border pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          />
        </form>
      </div>

      <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Login</DialogTitle>
            <DialogDescription>Sign in to continue.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <Input
              type="email"
              required
              placeholder="Email"
              value={loginForm.email}
              onChange={(event) =>
                setLoginForm((prev) => ({ ...prev, email: event.target.value }))
              }
            />
            <Input
              type="password"
              required
              placeholder="Password"
              value={loginForm.password}
              onChange={(event) =>
                setLoginForm((prev) => ({
                  ...prev,
                  password: event.target.value,
                }))
              }
            />
            {authError && <p className="text-sm text-destructive">{authError}</p>}
            <DialogFooter>
              <Button
                type="submit"
                disabled={isSubmittingLogin}
                className="w-full sm:w-auto"
              >
                {isSubmittingLogin ? "Logging in..." : "Login"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={isSignupOpen} onOpenChange={setIsSignupOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sign Up</DialogTitle>
            <DialogDescription>Create your account.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            <Input
              type="text"
              required
              placeholder="Name"
              value={signupForm.name}
              onChange={(event) =>
                setSignupForm((prev) => ({ ...prev, name: event.target.value }))
              }
            />
            <Input
              type="email"
              required
              placeholder="Email"
              value={signupForm.email}
              onChange={(event) =>
                setSignupForm((prev) => ({ ...prev, email: event.target.value }))
              }
            />
            <Input
              type="password"
              required
              placeholder="Password"
              value={signupForm.password}
              onChange={(event) =>
                setSignupForm((prev) => ({
                  ...prev,
                  password: event.target.value,
                }))
              }
            />
            {authError && <p className="text-sm text-destructive">{authError}</p>}
            <DialogFooter>
              <Button
                type="submit"
                disabled={isSubmittingSignup}
                className="w-full sm:w-auto"
              >
                {isSubmittingSignup ? "Creating account..." : "Sign Up"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </header>
  );
}
