"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, Loader2, Send, Sparkles, X } from "lucide-react";

import { apiFetch } from "@/lib/api-client";

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: "assistant",
    content:
      "Hi! I am **Bechedaw Assistant**. Tell me what you are looking for (e.g. *\"used iPhone under 30000 BDT in Dhaka\"*) or ask about buying, selling, or payments.",
  },
];

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const nextId = useRef(2);
  const endRef = useRef(null);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages, pending, open]);

  async function handleSend(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || pending) return;

    setMessages((prev) => [
      ...prev,
      { id: nextId.current++, role: "user", content: text },
    ]);
    setInput("");
    setPending(true);

    try {
      const res = await apiFetch("/api/v1/chats/assistant", {
        method: "POST",
        body: JSON.stringify({ message: text }),
      });
      const body = await res.json().catch(() => null);
      const reply =
        res.ok && typeof body?.message === "string"
          ? body.message
          : body?.error?.message ??
            "Sorry, I could not get a response right now. Please try again.";

      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, role: "assistant", content: reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: nextId.current++,
          role: "assistant",
          content: "Could not reach the assistant. Please check your connection.",
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle Bechedaw AI Assistant"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#0B2D24] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#14453A]"
      >
        {open ? (
          <X className="size-5 text-[#22C55E]" />
        ) : (
          <Bot className="size-5 text-[#22C55E]" />
        )}
        <span className="hidden sm:inline">Bechedaw Assistant</span>
      </button>

      {open ? (
        <div className="fixed right-4 bottom-20 z-50 flex h-[480px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0B2D24] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-[#22C55E]" />
              <div>
                <p className="text-sm font-semibold">Bechedaw Assistant</p>
                <p className="text-[11px] text-white/70">
                  AI Shopping Helper
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded p-1 text-white/75 hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8FAF9] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-6 ${
                    msg.role === "user"
                      ? "bg-[#0B2D24] text-white"
                      : "border border-[#E2E8E5] bg-white text-[#0F1F1A]"
                  }`}
                >
                  {msg.role === "user" ? (
                    msg.content
                  ) : (
                    <div className="prose prose-sm max-w-none prose-a:font-semibold prose-a:text-[#0B2D24] prose-a:underline">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          a: ({ href, children }) => (
                            <Link
                              href={href || "/listings"}
                              onClick={() => setOpen(false)}
                              className="font-semibold text-[#0B2D24] underline hover:text-[#22C55E]"
                            >
                              {children}
                            </Link>
                          ),
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {pending ? (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-xl border border-[#E2E8E5] bg-white px-3.5 py-2.5 text-xs text-[#4B5E58]">
                  <Loader2 className="size-3.5 animate-spin text-[#22C55E]" />
                  Searching listings...
                </div>
              </div>
            ) : null}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-[#E2E8E5] bg-white p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products or policies..."
              disabled={pending}
              className="h-9 min-w-0 flex-1 rounded-lg border border-[#E2E8E5] bg-[#F8FAF9] px-3 text-sm text-[#0F1F1A] focus:border-[#22C55E] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || pending}
              aria-label="Send message"
              className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#0B2D24] text-white hover:bg-[#14453A] disabled:opacity-50"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
