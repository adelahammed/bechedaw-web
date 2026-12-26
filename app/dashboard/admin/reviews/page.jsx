import { fetchApi, requireRole } from "@/lib/session";
import { AdminReviewsPanel } from "@/components/dashboard/admin-reviews-panel";

export const metadata = { title: "Manage Reviews" };
export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  await requireRole(["admin"], "/unauthorized");

  const res = await fetchApi("/api/v1/admin/reviews?page=1&pageSize=30");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const reviews = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Manage Reviews</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Moderate buyer feedback and remove abusive or fraudulent reviews.
        </p>
      </div>
      <AdminReviewsPanel reviews={reviews} />
    </div>
  );
}
