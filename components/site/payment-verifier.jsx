"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { Button } from "@/components/ui/button";

export function PaymentVerifier({ sessionId, orderId }) {
  const [status, setStatus] = useState("verifying");
  const [verifiedOrderId, setVerifiedOrderId] = useState(orderId ?? "");

  useEffect(() => {
    if (!sessionId) {
      setStatus("error");
      return;
    }

    let cancelled = false;
    async function verify() {
      try {
        const res = await apiFetch("/api/v1/payments/verify", {
          method: "POST",
          body: JSON.stringify({ sessionId }),
        });
        const body = await res.json().catch(() => null);
        if (cancelled) return;
        if (res.ok && body?.success) {
          setVerifiedOrderId(body.orderId || orderId || "");
          setStatus("success");
        } else {
          setStatus("error");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    }
    verify();
    return () => {
      cancelled = true;
    };
  }, [sessionId, orderId]);

  if (status === "verifying") {
    return (
      <div className="flex flex-col items-center text-center">
        <Loader2 className="size-10 animate-spin text-[#0B2D24]" />
        <h1 className="mt-4 text-2xl font-bold text-[#0F1F1A]">
          Verifying your payment...
        </h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Please wait while we confirm your Stripe transaction.
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex flex-col items-center text-center">
        <XCircle className="size-12 text-[#DC2626]" />
        <h1 className="mt-4 text-2xl font-bold text-[#0F1F1A]">
          Payment Verification Failed
        </h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          We could not confirm this payment. Please check your orders page.
        </p>
        <Link href="/dashboard/user/orders" className="mt-6">
          <Button className="bg-[#0B2D24] text-white hover:bg-[#14453A]">
            View My Orders
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center">
      <CheckCircle2 className="size-12 text-[#16A34A]" />
      <h1 className="mt-4 text-2xl font-bold text-[#0F1F1A]">
        Payment Confirmed!
      </h1>
      <p className="mt-1 text-sm text-[#4B5E58]">
        Your order has been paid and confirmed. The seller has been notified.
      </p>
      <div className="mt-6 flex gap-3">
        {verifiedOrderId ? (
          <Link href={`/dashboard/user/orders/${verifiedOrderId}`}>
            <Button className="bg-[#0B2D24] text-white hover:bg-[#14453A]">
              View Order Details
            </Button>
          </Link>
        ) : null}
        <Link href="/listings">
          <Button variant="outline" className="border-[#E2E8E5] text-[#0B2D24]">
            Continue Browsing
          </Button>
        </Link>
      </div>
    </div>
  );
}
