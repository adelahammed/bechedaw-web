import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function BecomeSellerRedirectPage() {
  const user = await getServerSession();
  if (!user) {
    redirect("/login?redirect=/dashboard/user/become-seller");
  }
  if (user.role === "seller") {
    redirect("/dashboard/seller");
  }
  if (user.role === "admin") {
    redirect("/dashboard/admin");
  }
  redirect("/dashboard/user/become-seller");
}
