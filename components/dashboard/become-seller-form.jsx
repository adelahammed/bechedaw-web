"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Store, Upload } from "lucide-react";

import { apiFetch } from "@/lib/api-client";
import { uploadImageToImgBB } from "@/lib/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

export function BecomeSellerForm({ existingApplication }) {
  const router = useRouter();
  const { toast } = useToast();
  const [businessName, setBusinessName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [nidOrDocument, setNidOrDocument] = useState("");
  const [uploading, setUploading] = useState(false);
  const [pending, setPending] = useState(false);

  async function handleDocUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToImgBB(file);
      setNidOrDocument(url);
      toast({ title: "Document uploaded" });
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
    if (
      !businessName.trim() ||
      !businessDescription.trim() ||
      !nidOrDocument.trim()
    ) {
      toast({
        title: "Missing fields",
        description: "All fields and NID/document are required.",
        variant: "error",
      });
      return;
    }

    setPending(true);
    try {
      const res = await apiFetch("/api/v1/seller-applications", {
        method: "POST",
        body: JSON.stringify({
          businessName: businessName.trim(),
          businessDescription: businessDescription.trim(),
          nidOrDocument: nidOrDocument.trim(),
        }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        toast({
          title: "Submission failed",
          description: body?.error?.message ?? "Please try again.",
          variant: "error",
        });
        return;
      }

      toast({
        title: "Application submitted!",
        description: "An admin will review your seller request soon.",
      });
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  if (existingApplication && existingApplication.status === "pending") {
    return (
      <div className="rounded-xl border border-[#FEF3C7] bg-white p-6">
        <span className="inline-block rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#D97706]">
          Application Pending
        </span>
        <h2 className="mt-3 text-lg font-bold text-[#0F1F1A]">
          {existingApplication.businessName}
        </h2>
        <p className="mt-1 text-sm text-[#4B5E58]">
          {existingApplication.businessDescription}
        </p>
        <p className="mt-4 text-xs text-[#7A8E87]">
          Your application is currently under review by an administrator.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-4 rounded-xl border border-[#E2E8E5] bg-white p-6"
    >
      {existingApplication?.status === "rejected" ? (
        <div className="rounded-lg border border-[#FEE2E2] bg-[#FEE2E2]/50 p-3 text-sm text-[#DC2626]">
          Your previous application was rejected. You may submit an updated
          application below.
        </div>
      ) : null}

      <div>
        <Label htmlFor="businessName">Business / Shop Name</Label>
        <Input
          id="businessName"
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          placeholder="e.g. Dhaka Gadget Hub"
          className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
        />
      </div>

      <div>
        <Label htmlFor="businessDescription">Business Description</Label>
        <textarea
          id="businessDescription"
          rows={3}
          value={businessDescription}
          onChange={(e) => setBusinessDescription(e.target.value)}
          placeholder="Describe what kind of pre-owned items you plan to sell..."
          className="mt-1.5 w-full rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] p-3 text-sm text-[#0F1F1A]"
        />
      </div>

      <div>
        <Label htmlFor="nidOrDocument">NID / Verification Document</Label>
        <div className="mt-1.5 flex gap-2">
          <Input
            id="nidOrDocument"
            value={nidOrDocument}
            onChange={(e) => setNidOrDocument(e.target.value)}
            placeholder="Paste document image URL or upload"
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
              onChange={handleDocUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      <Button
        type="submit"
        disabled={pending || uploading}
        className="bg-[#0B2D24] text-white hover:bg-[#14453A]"
      >
        {pending ? (
          <Loader2 className="mr-2 size-4 animate-spin" />
        ) : (
          <Store className="mr-2 size-4" />
        )}
        {pending ? "Submitting..." : "Submit Seller Application"}
      </Button>
    </form>
  );
}
