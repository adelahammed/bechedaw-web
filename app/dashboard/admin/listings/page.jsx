import { fetchApi, requireRole } from "@/lib/session";
import { AdminListingsPanel } from "@/components/dashboard/admin-listings-panel";

export const metadata = { title: "Manage Listings" };
export const dynamic = "force-dynamic";

export default async function AdminListingsPage() {
  await requireRole(["admin"], "/unauthorized");

  const res = await fetchApi("/api/v1/admin/listings?page=1&pageSize=30");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const listings = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Manage Listings</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Approve pending listings, feature items on the homepage, or remove
          inappropriate posts.
        </p>
      </div>
      <AdminListingsPanel listings={listings} />
    </div>
  );
}
