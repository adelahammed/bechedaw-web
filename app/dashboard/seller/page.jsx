import Link from "next/link";
import { AlertCircle, Package, ShoppingBag, Truck, Wallet } from "lucide-react";

import { fetchApi, requireRole } from "@/lib/session";
import { formatDate, formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Seller Overview" };
export const dynamic = "force-dynamic";

export default async function SellerDashboardPage() {
  const user = await requireRole(["seller", "admin"], "/unauthorized");

  if (user.role === "seller" && user.sellerStatus !== "approved") {
    return (
      <div className="max-w-xl rounded-xl border border-[#FEF3C7] bg-white p-6">
        <div className="flex items-center gap-2.5 text-[#D97706]">
          <AlertCircle className="size-5" />
          <h1 className="text-lg font-bold">
            Seller Account Status: {user.sellerStatus ?? "pending"}
          </h1>
        </div>
        <p className="mt-2 text-sm text-[#4B5E58]">
          {user.sellerStatus === "rejected"
            ? "Your seller application was not approved. Please contact support or update your details."
            : "Your seller account is awaiting admin approval. Once approved, you will unlock listing creation and sales management."}
        </p>
      </div>
    );
  }

  let stats = {
    listings: { total: 0, active: 0, pending: 0, sold: 0 },
    totalOrders: 0,
    totalRevenue: 0,
    pendingShipments: 0,
    recentOrders: [],
    monthlyRevenue: [],
  };

  const res = await fetchApi("/api/v1/dashboard/seller");
  if (res.ok) {
    const body = await res.json().catch(() => null);
    if (body?.data) stats = body.data;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1F1A]">Seller Overview</h1>
          <p className="mt-1 text-sm text-[#4B5E58]">
            Monitor your active listings, incoming orders, and sales revenue.
          </p>
        </div>
        <Link href="/dashboard/seller/listings/create">
          <Button className="bg-[#0B2D24] text-white hover:bg-[#14453A]">
            Create Listing
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Listings</span>
            <Package className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {stats.listings.total}
          </p>
          <p className="mt-1 text-xs text-[#7A8E87]">
            {stats.listings.active} active · {stats.listings.pending} pending ·{" "}
            {stats.listings.sold} sold
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Orders Received</span>
            <ShoppingBag className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {stats.totalOrders}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Sales Revenue</span>
            <Wallet className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {formatPrice(stats.totalRevenue)}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Pending Shipments</span>
            <Truck className="size-4 text-[#D97706]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {stats.pendingShipments}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <h2 className="text-base font-semibold text-[#0F1F1A]">
            Recent Sales Orders
          </h2>
          {stats.recentOrders.length === 0 ? (
            <p className="mt-4 text-sm text-[#4B5E58]">No orders received yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {stats.recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-[#0F1F1A]">
                      {order.listingSnapshot?.title ?? "Item"}
                    </p>
                    <p className="text-xs text-[#7A8E87]">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#0B2D24]">
                      {formatPrice(order.amount)}
                    </p>
                    <Badge variant="outline" className="mt-1 capitalize">
                      {order.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <h2 className="text-base font-semibold text-[#0F1F1A]">
            Monthly Revenue
          </h2>
          {stats.monthlyRevenue.length === 0 ? (
            <p className="mt-4 text-sm text-[#4B5E58]">No revenue data yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {stats.monthlyRevenue.map((row) => (
                <div key={row.month} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#4B5E58]">
                    <span>{row.month}</span>
                    <span className="text-[#0B2D24]">
                      {formatPrice(row.revenue)} ({row.orders} orders)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#E8F7EE]">
                    <div className="h-full w-3/4 rounded-full bg-[#22C55E]" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
