import { redirect } from "next/navigation";
import { fetchApi, requireRole } from "@/lib/session";
import { BecomeSellerForm } from "@/components/dashboard/become-seller-form";

export const metadata = { title: "Become a Seller" };
export const dynamic = "force-dynamic";

export default async function UserBecomeSellerPage() {
  const user = await requireRole(["user", "seller"], "/unauthorized");
  if (user.role === "seller" && user.sellerStatus === "approved") {
    redirect("/dashboard/seller");
  }

  const res = await fetchApi("/api/v1/seller-applications/me");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const application = body?.data ?? null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Become a Seller</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Submit your business details and verification document for admin
          approval.
        </p>
      </div>

      <BecomeSellerForm existingApplication={application} />
    </div>
  );
}
