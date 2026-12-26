import { Package, ShieldCheck, ShoppingBag, Users, Wallet } from "lucide-react";
import { fetchApi, requireRole } from "@/lib/session";
import { formatPrice } from "@/lib/format";

export const metadata = { title: "Admin Overview" };
export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireRole(["admin"], "/unauthorized");

  let stats = {
    totalUsers: 0,
    sellers: { total: 0, pending: 0, approved: 0 },
    listings: { total: 0, active: 0, pending: 0, sold: 0 },
    totalOrders: 0,
    totalRevenue: 0,
    monthlyOrders: [],
    monthlyListings: [],
    popularCategories: [],
    applicationsByStatus: { pending: 0, approved: 0, rejected: 0 },
  };

  const res = await fetchApi("/api/v1/dashboard/admin");
  if (res.ok) {
    const body = await res.json().catch(() => null);
    if (body?.data) stats = body.data;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">
          Platform Analytics
        </h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Live statistics computed via MongoDB aggregation pipelines.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Total Users</span>
            <Users className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {stats.totalUsers}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Sellers</span>
            <ShieldCheck className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {stats.sellers.total}
          </p>
          <p className="mt-1 text-xs text-[#7A8E87]">
            {stats.sellers.approved} approved · {stats.sellers.pending} pending
          </p>
        </div>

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
            <span>Total Orders</span>
            <ShoppingBag className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {stats.totalOrders}
          </p>
        </div>

        <div className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <div className="flex items-center justify-between text-sm text-[#4B5E58]">
            <span>Total Revenue</span>
            <Wallet className="size-4 text-[#22C55E]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#0B2D24]">
            {formatPrice(stats.totalRevenue)}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <h2 className="text-base font-semibold text-[#0F1F1A]">
            Monthly Order Trends
          </h2>
          {stats.monthlyOrders.length === 0 ? (
            <p className="mt-4 text-sm text-[#4B5E58]">No order data yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {stats.monthlyOrders.map((row) => (
                <div key={row.month} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#4B5E58]">
                    <span>{row.month}</span>
                    <span className="text-[#0B2D24]">
                      {row.orders} orders · {formatPrice(row.revenue)}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E8F7EE]">
                    <div className="h-full w-4/5 rounded-full bg-[#0B2D24]" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <h2 className="text-base font-semibold text-[#0F1F1A]">
            Monthly Listing Trends
          </h2>
          {stats.monthlyListings.length === 0 ? (
            <p className="mt-4 text-sm text-[#4B5E58]">No listing data yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {stats.monthlyListings.map((row) => (
                <div key={row.month} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium text-[#4B5E58]">
                    <span>{row.month}</span>
                    <span className="text-[#0B2D24]">
                      {row.listings} listings
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E8F7EE]">
                    <div className="h-full w-3/4 rounded-full bg-[#22C55E]" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-[#E2E8E5] bg-white p-5">
          <h2 className="text-base font-semibold text-[#0F1F1A]">
            Popular Categories
          </h2>
          {stats.popularCategories.length === 0 ? (
            <p className="mt-4 text-sm text-[#4B5E58]">No category data yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {stats.popularCategories.map((cat) => (
                <div
                  key={cat.categoryId}
                  className="flex items-center justify-between rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 py-2 text-sm"
                >
                  <span className="font-medium text-[#0F1F1A]">{cat.name}</span>
                  <span className="font-semibold text-[#0B2D24]">
                    {cat.count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
