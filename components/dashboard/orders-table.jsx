"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2, CreditCard, Eye, Loader2, Truck } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";

export function OrdersTable({ orders, mode = "buyer", basePath = "/dashboard/user/orders" }) {
  const router = useRouter();
  const { toast } = useToast();
  const [busyId, setBusyId] = useState(null);

  async function handleAction(orderId, endpoint, title) {
    setBusyId(orderId);
    try {
      const res = await apiFetch(endpoint, { method: "PATCH" });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        toast({
          title: "Action failed",
          description: body?.error?.message ?? "Please try again.",
          variant: "error",
        });
        return;
      }
      toast({ title });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handlePayNow(orderId) {
    setBusyId(orderId);
    try {
      const res = await apiFetch("/api/v1/payments/init", {
        method: "POST",
        body: JSON.stringify({ orderId }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok || !body?.url) {
        toast({
          title: "Payment failed",
          description: body?.error?.message ?? "Could not start checkout.",
          variant: "error",
        });
        return;
      }
      window.location.href = body.url;
    } finally {
      setBusyId(null);
    }
  }

  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[#E2E8E5] bg-white p-10 text-center text-sm text-[#4B5E58]">
        No orders found yet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
      <Table className="min-w-[780px]">
        <TableHeader className="bg-[#F8FAF9]">
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Item</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Payment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-mono text-xs text-[#4B5E58]">
                {order.id.slice(-8)}
              </TableCell>
              <TableCell className="font-medium text-[#0F1F1A]">
                {order.listingSnapshot?.title ?? order.listingId}
              </TableCell>
              <TableCell className="font-semibold text-[#0B2D24]">
                {formatPrice(order.amount)}
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={`capitalize ${
                    order.paymentStatus === "paid"
                      ? "border-[#16A34A]/30 bg-[#DCFCE7] text-[#16A34A]"
                      : "border-[#D97706]/30 bg-[#FEF3C7] text-[#D97706]"
                  }`}
                >
                  {order.paymentStatus}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="capitalize">
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell className="text-xs text-[#7A8E87]">
                {formatDate(order.createdAt)}
              </TableCell>
              <TableCell className="text-right">
                <div className="inline-flex items-center gap-2">
                  {mode === "buyer" &&
                  order.paymentStatus === "unpaid" &&
                  order.status === "pending" ? (
                    <Button
                      size="sm"
                      disabled={busyId === order.id}
                      onClick={() => handlePayNow(order.id)}
                      className="h-8 bg-[#22C55E] text-xs font-semibold text-[#0B2D24] hover:bg-[#22C55E]/90"
                    >
                      {busyId === order.id ? (
                        <Loader2 className="mr-1 size-3.5 animate-spin" />
                      ) : (
                        <CreditCard className="mr-1 size-3.5" />
                      )}
                      Pay
                    </Button>
                  ) : null}

                  {mode === "buyer" && order.status === "shipped" ? (
                    <Button
                      size="sm"
                      disabled={busyId === order.id}
                      onClick={() =>
                        handleAction(
                          order.id,
                          `/api/v1/orders/${order.id}/deliver`,
                          "Order marked as delivered!"
                        )
                      }
                      className="h-8 bg-[#0B2D24] text-xs text-white hover:bg-[#14453A]"
                    >
                      <CheckCircle2 className="mr-1 size-3.5" />
                      Delivered
                    </Button>
                  ) : null}

                  {mode === "seller" &&
                  order.paymentStatus === "paid" &&
                  order.status === "confirmed" ? (
                    <Button
                      size="sm"
                      disabled={busyId === order.id}
                      onClick={() =>
                        handleAction(
                          order.id,
                          `/api/v1/orders/${order.id}/ship`,
                          "Order marked as shipped!"
                        )
                      }
                      className="h-8 bg-[#0B2D24] text-xs text-white hover:bg-[#14453A]"
                    >
                      <Truck className="mr-1 size-3.5" />
                      Ship Order
                    </Button>
                  ) : null}

                  {mode === "seller" && order.status === "shipped" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={busyId === order.id}
                      onClick={() =>
                        handleAction(
                          order.id,
                          `/api/v1/orders/${order.id}/deliver`,
                          "Order marked as delivered!"
                        )
                      }
                      className="h-8 border-[#E2E8E5] text-xs text-[#0B2D24]"
                    >
                      <CheckCircle2 className="mr-1 size-3.5" />
                      Mark Delivered
                    </Button>
                  ) : null}

                  <Link href={`${basePath}/${order.id}`}>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 border-[#E2E8E5] text-xs text-[#0F1F1A]"
                    >
                      <Eye className="mr-1 size-3.5" />
                      Details
                    </Button>
                  </Link>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
