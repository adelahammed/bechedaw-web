"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Trash2 } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export function AdminReviewsPanel({ reviews }) {
  const router = useRouter();
  const { toast } = useToast();
  const [busyId, setBusyId] = useState(null);

  async function removeReview(id) {
    setBusyId(id);
    try {
      const res = await apiFetch(`/api/v1/admin/reviews/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast({ title: "Review removed" });
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  if (reviews.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[#E2E8E5] bg-white p-10 text-center text-sm text-[#4B5E58]">
        No reviews found.
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {reviews.map((rev) => (
        <div
          key={rev.id}
          className="flex flex-col justify-between rounded-xl border border-[#E2E8E5] bg-white p-5"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#0F1F1A]">
                {rev.reviewerName}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2D24]">
                <Star className="size-3.5 fill-[#22C55E] text-[#22C55E]" />
                {rev.rating}/5
              </span>
            </div>
            <p className="mt-2 text-sm text-[#4B5E58]">{rev.comment}</p>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[#E2E8E5] pt-3">
            <span className="text-xs text-[#7A8E87]">
              {formatDate(rev.createdAt)}
            </span>
            <Button
              size="sm"
              variant="outline"
              disabled={busyId === rev.id}
              onClick={() => removeReview(rev.id)}
              className="h-8 border-[#FEE2E2] text-xs text-[#DC2626]"
            >
              <Trash2 className="mr-1 size-3.5" />
              Remove
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
