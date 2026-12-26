import Link from "next/link";
import { Heart, ShoppingBag, Star, Wallet } from "lucide-react";

import { fetchApi, requireRole } from "@/lib/session";
import { formatDate, formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "User Overview" };
export const dynamic = "force-dynamic";

export default async function UserDashboardPage() {
  await requireRole(["user", "seller", "admin"], "/unauthorized");

  let stats = {
    totalOrders: 0,
    totalSpent: 0,
    wishlistCount: 0,
    recentOrders: [],
    recentReviews: [],
  };

  const res = await fetchApi("/api/v1/dashboard/user");
  if (res.ok) {
    const body = await res.json().catch(() => null);
    if (body?.data) stats = body.data;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Buyer Overview</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Track your purchases, saved items, and submitted reviews.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Total Orders</span>
            <ShoppingBag className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {stats.totalOrders}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Total Amount Spent</span>
            <Wallet className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {formatPrice(stats.totalSpent)}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Wishlist Count</span>
            <Heart className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {stats.wishlistCount}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#0F1F1A]">
              Recent Orders
            </h2>
            <Link
              href="/dashboard/user/orders"
              className="text-xs font-semibold text-[#0B2D24] hover:text-[#22C55E]"
            >
              View all
            </Link>
          </div>
          {stats.recentOrders.length === 0 ? (
            <p className="mt-4 text-sm text-[#4B5E58]">No orders placed yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {stats.recentOrders.map((order) => (
                <Link
                  key={order.id}
                  href={`/dashboard/user/orders/${order.id}`}
                  className="flex items-center justify-between rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] p-3 hover:border-[#22C55E]"
                >
                  <div>
                    <p className="text-sm font-medium text-[#0F1F1A]">
                      {order.listingSnapshot?.title ?? "Marketplace Item"}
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
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#0F1F1A]">
              Recent Reviews
            </h2>
            <Link
              href="/dashboard/user/reviews"
              className="text-xs font-semibold text-[#0B2D24] hover:text-[#22C55E]"
            >
              View all
            </Link>
          </div>
          {stats.recentReviews.length === 0 ? (
            <p className="mt-4 text-sm text-[#4B5E58]">
              No reviews submitted yet.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {stats.recentReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2D24]">
                      <Star className="size-3.5 fill-[#22C55E] text-[#22C55E]" />
                      {rev.rating}/5
                    </span>
                    <span className="text-xs text-[#7A8E87]">
                      {formatDate(rev.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#4B5E58]">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
