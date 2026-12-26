import { fetchApi, requireRole } from "@/lib/session";
import { AdminOrdersPanel } from "@/components/dashboard/admin-orders-panel";

export const metadata = { title: "Manage Orders" };
export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  await requireRole(["admin"], "/unauthorized");

  const res = await fetchApi("/api/v1/admin/orders?page=1&pageSize=30");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const orders = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Manage Orders</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Monitor platform orders and handle refund requests.
        </p>
      </div>
      <AdminOrdersPanel orders={orders} />
    </div>
  );
}
