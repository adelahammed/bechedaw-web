"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

export function ContactForm() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast({
        title: "Missing fields",
        description: "Please fill out your name, email, and message.",
        variant: "error",
      });
      return;
    }
    toast({
      title: "Message sent",
      description: "Our support team will get back to you shortly.",
    });
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-5">
        <div className="rounded-xl border border-[#E2E8E5] bg-white p-6">
          <h2 className="text-lg font-semibold text-[#0F1F1A]">
            Get in Touch
          </h2>
          <p className="mt-1 text-sm text-[#4B5E58]">
            Questions about orders, seller verification, or listings? Reach out
            anytime.
          </p>
          <div className="mt-5 space-y-3 text-sm text-[#4B5E58]">
            <p className="flex items-center gap-2.5">
              <Mail className="size-4 text-[#22C55E]" />
              support@bechedaw.com
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="size-4 text-[#22C55E]" />
              +880 1700-000000
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin className="size-4 text-[#22C55E]" />
              Dhaka, Bangladesh
            </p>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-[#E2E8E5] bg-white p-6 lg:col-span-7"
      >
        <div>
          <Label htmlFor="contact-name">Your Name</Label>
          <Input
            id="contact-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
          />
        </div>
        <div>
          <Label htmlFor="contact-email">Email Address</Label>
          <Input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 border-[#E2E8E5] bg-[#F8FAF9]"
          />
        </div>
        <div>
          <Label htmlFor="contact-message">Message</Label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="How can we help?"
            className="mt-1.5 w-full rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] p-3 text-sm text-[#0F1F1A] focus:border-[#22C55E] focus:outline-none"
          />
        </div>
        <Button
          type="submit"
          className="bg-[#0B2D24] text-white hover:bg-[#14453A]"
        >
          <Send className="mr-2 size-4" />
          Send Message
        </Button>
      </form>
    </div>
  );
}
