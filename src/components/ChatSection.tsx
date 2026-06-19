"use client";

import { useRef, useState, type FormEvent } from "react";
import { brand } from "@/lib/brand";
import { AiSeal } from "./AiSeal";

type ChatMessage = { role: "user" | "assistant"; content: string };

const greeting: ChatMessage = {
  role: "assistant",
  content: `안녕하세요! ${brand.name} AI 상담사입니다. 보유 매물, 시세, 상무지구 주변 정보 등 무엇이든 편하게 물어보세요.`,
};

const suggestedPrompts = [
  "치평동 30평대 아파트 매물 있나요?",
  "상무중앙로 7 근처 상가 매물 있나요?",
  "치평동 중심 아파트 추천 부탁드려요",
];

export function ChatSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  async function send(text: string) {
    const userMessage: ChatMessage = { role: "user", content: text };
    const history = [...messages, userMessage];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);
    setError(null);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "응답을 받아오지 못했습니다.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: acc }]);
      }
    } catch (err) {
      if (!(err instanceof DOMException && err.name === "AbortError")) {
        setError(err instanceof Error ? err.message : "오류가 발생했습니다.");
        setMessages(history);
      }
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    send(text);
  }

  return (
    <section id="chat" className="border-t border-surface-border py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-10 text-center">
          <p className="text-xs tracking-[0.2em] text-gold">AI 상담</p>
          <h2 className="mt-3 font-display text-3xl text-foreground md:text-4xl">
            지금, AI 상담사에게 물어보세요
          </h2>
        </div>

        <div className="overflow-hidden rounded-2xl border border-surface-border bg-surface/40">
          <div className="flex items-center gap-3 border-b border-surface-border px-5 py-4">
            <AiSeal size={36} label="" />
            <div>
              <p className="text-sm font-medium text-foreground">{brand.name} AI 상담사</p>
              <p className="flex items-center gap-1.5 text-xs text-foreground-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-bright" />
                온라인 · 즉시 응답
              </p>
            </div>
          </div>

          <div className="flex h-96 flex-col gap-4 overflow-y-auto px-5 py-5">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-gold/15 text-foreground"
                    : "bg-background/60 text-foreground-muted"
                }`}
              >
                {m.content || (loading && i === messages.length - 1 ? "..." : "")}
              </div>
            ))}
            {error && <p className="text-sm text-destructive">{error}</p>}
          </div>

          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-2 border-t border-surface-border px-5 py-3">
              {suggestedPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => send(p)}
                  className="rounded-full border border-surface-border px-3 py-1.5 text-xs text-foreground-muted transition-colors hover:border-gold-dim hover:text-gold-bright"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-3 border-t border-surface-border p-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="궁금한 점을 입력해주세요"
              className="flex-1 rounded-full border border-surface-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-foreground-muted/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-60"
            >
              전송
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
