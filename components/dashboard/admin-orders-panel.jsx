"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, Filter, RotateCcw, Search } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";

export function AdminOrdersPanel({ orders, initialFilters = {} }) {
  const router = useRouter();
  const { toast } = useToast();
  const [busyId, setBusyId] = useState(null);
  const [q, setQ] = useState(initialFilters.q ?? "");
  const [status, setStatus] = useState(initialFilters.status ?? "");
  const [paymentStatus, setPaymentStatus] = useState(
    initialFilters.paymentStatus ?? ""
  );
  const [dateFrom, setDateFrom] = useState(initialFilters.dateFrom ?? "");

  function applyFilters(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (status) params.set("status", status);
    if (paymentStatus) params.set("paymentStatus", paymentStatus);
    if (dateFrom) params.set("dateFrom", dateFrom);
    const qs = params.toString();
    router.push(qs ? `/dashboard/admin/orders?${qs}` : "/dashboard/admin/orders");
  }

  function resetFilters() {
    setQ("");
    setStatus("");
    setPaymentStatus("");
    setDateFrom("");
    router.push("/dashboard/admin/orders");
  }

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
    <div className="space-y-4">
      <form
        onSubmit={applyFilters}
        className="grid gap-3 rounded-xl border border-[#E2E8E5] bg-white p-4 sm:grid-cols-2 lg:grid-cols-6"
      >
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A8E87]" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by Order ID, user name or email..."
            className="h-9 border-[#E2E8E5] bg-[#F8FAF9] pl-9"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-9 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm"
        >
          <option value="">All Order Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="shipped">Shipped</option>
          <option value="delivered">Delivered</option>
          <option value="cancelled">Cancelled</option>
          <option value="refunded">Refunded</option>
        </select>

        <select
          value={paymentStatus}
          onChange={(e) => setPaymentStatus(e.target.value)}
          className="h-9 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm"
        >
          <option value="">All Payment Statuses</option>
          <option value="unpaid">Unpaid</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>

        <Input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="h-9 border-[#E2E8E5] bg-[#F8FAF9]"
        />

        <div className="flex gap-2">
          <Button
            type="submit"
            size="sm"
            className="h-9 flex-1 bg-[#0B2D24] text-white hover:bg-[#14453A]"
          >
            <Filter className="mr-1.5 size-3.5" />
            Filter
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={resetFilters}
            className="h-9 border-[#E2E8E5]"
          >
            Reset
          </Button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
        <Table className="min-w-[840px]">
          <TableHeader className="bg-[#F8FAF9]">
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Buyer</TableHead>
              <TableHead>Item</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="py-8 text-center text-sm text-[#4B5E58]"
                >
                  No orders matched your filters.
                </TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-xs text-[#4B5E58]">
                    {order.id.slice(-8)}
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-medium text-[#0F1F1A]">
                      {order.buyerName || "User"}
                    </p>
                    <p className="text-xs text-[#7A8E87]">
                      {order.buyerEmail}
                    </p>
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
                    <div className="inline-flex gap-2">
                      <Link href={`/dashboard/user/orders/${order.id}`}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 border-[#E2E8E5] text-xs"
                        >
                          <Eye className="mr-1 size-3.5" />
                          Details
                        </Button>
                      </Link>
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
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
