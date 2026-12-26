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

export const metadata = { title: "Transactions" };
export const dynamic = "force-dynamic";

export default async function AdminTransactionsPage() {
  await requireRole(["admin"], "/unauthorized");

  const res = await fetchApi("/api/v1/admin/transactions?page=1&pageSize=30");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const transactions = Array.isArray(body?.data) ? body.data : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">
          Payment Transactions
        </h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Verified payment records processed through Stripe.
        </p>
      </div>

      {transactions.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#E2E8E5] bg-white p-10 text-center text-sm text-[#4B5E58]">
          No payment transactions recorded yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E2E8E5] bg-white">
          <Table className="min-w-[720px]">
            <TableHeader className="bg-[#F8FAF9]">
              <TableRow>
                <TableHead>Transaction ID</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell className="font-mono text-xs text-[#0F1F1A]">
                    {tx.transactionId}
                  </TableCell>
                  <TableCell className="font-mono text-xs text-[#4B5E58]">
                    {tx.orderId}
                  </TableCell>
                  <TableCell>{tx.method}</TableCell>
                  <TableCell className="font-semibold text-[#0B2D24]">
                    {formatPrice(tx.amount)}
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-[#DCFCE7] text-[#16A34A] capitalize">
                      {tx.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-[#7A8E87]">
                    {formatDate(tx.createdAt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
