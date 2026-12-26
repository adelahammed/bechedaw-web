import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PaymentVerifier } from "@/components/site/payment-verifier";

export const metadata = {
  title: "Payment Success",
};

export default async function PaymentSuccessPage({ searchParams }) {
  const params = await searchParams;
  const sessionId =
    typeof params?.session_id === "string" ? params.session_id : "";
  const orderId = typeof params?.orderId === "string" ? params.orderId : "";

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9]">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-14">
        <div className="w-full max-w-md rounded-xl border border-[#E2E8E5] bg-white p-8">
          <PaymentVerifier sessionId={sessionId} orderId={orderId} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
