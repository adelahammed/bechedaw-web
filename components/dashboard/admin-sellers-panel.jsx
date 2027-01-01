"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Eye, X } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { formatDate } from "@/lib/format";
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

export function AdminSellersPanel({ sellers, applications }) {
  const router = useRouter();
  const { toast } = useToast();
  const [filter, setFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);

  const filteredSellers =
    filter === "all"
      ? sellers
      : sellers.filter((s) => s.sellerStatus === filter);

  async function reviewApplication(id, decision) {
    setBusyId(id);
    try {
      const res = await apiFetch(`/api/v1/admin/seller-applications/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: decision }),
      });
      if (res.ok) {
        toast({ title: `Application ${decision}` });
        router.refresh();
      } else {
        toast({ title: "Action failed", variant: "error" });
      }
    } finally {
      setBusyId(null);
    }
  }

  async function setSellerStatus(sellerId, sellerStatus) {
    setBusyId(sellerId);
    try {
      const res = await apiFetch(`/api/v1/admin/sellers/${sellerId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ sellerStatus }),
      });
      if (res.ok) {
        toast({ title: `Seller marked as ${sellerStatus}` });
        router.refresh();
      } else {
        toast({ title: "Action failed", variant: "error" });
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#0F1F1A]">
          Seller Applications ({applications.length})
        </h2>
        {applications.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#E2E8E5] bg-white p-8 text-center text-sm text-[#4B5E58]">
            No seller applications submitted yet.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
            <Table className="min-w-[780px]">
              <TableHeader className="bg-[#F8FAF9]">
                <TableRow>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Business</TableHead>
                  <TableHead>Document</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell>
                      <p className="font-medium text-[#0F1F1A]">
                        {app.userName || "User"}
                      </p>
                      <p className="text-xs text-[#7A8E87]">{app.userEmail}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium text-[#0F1F1A]">
                        {app.businessName}
                      </p>
                      <p className="line-clamp-1 max-w-xs text-xs text-[#4B5E58]">
                        {app.businessDescription}
                      </p>
                    </TableCell>
                    <TableCell>
                      <a
                        href={app.nidOrDocument}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-medium text-[#0B2D24] underline"
                      >
                        View Document
                      </a>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-[#7A8E87]">
                      {formatDate(app.createdAt)}
                    </TableCell>
                    <TableCell className="text-right">
                      {app.status === "pending" ? (
                        <div className="inline-flex gap-2">
                          <Button
                            size="sm"
                            disabled={busyId === app.id}
                            onClick={() => reviewApplication(app.id, "approved")}
                            className="h-8 bg-[#22C55E] text-xs font-semibold text-[#0B2D24]"
                          >
                            <Check className="mr-1 size-3.5" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={busyId === app.id}
                            onClick={() => reviewApplication(app.id, "rejected")}
                            className="h-8 border-[#FEE2E2] text-xs text-[#DC2626]"
                          >
                            <X className="mr-1 size-3.5" />
                            Reject
                          </Button>
                        </div>
                      ) : (
                        <span className="text-xs text-[#7A8E87]">Reviewed</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#0F1F1A]">
            Seller Accounts ({filteredSellers.length})
          </h2>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="h-9 rounded-lg border border-[#E2E8E5] bg-white px-3 text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
          <Table className="min-w-[680px]">
            <TableHeader className="bg-[#F8FAF9]">
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Seller Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSellers.map((seller) => (
                <TableRow key={seller.id}>
                  <TableCell className="font-medium text-[#0F1F1A]">
                    {seller.name}
                  </TableCell>
                  <TableCell className="text-sm text-[#4B5E58]">
                    {seller.email}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {seller.sellerStatus ?? "pending"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex flex-wrap justify-end gap-2">
                      <Link href={`/dashboard/admin/sellers/${seller.id}`}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 border-[#E2E8E5] text-xs text-[#0B2D24]"
                        >
                          <Eye className="mr-1 size-3.5" />
                          Listings & Sales
                        </Button>
                      </Link>
                      {seller.sellerStatus !== "approved" ? (
                        <Button
                          size="sm"
                          disabled={busyId === seller.id}
                          onClick={() => setSellerStatus(seller.id, "approved")}
                          className="h-8 bg-[#22C55E] text-xs font-semibold text-[#0B2D24] hover:bg-[#22C55E]/90"
                        >
                          <Check className="mr-1 size-3.5" />
                          Approve
                        </Button>
                      ) : null}
                      {seller.sellerStatus !== "rejected" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={busyId === seller.id}
                          onClick={() => setSellerStatus(seller.id, "rejected")}
                          className="h-8 border-[#FEE2E2] text-xs text-[#DC2626]"
                        >
                          <X className="mr-1 size-3.5" />
                          {seller.sellerStatus === "approved" ? "Suspend" : "Reject"}
                        </Button>
                      ) : null}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>
    </div>
  );
}
