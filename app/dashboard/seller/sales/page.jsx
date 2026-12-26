import { redirect } from "next/navigation";
import { fetchApi, requireRole } from "@/lib/session";
import { OrdersTable } from "@/components/dashboard/orders-table";

export const metadata = { title: "My Sales" };
export const dynamic = "force-dynamic";

export default async function SellerSalesPage() {
  const user = await requireRole(["seller", "admin"], "/unauthorized");
  if (user.role === "seller" && user.sellerStatus !== "approved") {
    redirect("/dashboard/seller");
  }

  const res = await fetchApi("/api/v1/orders/my-sales?page=1&pageSize=20");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const orders = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">My Sales</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Orders received for your listings. Ship confirmed orders promptly.
        </p>
      </div>

      <OrdersTable
        orders={orders}
        mode="seller"
        basePath="/dashboard/user/orders"
      />
    </div>
  );
}
