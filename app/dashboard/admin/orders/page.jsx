import { fetchApi, requireRole } from "@/lib/session";
import { AdminOrdersPanel } from "@/components/dashboard/admin-orders-panel";

export const metadata = { title: "Manage Orders" };
export const dynamic = "force-dynamic";

export default async function AdminOrdersPage({ searchParams }) {
  await requireRole(["admin"], "/unauthorized");

  const params = await searchParams;
  const qs = new URLSearchParams();
  qs.set("page", "1");
  qs.set("pageSize", "50");
  for (const key of ["q", "status", "paymentStatus", "dateFrom"]) {
    const val = params?.[key];
    if (typeof val === "string" && val.trim()) {
      qs.set(key, val.trim());
    }
  }

  const res = await fetchApi(`/api/v1/admin/orders?${qs.toString()}`);
  const body = res.ok ? await res.json().catch(() => null) : null;
  const orders = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Manage Orders</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Search by Order ID or user, filter by status or date, and inspect
          details.
        </p>
      </div>
      <AdminOrdersPanel orders={orders} initialFilters={params ?? {}} />
    </div>
  );
}
