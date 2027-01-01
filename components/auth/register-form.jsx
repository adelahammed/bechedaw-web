"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Loader2,
  ShoppingBag,
  Store,
  Upload,
  UserPlus,
  X,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { uploadImageToImgBB } from "@/lib/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

export function RegisterForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [googlePending, setGooglePending] = useState(false);

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const url = await uploadImageToImgBB(file);
      setImage(url);
      toast({ title: "Image uploaded", description: "Profile photo ready." });
    } catch (err) {
      setError(err.message || "Could not upload image.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName) {
      setError("Full name is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (
      password.length < 6 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password)
    ) {
      setError(
        "Password must be at least 6 characters with at least one uppercase and one lowercase letter.",
      );
      return;
    }

    setPending(true);
    try {
      const { error: authError } = await authClient.signUp.email({
        name: trimmedName,
        email: trimmedEmail,
        password,
        image: image.trim() || undefined,
        role,
      });

      if (authError) {
        setError(authError.message || "Could not create account.");
        setPending(false);
        return;
      }

      toast({
        title: "Account created!",
        description:
          role === "seller"
            ? "Your seller account is pending admin approval."
            : "Welcome to Bechedaw.com!",
      });

      router.replace(
        role === "seller" ? "/dashboard/seller" : "/dashboard/user",
      );
      router.refresh();
    } catch {
      setError("Registration failed. Please try again.");
      setPending(false);
    }
  }

  async function handleGoogleRegister(selectedRole) {
    setError("");
    setGooglePending(true);
    try {
      document.cookie = `bechedaw_oauth_role=${selectedRole}; path=/; max-age=300; SameSite=Lax`;
      await authClient.signIn.social({
        provider: "google",
        callbackURL:
          selectedRole === "seller" ? "/dashboard/seller" : "/dashboard/user",
      });
    } catch {
      setError("Google registration is currently unavailable.");
      setGooglePending(false);
      setGoogleModalOpen(false);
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
          Create your account
        </h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Join the community to buy or sell pre-owned products.
        </p>
      </div>

      {error ? (
        <div className="mb-4 rounded-lg border border-[#FEE2E2] bg-[#FEE2E2]/50 px-3.5 py-2.5 text-sm text-[#DC2626]">
          {error}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          {/* <Label className="text-[#0F1F1A]">I want to</Label> */}
          <div className="mt-1.5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setRole("user")}
              className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                role === "user"
                  ? "border-[#0B2D24] bg-[#E8F7EE] text-[#0B2D24]"
                  : "border-[#E2E8E5] bg-[#F8FAF9] text-[#4B5E58]"
              }`}
            >
              I want to buy products
            </button>
            <button
              type="button"
              onClick={() => setRole("seller")}
              className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
                role === "seller"
                  ? "border-[#0B2D24] bg-[#E8F7EE] text-[#0B2D24]"
                  : "border-[#E2E8E5] bg-[#F8FAF9] text-[#4B5E58]"
              }`}
            >
              I want to Sell
            </button>
          </div>
          {role === "seller" ? (
            <p className="mt-1.5 text-xs text-[#D97706]">
              Seller accounts require admin approval before creating listings.
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="name" className="text-[#0F1F1A]">
            Full Name
          </Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 h-10 border-[#E2E8E5] bg-[#F8FAF9]"
          />
        </div>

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
            className="mt-1.5 h-10 border-[#E2E8E5] bg-[#F8FAF9]"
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
              placeholder="Min 6 chars, 1 uppercase, 1 lowercase"
              className="h-10 border-[#E2E8E5] bg-[#F8FAF9] pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-[#7A8E87]"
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

        <div>
          <Label htmlFor="profile-image" className="text-[#0F1F1A]">
            Profile Image (Optional)
          </Label>
          <div className="mt-1.5 flex items-center gap-2">
            <Input
              id="profile-image"
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Paste image URL or upload"
              className="h-10 flex-1 border-[#E2E8E5] bg-[#F8FAF9]"
            />
            <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-xs font-medium text-[#0B2D24] hover:bg-[#E8F7EE]">
              {uploading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Upload className="size-4" />
              )}
              Upload
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
          </div>
        </div>

        <Button
          type="submit"
          disabled={pending || uploading}
          className="h-10 w-full bg-[#0B2D24] text-white hover:bg-[#14453A]"
        >
          {pending ? (
            <Loader2 className="mr-2 size-4 animate-spin" />
          ) : (
            <UserPlus className="mr-2 size-4" />
          )}
          {pending ? "Creating account..." : "Create Account"}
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
        onClick={() => setGoogleModalOpen(true)}
        className="h-10 w-full border-[#E2E8E5] bg-white text-[#0F1F1A] hover:bg-[#E8F7EE]"
      >
        Register with Google
      </Button>

      <p className="mt-6 text-center text-sm text-[#4B5E58]">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-[#0B2D24] underline-offset-4 hover:text-[#22C55E] hover:underline"
        >
          Sign in
        </Link>
      </p>

      {googleModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-sm rounded-xl border border-[#E2E8E5] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#0F1F1A]">
                  Choose Account Type
                </h2>
                <p className="mt-1 text-xs text-[#4B5E58]">
                  How would you like to use Bechedaw.com with Google?
                </p>
              </div>
              <button
                type="button"
                onClick={() => setGoogleModalOpen(false)}
                disabled={googlePending}
                aria-label="Close modal"
                className="rounded p-1 text-[#7A8E87] hover:bg-[#F8FAF9] hover:text-[#0F1F1A]"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                disabled={googlePending}
                onClick={() => handleGoogleRegister("user")}
                className="flex w-full items-center gap-3 rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-4 text-left transition-colors hover:border-[#22C55E] hover:bg-[#E8F7EE]/60 disabled:opacity-60"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#0B2D24] text-white">
                  <ShoppingBag className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#0F1F1A]">
                    Continue as Buyer
                  </p>
                  <p className="text-xs text-[#4B5E58]">
                    Browse listings, save wishlist, and purchase items.
                  </p>
                </div>
              </button>

              <button
                type="button"
                disabled={googlePending}
                onClick={() => handleGoogleRegister("seller")}
                className="flex w-full items-center gap-3 rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-4 text-left transition-colors hover:border-[#22C55E] hover:bg-[#E8F7EE]/60 disabled:opacity-60"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#22C55E] text-[#0B2D24]">
                  <Store className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#0F1F1A]">
                    Continue as Seller
                  </p>
                  <p className="text-xs text-[#4B5E58]">
                    Requires admin approval before creating listings.
                  </p>
                </div>
              </button>
            </div>

            {googlePending ? (
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#4B5E58]">
                <Loader2 className="size-4 animate-spin text-[#0B2D24]" />
                Redirecting to Google...
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
