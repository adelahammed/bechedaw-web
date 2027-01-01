"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Loader2, ShoppingBag } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

export function ListingDetailActions({
  listing,
  user,
  initialWishlisted = false,
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [wishlisted, setWishlisted] = useState(initialWishlisted);
  const [wishlistPending, setWishlistPending] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [shippingAddress, setShippingAddress] = useState("");
  const [buying, setBuying] = useState(false);
  const idempotencyKey = useRef(null);

  const isSold =
    listing.status === "sold" ||
    (typeof listing.quantity === "number" && listing.quantity < 1);
  const isOwner = user?.id && user.id === listing.sellerId;

  async function toggleWishlist() {
    if (!user) {
      router.push(`/login?redirect=${encodeURIComponent(`/listings/${listing.id}`)}`);
      return;
    }
    setWishlistPending(true);
    try {
      const method = wishlisted ? "DELETE" : "POST";
      const res = await apiFetch(`/api/v1/users/me/wishlist/${listing.id}`, {
        method,
      });
      if (res.ok) {
        setWishlisted(!wishlisted);
        toast({
          title: wishlisted ? "Removed from wishlist" : "Saved to wishlist",
        });
      }
    } finally {
      setWishlistPending(false);
    }
  }

  async function handleBuyNow(e) {
    e.preventDefault();
    if (!user) {
      router.push(`/login?redirect=${encodeURIComponent(`/listings/${listing.id}`)}`);
      return;
    }
    if (!shippingAddress.trim()) {
      toast({
        title: "Shipping address required",
        description: "Enter your delivery address to continue.",
        variant: "error",
      });
      return;
    }

    if (!idempotencyKey.current) {
      idempotencyKey.current = crypto.randomUUID();
    }

    setBuying(true);
    try {
      const orderRes = await apiFetch("/api/v1/orders", {
        method: "POST",
        headers: {
          "Idempotency-Key": idempotencyKey.current,
        },
        body: JSON.stringify({
          listingId: listing.id,
          shippingAddress: shippingAddress.trim(),
        }),
      });
      const orderBody = await orderRes.json().catch(() => null);
      if (!orderRes.ok || !orderBody?.data?.id) {
        toast({
          title: "Could not create order",
          description: orderBody?.error?.message ?? "Please try again.",
          variant: "error",
        });
        setBuying(false);
        return;
      }

      const payRes = await apiFetch("/api/v1/payments/init", {
        method: "POST",
        body: JSON.stringify({ orderId: orderBody.data.id }),
      });
      const payBody = await payRes.json().catch(() => null);
      if (!payRes.ok || !payBody?.url) {
        toast({
          title: "Order saved, payment pending",
          description:
            payBody?.error?.message ??
            "Redirecting to your orders to complete payment.",
          variant: "error",
        });
        router.push(`/dashboard/user/orders/${orderBody.data.id}`);
        return;
      }

      window.location.href = payBody.url;
    } catch {
      toast({
        title: "Network error",
        description: "Could not reach the server.",
        variant: "error",
      });
      setBuying(false);
    }
  }

  return (
    <div className="mt-6 space-y-4">
      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          disabled={isSold || isOwner || user?.role === "admin"}
          onClick={() => {
            if (!user) {
              router.push(
                `/login?redirect=${encodeURIComponent(`/listings/${listing.id}`)}`
              );
              return;
            }
            setShowCheckout((prev) => !prev);
          }}
          className="h-11 flex-1 bg-[#22C55E] px-6 font-semibold text-[#0B2D24] hover:bg-[#22C55E]/90 disabled:opacity-50"
        >
          <ShoppingBag className="mr-2 size-4" />
          {isSold ? "Sold Out" : isOwner ? "Your Listing" : "Buy Now"}
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={wishlistPending}
          onClick={toggleWishlist}
          className={`h-11 border-[#E2E8E5] px-4 ${
            wishlisted ? "bg-[#E8F7EE] text-[#0B2D24]" : "text-[#4B5E58]"
          }`}
        >
          <Heart
            className={`mr-2 size-4 ${
              wishlisted ? "fill-[#22C55E] text-[#22C55E]" : ""
            }`}
          />
          {wishlisted ? "Saved" : "Wishlist"}
        </Button>
      </div>

      {showCheckout && !isSold && !isOwner ? (
        <form
          onSubmit={handleBuyNow}
          className="rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-4 space-y-3"
        >
          <div>
            <Label htmlFor="shippingAddress" className="text-[#0F1F1A]">
              Shipping Address
            </Label>
            <Input
              id="shippingAddress"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
              placeholder="House, Road, Area, City, Phone"
              className="mt-1.5 h-10 border-[#E2E8E5] bg-white"
            />
          </div>
          <Button
            type="submit"
            disabled={buying}
            className="h-10 w-full bg-[#0B2D24] text-white hover:bg-[#14453A]"
          >
            {buying ? <Loader2 className="mr-2 size-4 animate-spin" /> : null}
            {buying ? "Redirecting to Stripe..." : "Proceed to Stripe Checkout"}
          </Button>
        </form>
      ) : null}
    </div>
  );
}
