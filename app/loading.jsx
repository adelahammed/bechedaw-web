export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8FAF9]">
      <div className="flex flex-col items-center gap-3">
        <div className="size-10 animate-spin rounded-full border-4 border-[#E2E8E5] border-t-[#0B2D24]" />
        <p className="text-sm font-medium text-[#4B5E58]">Loading...</p>
      </div>
    </div>
  );
}
