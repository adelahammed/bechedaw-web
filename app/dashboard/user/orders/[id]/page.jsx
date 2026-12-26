import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { fetchApi, requireRole } from "@/lib/session";
import { formatDate, formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { OrderDetailActions } from "@/components/dashboard/order-detail-actions";

export const metadata = { title: "Order Details" };
export const dynamic = "force-dynamic";

export default async function UserOrderDetailPage({ params }) {
  await requireRole(["user", "seller", "admin"], "/unauthorized");
  const { id } = await params;

  const res = await fetchApi(`/api/v1/orders/${id}`);
  if (!res.ok) notFound();
  const body = await res.json().catch(() => null);
  const order = body?.data;
  if (!order) notFound();

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        href="/dashboard/user/orders"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B2D24] hover:text-[#22C55E]"
      >
        <ArrowLeft className="size-4" />
        Back to My Orders
      </Link>

      <div className="rounded-xl border border-[#E2E8E5] bg-white p-6 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#7A8E87]">
              Order ID: {order.id}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0F1F1A]">
              {order.listingSnapshot?.title ?? "Marketplace Item"}
            </h1>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="capitalize">
              Payment: {order.paymentStatus}
            </Badge>
            <Badge className="bg-[#E8F7EE] text-[#0B2D24] capitalize">
              {order.status}
            </Badge>
          </div>
        </div>

        <dl className="grid gap-4 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] p-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs text-[#7A8E87]">Total Amount</dt>
            <dd className="mt-1 text-base font-bold text-[#0B2D24]">
              {formatPrice(order.amount)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#7A8E87]">Created On</dt>
            <dd className="mt-1 text-sm font-medium text-[#0F1F1A]">
              {formatDate(order.createdAt)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#7A8E87]">Shipping Address</dt>
            <dd className="mt-1 text-sm font-medium text-[#0F1F1A]">
              {order.shippingAddress}
            </dd>
          </div>
        </dl>

        <OrderDetailActions order={order} />
      </div>
    </div>
  );
}
