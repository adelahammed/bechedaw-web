"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";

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

export function AdminOrdersPanel({ orders }) {
  const router = useRouter();
  const { toast } = useToast();
  const [busyId, setBusyId] = useState(null);

  async function handleRefund(id) {
    setBusyId(id);
    try {
      const res = await apiFetch(`/api/v1/admin/orders/${id}/refund`, {
        method: "PATCH",
      });
      if (res.ok) {
        toast({ title: "Order marked as refunded" });
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
      <Table className="min-w-[760px]">
        <TableHeader className="bg-[#F8FAF9]">
          <TableRow>
            <TableHead>Order ID</TableHead>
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
                <Badge variant="outline" className="capitalize">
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
                {order.status !== "refunded" ? (
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busyId === order.id}
                    onClick={() => handleRefund(order.id)}
                    className="h-8 border-[#FEE2E2] text-xs text-[#DC2626]"
                  >
                    <RotateCcw className="mr-1 size-3.5" />
                    Refund
                  </Button>
                ) : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
