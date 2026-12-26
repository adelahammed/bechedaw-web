"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { dashboardPathForRole } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

export function LoginForm({ redirectTo = "" }) {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const trimmedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setPending(true);
    try {
      const { data, error: authError } = await authClient.signIn.email({
        email: trimmedEmail,
        password,
      });

      if (authError) {
        setError(authError.message || "Invalid email or password.");
        setPending(false);
        return;
      }

      toast({ title: "Welcome back!", description: "Signed in successfully." });
      const role = data?.user?.role ?? "user";
      router.replace(redirectTo || dashboardPathForRole(role));
      router.refresh();
    } catch {
      setError("Could not sign in right now. Please try again.");
      setPending(false);
    }
  }

  async function handleGoogleLogin() {
    setError("");
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: redirectTo || "/",
      });
    } catch {
      setError("Google sign-in is currently unavailable.");
    }
  }

  return (
    <div className="w-full max-w-md rounded-xl border border-[#E2E8E5] bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 text-center">
        <Link href="/" className="inline-block">
          <Image
            src="/logo.png"
            alt="Bechedaw.com"
            width={160}
            height={42}
            className="mx-auto h-10 w-auto object-contain"
          />
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-[#0F1F1A]">
          Sign in to your account
        </h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Access your orders, listings, and marketplace dashboard.
        </p>
      </div>

      {error ? (
        <div className="mb-4 rounded-lg border border-[#FEE2E2] bg-[#FEE2E2]/50 px-3.5 py-2.5 text-sm text-[#DC2626]">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="email" className="text-[#0F1F1A]">
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 h-10 border-[#E2E8E5] bg-[#F8FAF9] focus-visible:ring-[#22C55E]"
          />
        </div>

        <div>
          <Label htmlFor="password" className="text-[#0F1F1A]">
            Password
          </Label>
          <div className="relative mt-1.5">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="h-10 border-[#E2E8E5] bg-[#F8FAF9] pr-10 focus-visible:ring-[#22C55E]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#7A8E87] hover:text-[#0F1F1A]"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          disabled={pending}
          className="h-10 w-full bg-[#0B2D24] text-white hover:bg-[#14453A]"
        >
          {pending ? (
            <Loader2 className="mr-2 size-4 animate-spin" />
          ) : (
            <LogIn className="mr-2 size-4" />
          )}
          {pending ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-[#E2E8E5]" />
        <span className="text-xs text-[#7A8E87] uppercase">or</span>
        <span className="h-px flex-1 bg-[#E2E8E5]" />
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={handleGoogleLogin}
        className="h-10 w-full border-[#E2E8E5] bg-white text-[#0F1F1A] hover:bg-[#E8F7EE]"
      >
        Continue with Google
      </Button>

      <p className="mt-6 text-center text-sm text-[#4B5E58]">
        New to Bechedaw.com?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#0B2D24] underline-offset-4 hover:text-[#22C55E] hover:underline"
        >
          Create an account
        </Link>
      </p>
    </div>
  );
}
