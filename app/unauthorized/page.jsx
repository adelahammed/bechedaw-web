import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Unauthorized",
};

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAF9] px-4 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-[#FEE2E2] text-[#DC2626]">
        <ShieldAlert className="size-7" />
      </span>
      <h1 className="mt-4 text-3xl font-bold text-[#0F1F1A]">
        Unauthorized Access
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#4B5E58]">
        You do not have permission to view this page with your current account
        role.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/">
          <Button className="bg-[#0B2D24] text-white hover:bg-[#14453A]">
            Return Home
          </Button>
        </Link>
        <Link href="/login">
          <Button variant="outline" className="border-[#E2E8E5] text-[#0B2D24]">
            Switch Account
          </Button>
        </Link>
      </div>
    </div>
  );
}
