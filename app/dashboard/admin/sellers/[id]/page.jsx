import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { fetchApi, requireRole } from "@/lib/session";
import { formatDate, formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata = { title: "Seller Details" };
export const dynamic = "force-dynamic";

export default async function AdminSellerDetailsPage({ params }) {
  await requireRole(["admin"], "/unauthorized");
  const { id } = await params;

  const res = await fetchApi(`/api/v1/admin/sellers/${id}/details`);
  if (!res.ok) notFound();
  const body = await res.json().catch(() => null);
  const details = body?.data;
  if (!details) notFound();

  const { seller, listings, sales } = details;

  return (
    <div className="space-y-8">
      <Link
        href="/dashboard/admin/sellers"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B2D24] hover:text-[#22C55E]"
      >
        <ArrowLeft className="size-4" />
        Back to Manage Sellers
      </Link>

      <div className="rounded-xl border border-[#E2E8E5] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0F1F1A]">
              {seller.businessName || seller.name}
            </h1>
            <p className="mt-1 text-sm text-[#4B5E58]">
              {seller.name} · {seller.email}
            </p>
          </div>
          <Badge variant="outline" className="capitalize">
            {seller.sellerStatus ?? "pending"}
          </Badge>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#0F1F1A]">
          Seller Listings ({listings.length})
        </h2>
        {listings.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#E2E8E5] bg-white p-8 text-center text-sm text-[#4B5E58]">
            No listings created by this seller.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
            <Table className="min-w-[680px]">
              <TableHeader className="bg-[#F8FAF9]">
                <TableRow>
                  <TableHead>Title</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created</TableHead>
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
                    <TableCell>{item.quantity ?? 1}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-[#7A8E87]">
                      {formatDate(item.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-[#0F1F1A]">
          Seller Sales ({sales.length})
        </h2>
        {sales.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#E2E8E5] bg-white p-8 text-center text-sm text-[#4B5E58]">
            No sales orders for this seller yet.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
            <Table className="min-w-[680px]">
              <TableHeader className="bg-[#F8FAF9]">
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Item</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sales.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-mono text-xs text-[#4B5E58]">
                      {order.id.slice(-8)}
                    </TableCell>
                    <TableCell className="font-medium text-[#0F1F1A]">
                      {order.listingSnapshot?.title ?? order.listingId}
                    </TableCell>
                    <TableCell className="font-semibold text-[#0B2D24]">
                      {formatPrice(order.amount)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {order.paymentStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="capitalize">
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-[#7A8E87]">
                      {formatDate(order.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
    </div>
  );
}
