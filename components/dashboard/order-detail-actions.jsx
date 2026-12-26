"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, CreditCard, Loader2, Star, XCircle } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

export function OrderDetailActions({ order }) {
  const router = useRouter();
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewPending, setReviewPending] = useState(false);

  async function handlePay() {
    setBusy(true);
    try {
      const res = await apiFetch("/api/v1/payments/init", {
        method: "POST",
        body: JSON.stringify({ orderId: order.id }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body?.url) {
        toast({
          title: "Payment unavailable",
          description: body?.error?.message ?? "Try again.",
          variant: "error",
        });
        return;
      }
      window.location.href = body.url;
    } finally {
      setBusy(false);
    }
  }

  async function handleDeliver() {
    setBusy(true);
    try {
      const res = await apiFetch(`/api/v1/orders/${order.id}/deliver`, {
        method: "PATCH",
      });
      if (res.ok) {
        toast({ title: "Order marked as delivered!" });
        router.refresh();
      } else {
        toast({ title: "Could not update order", variant: "error" });
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleCancel() {
    setBusy(true);
    try {
      const res = await apiFetch(`/api/v1/orders/${order.id}/cancel`, {
        method: "PATCH",
      });
      if (res.ok) {
        toast({ title: "Order cancelled" });
        router.refresh();
      } else {
        toast({ title: "Could not cancel order", variant: "error" });
      }
    } finally {
      setBusy(false);
    }
  }

  async function handleReview(e) {
    e.preventDefault();
    if (!comment.trim()) {
      toast({
        title: "Comment required",
        description: "Please write a brief review.",
        variant: "error",
      });
      return;
    }
    setReviewPending(true);
    try {
      const res = await apiFetch("/api/v1/reviews", {
        method: "POST",
        body: JSON.stringify({
          orderId: order.id,
          rating: Number(rating),
          comment: comment.trim(),
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        toast({
          title: "Review failed",
          description: body?.error?.message ?? "Could not submit review.",
          variant: "error",
        });
        return;
      }
      toast({ title: "Thank you!", description: "Your review has been posted." });
      setComment("");
      router.refresh();
    } finally {
      setReviewPending(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        {order.paymentStatus === "unpaid" && order.status === "pending" ? (
          <>
            <Button
              type="button"
              disabled={busy}
              onClick={handlePay}
              className="bg-[#22C55E] font-semibold text-[#0B2D24] hover:bg-[#22C55E]/90"
            >
              {busy ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : (
                <CreditCard className="mr-2 size-4" />
              )}
              Pay Now with Stripe
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={busy}
              onClick={handleCancel}
              className="border-[#FEE2E2] text-[#DC2626] hover:bg-[#FEE2E2]/40"
            >
              <XCircle className="mr-2 size-4" />
              Cancel Order
            </Button>
          </>
        ) : null}

        {order.status === "shipped" ? (
          <Button
            type="button"
            disabled={busy}
            onClick={handleDeliver}
            className="bg-[#0B2D24] text-white hover:bg-[#14453A]"
          >
            <CheckCircle2 className="mr-2 size-4" />
            Mark as Delivered
          </Button>
        ) : null}
      </div>

      {order.status === "delivered" && !order.hasReview ? (
        <form
          onSubmit={handleReview}
          className="rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-5 space-y-4"
        >
          <h3 className="text-base font-semibold text-[#0F1F1A]">
            Leave a Review
          </h3>
          <div>
            <Label htmlFor="rating">Rating</Label>
            <div className="mt-1.5 flex gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setRating(num)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-sm font-medium ${
                    rating >= num
                      ? "border-[#22C55E] bg-[#E8F7EE] text-[#0B2D24]"
                      : "border-[#E2E8E5] bg-white text-[#7A8E87]"
                  }`}
                >
                  <Star
                    className={`size-4 ${
                      rating >= num ? "fill-[#22C55E] text-[#22C55E]" : ""
                    }`}
                  />
                  {num}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Label htmlFor="review-comment">Comment</Label>
            <textarea
              id="review-comment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience with the product and seller..."
              className="mt-1.5 w-full rounded-lg border border-[#E2E8E5] bg-white p-3 text-sm text-[#0F1F1A]"
            />
          </div>
          <Button
            type="submit"
            disabled={reviewPending}
            className="bg-[#0B2D24] text-white hover:bg-[#14453A]"
          >
            {reviewPending ? "Submitting..." : "Submit Review"}
          </Button>
        </form>
      ) : null}
    </div>
  );
}
