import { fetchApi, requireRole } from "@/lib/session";
import { OrdersTable } from "@/components/dashboard/orders-table";

export const metadata = { title: "My Orders" };
export const dynamic = "force-dynamic";

export default async function UserOrdersPage() {
  await requireRole(["user", "seller"], "/unauthorized");

  const res = await fetchApi("/api/v1/orders/my-purchases?page=1&pageSize=20");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const orders = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">My Orders</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          View your orders, complete payments, and confirm deliveries.
        </p>
      </div>

      <OrdersTable
        orders={orders}
        mode="buyer"
        basePath="/dashboard/user/orders"
      />
    </div>
  );
}
