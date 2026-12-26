"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Star, Trash2, X } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";

export function AdminListingsPanel({ listings }) {
  const router = useRouter();
  const { toast } = useToast();
  const [busyId, setBusyId] = useState(null);

  async function updateStatus(id, status) {
    setBusyId(id);
    try {
      const res = await apiFetch(`/api/v1/admin/listings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        toast({ title: `Listing ${status}` });
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  async function toggleFeature(item) {
    setBusyId(item.id);
    try {
      const res = await apiFetch(`/api/v1/admin/listings/${item.id}/feature`, {
        method: "PATCH",
        body: JSON.stringify({ isFeatured: !item.isFeatured }),
      });
      if (res.ok) {
        toast({
          title: item.isFeatured ? "Removed from featured" : "Marked featured",
        });
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  async function deleteListing(id) {
    if (!confirm("Permanently remove this listing?")) return;
    setBusyId(id);
    try {
      const res = await apiFetch(`/api/v1/admin/listings/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast({ title: "Listing removed" });
        router.refresh();
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
      <Table className="min-w-[820px]">
        <TableHeader className="bg-[#F8FAF9]">
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Featured</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {listings.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium text-[#0F1F1A]">
                {item.title}
              </TableCell>
              <TableCell className="font-semibold text-[#0B2D24]">
                {formatPrice(item.price)}
              </TableCell>
              <TableCell>
                <Badge variant="outline" className="capitalize">
                  {item.status}
                </Badge>
              </TableCell>
              <TableCell>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={busyId === item.id}
                  onClick={() => toggleFeature(item)}
                  className={`h-8 text-xs ${
                    item.isFeatured
                      ? "border-[#22C55E] bg-[#E8F7EE] text-[#0B2D24]"
                      : "border-[#E2E8E5] text-[#7A8E87]"
                  }`}
                >
                  <Star
                    className={`mr-1 size-3.5 ${
                      item.isFeatured ? "fill-[#22C55E] text-[#22C55E]" : ""
                    }`}
                  />
                  {item.isFeatured ? "Featured" : "Feature"}
                </Button>
              </TableCell>
              <TableCell className="text-right">
                <div className="inline-flex gap-2">
                  {item.status !== "approved" && item.status !== "sold" ? (
                    <Button
                      size="sm"
                      disabled={busyId === item.id}
                      onClick={() => updateStatus(item.id, "approved")}
                      className="h-8 bg-[#22C55E] text-xs font-semibold text-[#0B2D24]"
                    >
                      <Check className="mr-1 size-3.5" />
                      Approve
                    </Button>
                  ) : null}
                  {item.status === "pending" ? (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={busyId === item.id}
                      onClick={() => updateStatus(item.id, "rejected")}
                      className="h-8 border-[#FEE2E2] text-xs text-[#DC2626]"
                    >
                      <X className="mr-1 size-3.5" />
                      Reject
                    </Button>
                  ) : null}
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busyId === item.id}
                    onClick={() => deleteListing(item.id)}
                    className="h-8 border-[#FEE2E2] text-xs text-[#DC2626]"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
