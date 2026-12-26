import { fetchApi, requireRole } from "@/lib/session";
import { ProfileForm } from "@/components/dashboard/profile-form";

export const metadata = { title: "Profile" };
export const dynamic = "force-dynamic";

export default async function UserProfilePage() {
  await requireRole(["user", "seller"], "/unauthorized");

  const res = await fetchApi("/api/v1/users/me");
  const body = res.ok ? await res.json().catch(() => null) : null;
  const profile = body?.data ?? null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1F1A]">Profile Settings</h1>
        <p className="mt-1 text-sm text-[#4B5E58]">
          Update your contact information and profile photo.
        </p>
      </div>

      <ProfileForm profile={profile} isSeller={false} />
    </div>
  );
}
