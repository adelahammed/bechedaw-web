import { Star } from "lucide-react";
import { fetchApi, requireRole } from "@/lib/session";
import { formatDate } from "@/lib/format";

export const metadata = { title: "My Reviews" };
export const dynamic = "force-dynamic";

export default async function UserReviewsPage() {
  await requireRole(["user", "seller"], "/unauthorized");

  const res = await fetchApi("/api/v1/reviews/mine");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const reviews = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">My Reviews</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Feedback you have submitted for delivered orders.
        </p>
      </div>

      {reviews.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#E2E8E5] bg-white p-10 text-center text-sm text-[#4B5E58]">
          You have not submitted any reviews yet.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-xl border border-[#E2E8E5] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F7EE] px-2.5 py-0.5 text-xs font-semibold text-[#0B2D24]">
                  <Star className="size-3.5 fill-[#22C55E] text-[#22C55E]" />
                  {rev.rating}/5
                </span>
                <span className="text-xs text-[#7A8E87]">
                  {formatDate(rev.createdAt)}
                </span>
              </div>
              <p className="mt-3 text-sm text-[#4B5E58]">{rev.comment}</p>
              <p className="mt-2 font-mono text-xs text-[#7A8E87]">
                Order: {rev.orderId}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
