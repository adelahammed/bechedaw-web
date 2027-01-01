"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  Download,
  Loader2,
  Star,
  Truck,
  XCircle,
} from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

export function OrderDetailActions({ order, viewerRole = "user", viewerId = "" }) {
  const router = useRouter();
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [reviewPending, setReviewPending] = useState(false);

  const isBuyer = viewerId === order.buyerId;
  const isSeller = viewerId === order.sellerId;

  function handleDownloadReceipt() {
    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>Receipt - ${order.id}</title>
<style>
  body { font-family: Arial, sans-serif; padding: 32px; color: #0F1F1A; max-width: 680px; margin: 0 auto; }
  h1 { color: #0B2D24; margin-bottom: 4px; }
  .muted { color: #4B5E58; font-size: 13px; }
  .box { border: 1px solid #E2E8E5; border-radius: 8px; padding: 20px; margin-top: 20px; }
  .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #E2E8E5; font-size: 14px; }
  .row:last-child { border-bottom: none; }
  .total { font-weight: bold; font-size: 16px; color: #0B2D24; }
</style>
</head>
<body>
  <h1>Bechedaw.com Payment Receipt</h1>
  <p class="muted">Order ID: ${order.id}</p>
  <div class="box">
    <div class="row"><span>Item</span><span>${order.listingSnapshot?.title ?? order.listingId}</span></div>
    <div class="row"><span>Buyer</span><span>${order.buyer?.name ?? order.buyerId} (${order.buyer?.email ?? ""})</span></div>
    <div class="row"><span>Seller</span><span>${order.seller?.name ?? order.sellerId} (${order.seller?.email ?? ""})</span></div>
    <div class="row"><span>Shipping Address</span><span>${order.shippingAddress}</span></div>
    <div class="row"><span>Payment Status</span><span>${order.paymentStatus.toUpperCase()}</span></div>
    <div class="row"><span>Order Status</span><span>${order.status.toUpperCase()}</span></div>
    <div class="row"><span>Order Date</span><span>${formatDate(order.createdAt)}</span></div>
    <div class="row total"><span>Total Paid</span><span>${formatPrice(order.amount)}</span></div>
  </div>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bechedaw-receipt-${order.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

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

  async function handleShip() {
    setBusy(true);
    try {
      const res = await apiFetch(`/api/v1/orders/${order.id}/ship`, {
        method: "PATCH",
      });
      if (res.ok) {
        toast({ title: "Order marked as shipped!" });
        router.refresh();
      } else {
        toast({ title: "Could not ship order", variant: "error" });
      }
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
        {order.paymentStatus === "paid" ? (
          <Button
            type="button"
            variant="outline"
            onClick={handleDownloadReceipt}
            className="border-[#E2E8E5] text-[#0B2D24] hover:bg-[#E8F7EE]"
          >
            <Download className="mr-2 size-4 text-[#22C55E]" />
            Download Receipt
          </Button>
        ) : null}

        {isBuyer &&
        order.paymentStatus === "unpaid" &&
        order.status === "pending" ? (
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

        {isSeller &&
        order.paymentStatus === "paid" &&
        order.status === "confirmed" ? (
          <Button
            type="button"
            disabled={busy}
            onClick={handleShip}
            className="bg-[#0B2D24] text-white hover:bg-[#14453A]"
          >
            <Truck className="mr-2 size-4" />
            Mark as Shipped
          </Button>
        ) : null}

        {(isBuyer || isSeller || viewerRole === "admin") &&
        order.status === "shipped" ? (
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

      {isBuyer && order.status === "delivered" && !order.hasReview ? (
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
