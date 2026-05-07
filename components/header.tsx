"use client";

import { Search, Coins } from "lucide-react";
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
import {
  getWalletBalance,
  loginUser,
  signupUser,
  TOKEN_STORAGE_KEY,
  type AuthResponse,
  type LoginRequest,
  type SignupRequest,
} from "@/lib/api";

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
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isSubmittingLogin, setIsSubmittingLogin] = useState(false);
  const [isSubmittingSignup, setIsSubmittingSignup] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [walletPoints, setWalletPoints] = useState<number | null>(null);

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
      setWalletPoints(null);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) {
      return;
    }
    fetchWalletBalance();
  }, []);

  const handleAuthSuccess = async (response: AuthResponse) => {
    const token = extractToken(response);
    if (!token) {
      throw new Error("Token not found in response.");
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, token);
    setAuthError(null);
    setIsLoginOpen(false);
    setIsSignupOpen(false);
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
      console.log(payload);
      const response = await loginUser(payload);
      await handleAuthSuccess(response);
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
      console.log(payload);
      const response = await signupUser(payload);
      await handleAuthSuccess(response);
      setSignupForm({ name: "", email: "", password: "" });
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : "Unable to sign up right now."
      );
    } finally {
      setIsSubmittingSignup(false);
    }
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
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for best deals..."
              className="w-full h-11 rounded-full bg-secondary border border-border pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* Points Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/80 border border-border text-sm">
            <Coins className="h-4 w-4 text-amber-400" />
            <span className="font-medium">
              {walletPoints !== null ? `${walletPoints} pts` : "120 pts"}
            </span>
          </div>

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
        </div>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for best deals..."
            className="w-full h-10 rounded-full bg-secondary border border-border pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
          />
        </div>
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
