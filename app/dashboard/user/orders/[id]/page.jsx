import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Mail, MapPin, Phone, Store, User } from "lucide-react";

import { fetchApi, requireRole } from "@/lib/session";
import { formatDate, formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { OrderDetailActions } from "@/components/dashboard/order-detail-actions";

export const metadata = { title: "Order Details" };
export const dynamic = "force-dynamic";

export default async function UserOrderDetailPage({ params }) {
  const viewer = await requireRole(["user", "seller", "admin"], "/unauthorized");
  const { id } = await params;

  const res = await fetchApi(`/api/v1/orders/${id}`);
  if (!res.ok) notFound();
  const body = await res.json().catch(() => null);
  const order = body?.data;
  if (!order) notFound();

  const backHref =
    viewer.role === "admin"
      ? "/dashboard/admin/orders"
      : viewer.id === order.sellerId
        ? "/dashboard/seller/sales"
        : "/dashboard/user/orders";

  const showSeller = viewer.id === order.buyerId || viewer.role === "admin";
  const showBuyer = viewer.id === order.sellerId || viewer.role === "admin";

  return (
    <div className="max-w-3xl space-y-6">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B2D24] hover:text-[#22C55E]"
      >
        <ArrowLeft className="size-4" />
        Back to Orders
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

        <div className="grid gap-4 sm:grid-cols-2">
          {showSeller && order.seller ? (
            <div className="rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-4 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#22C55E] uppercase">
                <Store className="size-3.5" />
                Seller Details
              </p>
              <p className="text-sm font-semibold text-[#0F1F1A]">
                {order.seller.name}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-[#4B5E58]">
                <Mail className="size-3.5 text-[#7A8E87]" />
                {order.seller.email}
              </p>
              {order.seller.phone ? (
                <p className="flex items-center gap-1.5 text-xs text-[#4B5E58]">
                  <Phone className="size-3.5 text-[#7A8E87]" />
                  {order.seller.phone}
                </p>
              ) : null}
              {order.seller.address ? (
                <p className="flex items-center gap-1.5 text-xs text-[#4B5E58]">
                  <MapPin className="size-3.5 text-[#7A8E87]" />
                  {order.seller.address}
                </p>
              ) : null}
            </div>
          ) : null}

          {showBuyer && order.buyer ? (
            <div className="rounded-xl border border-[#E2E8E5] bg-[#F8FAF9] p-4 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#22C55E] uppercase">
                <User className="size-3.5" />
                Buyer Details
              </p>
              <p className="text-sm font-semibold text-[#0F1F1A]">
                {order.buyer.name}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-[#4B5E58]">
                <Mail className="size-3.5 text-[#7A8E87]" />
                {order.buyer.email}
              </p>
              {order.buyer.phone ? (
                <p className="flex items-center gap-1.5 text-xs text-[#4B5E58]">
                  <Phone className="size-3.5 text-[#7A8E87]" />
                  {order.buyer.phone}
                </p>
              ) : null}
              {order.buyer.address ? (
                <p className="flex items-center gap-1.5 text-xs text-[#4B5E58]">
                  <MapPin className="size-3.5 text-[#7A8E87]" />
                  {order.buyer.address}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>

        <OrderDetailActions
          order={order}
          viewerRole={viewer.role}
          viewerId={viewer.id}
        />
      </div>
    </div>
  );
}
