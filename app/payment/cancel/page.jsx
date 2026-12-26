import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Payment Cancelled",
};

export default function PaymentCancelPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-14">
        <div className="w-full max-w-md rounded-xl border border-[#E2E8E5] bg-white p-8 text-center">
          <AlertCircle className="mx-auto size-12 text-[#D97706]" />
          <h1 className="mt-4 text-2xl font-bold text-[#0F1F1A]">
            Payment Cancelled
          </h1>
          <p className="mt-1 text-sm text-[#4B5E58]">
            Your payment was not completed. You can retry payment from your
            orders page.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/dashboard/user/orders">
              <Button className="bg-[#0B2D24] text-white hover:bg-[#14453A]">
                My Orders
              </Button>
            </Link>
            <Link href="/listings">
              <Button variant="outline" className="border-[#E2E8E5] text-[#0B2D24]">
                Browse Listings
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
