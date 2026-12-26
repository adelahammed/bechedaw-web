import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAF9] px-4 text-center">
      <span className="rounded-full bg-[#E8F7EE] px-4 py-1 text-sm font-semibold text-[#0B2D24]">
        404 Error
      </span>
      <h1 className="mt-4 text-4xl font-bold text-[#0F1F1A]">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#4B5E58]">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link href="/" className="mt-6">
        <Button className="bg-[#0B2D24] text-white hover:bg-[#14453A]">
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
