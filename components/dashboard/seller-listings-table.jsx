"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit, Trash2 } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { formatDate, formatPrice } from "@/lib/format";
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

export function SellerListingsTable({ listings }) {
  const router = useRouter();
  const { toast } = useToast();
  const [busyId, setBusyId] = useState(null);

  async function handleDelete(id) {
    if (!confirm("Delete this listing? Historical orders will be preserved.")) {
      return;
    }
    setBusyId(id);
    try {
      const res = await apiFetch(`/api/v1/listings/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast({ title: "Listing deleted" });
        router.refresh();
      } else {
        toast({ title: "Could not delete listing", variant: "error" });
      }
    } finally {
      setBusyId(null);
    }
  }

  if (listings.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[#E2E8E5] bg-white p-10 text-center text-sm text-[#4B5E58]">
        You have not created any listings yet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
      <Table className="min-w-[720px]">
        <TableHeader className="bg-[#F8FAF9]">
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Views</TableHead>
            <TableHead>Created</TableHead>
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
                <Badge
                  variant="outline"
                  className={`capitalize ${
                    item.status === "approved" || item.status === "active"
                      ? "border-[#16A34A]/30 bg-[#DCFCE7] text-[#16A34A]"
                      : item.status === "pending"
                        ? "border-[#D97706]/30 bg-[#FEF3C7] text-[#D97706]"
                        : ""
                  }`}
                >
                  {item.status}
                </Badge>
              </TableCell>
              <TableCell>{item.views}</TableCell>
              <TableCell className="text-xs text-[#7A8E87]">
                {formatDate(item.createdAt)}
              </TableCell>
              <TableCell className="text-right">
                <div className="inline-flex gap-2">
                  <Link href={`/dashboard/seller/listings/${item.id}/edit`}>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 border-[#E2E8E5] text-xs"
                    >
                      <Edit className="mr-1 size-3.5" />
                      Edit
                    </Button>
                  </Link>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busyId === item.id}
                    onClick={() => handleDelete(item.id)}
                    className="h-8 border-[#FEE2E2] text-xs text-[#DC2626] hover:bg-[#FEE2E2]/40"
                  >
                    <Trash2 className="mr-1 size-3.5" />
                    Delete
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
