"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save, Upload } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { uploadImageToImgBB } from "@/lib/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

export function ProfileForm({ profile, isSeller = false }) {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState(profile?.name ?? "");
  const [image, setImage] = useState(profile?.image ?? "");
  const [phone, setPhone] = useState(profile?.phone ?? "");
  const [address, setAddress] = useState(profile?.address ?? "");
  const [businessName, setBusinessName] = useState(profile?.businessName ?? "");
  const [businessDescription, setBusinessDescription] = useState(
    profile?.businessDescription ?? ""
  );
  const [uploading, setUploading] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      setImage(url);
      toast({ title: "Image uploaded" });
    } catch (err) {
      toast({
        title: "Upload failed",
        description: err.message,
        variant: "error",
      });
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setPending(true);
    try {
      const res = await apiFetch("/api/v1/users/me", {
        method: "PATCH",
        body: JSON.stringify({
          name,
          image,
          phone,
          address,
          ...(isSeller ? { businessName, businessDescription } : {}),
        }),
      });
      if (!res.ok) {
        toast({ title: "Could not save profile", variant: "error" });
        return;
      }
      toast({ title: "Profile updated" });
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-4 rounded-xl border border-[#E2E8E5] bg-white p-6"
    >
      <div>
        <Label htmlFor="p-name">Full Name</Label>
        <Input
          id="p-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
        />
      </div>

      <div>
        <Label htmlFor="p-image">Profile Image</Label>
        <div className="mt-1.5 flex gap-2">
          <Input
            id="p-image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="Image URL"
            className="flex-1 border-[#E2E8E5] bg-[#F8FAF9]"
          />
          <label className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-xs font-medium text-[#0B2D24] hover:bg-[#E8F7EE]">
            {uploading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Upload className="size-4" />
            )}
            Upload
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      <div>
        <Label htmlFor="p-phone">Phone Number</Label>
        <Input
          id="p-phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+880 1..."
          className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
        />
      </div>

      <div>
        <Label htmlFor="p-address">Address</Label>
        <Input
          id="p-address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Your delivery address"
          className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
        />
      </div>

      {isSeller ? (
        <>
          <div>
            <Label htmlFor="p-bname">Business Name</Label>
            <Input
              id="p-bname"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
            />
          </div>
          <div>
            <Label htmlFor="p-bdesc">Business Description</Label>
            <textarea
              id="p-bdesc"
              rows={3}
              value={businessDescription}
              onChange={(e) => setBusinessDescription(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] p-3 text-sm text-[#0F1F1A]"
            />
          </div>
        </>
      ) : null}

      <Button
        type="submit"
        disabled={pending || uploading}
        className="bg-[#0B2D24] text-white hover:bg-[#14453A]"
      >
        {pending ? (
          <Loader2 className="mr-2 size-4 animate-spin" />
        ) : (
          <Save className="mr-2 size-4" />
        )}
        Save Changes
      </Button>
    </form>
  );
}
