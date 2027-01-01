"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Filter, Search, Star, Trash2, X } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/components/ui/toast";

export function AdminListingsPanel({
  listings,
  categories = [],
  initialFilters = {},
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [busyId, setBusyId] = useState(null);
  const [q, setQ] = useState(initialFilters.q ?? "");
  const [status, setStatus] = useState(initialFilters.status ?? "");
  const [categoryId, setCategoryId] = useState(initialFilters.categoryId ?? "");
  const [condition, setCondition] = useState(initialFilters.condition ?? "");
  const [sort, setSort] = useState(initialFilters.sort ?? "newest");

  function applyFilters(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (status) params.set("status", status);
    if (categoryId) params.set("categoryId", categoryId);
    if (condition) params.set("condition", condition);
    if (sort && sort !== "newest") params.set("sort", sort);
    const qs = params.toString();
    router.push(qs ? `/dashboard/admin/listings?${qs}` : "/dashboard/admin/listings");
  }

  function resetFilters() {
    setQ("");
    setStatus("");
    setCategoryId("");
    setCondition("");
    setSort("newest");
    router.push("/dashboard/admin/listings");
  }

  async function updateStatus(id, nextStatus) {
    setBusyId(id);
    try {
      const res = await apiFetch(`/api/v1/admin/listings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        toast({ title: `Listing ${nextStatus}` });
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
    <div className="space-y-4">
      <form
        onSubmit={applyFilters}
        className="grid gap-3 rounded-xl border border-[#E2E8E5] bg-white p-4 sm:grid-cols-2 lg:grid-cols-6"
      >
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A8E87]" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search title, description, location..."
            className="h-9 border-[#E2E8E5] bg-[#F8FAF9] pl-9"
          />
        </div>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-9 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="sold">Sold</option>
        </select>

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="h-9 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="h-9 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm"
        >
          <option value="newest">Newest First</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="popular">Most Popular</option>
        </select>

        <div className="flex gap-2">
          <Button
            type="submit"
            size="sm"
            className="h-9 flex-1 bg-[#0B2D24] text-white hover:bg-[#14453A]"
          >
            <Filter className="mr-1.5 size-3.5" />
            Filter
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={resetFilters}
            className="h-9 border-[#E2E8E5]"
          >
            Reset
          </Button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
        <Table className="min-w-[820px]">
          <TableHeader className="bg-[#F8FAF9]">
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Featured</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listings.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="py-8 text-center text-sm text-[#4B5E58]"
                >
                  No listings matched your filters.
                </TableCell>
              </TableRow>
            ) : (
              listings.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium text-[#0F1F1A]">
                    {item.title}
                  </TableCell>
                  <TableCell className="font-semibold text-[#0B2D24]">
                    {formatPrice(item.price)}
                  </TableCell>
                  <TableCell>{item.quantity ?? 1}</TableCell>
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
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
