"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles, X, Bot, Info } from "lucide-react";
import { SUGGESTED_QUESTIONS } from "@/lib/chatbot";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: "gemini" | "local-grounded";
}

interface ChatWindowProps {
  onClose: () => void;
}

export function ChatWindow({ onClose }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm **Ask Malik AI**. Ask me about Shaik Abdul Malik's research at NRSC (ISRO), FraudShield AI, SignEase AI, HalluciGuard AI, technical stack, or how to connect.",
      mode: "local-grounded",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [showSetupHint, setShowSetupHint] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        mode?: "gemini" | "local-grounded";
        notice?: string;
      };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content:
              data.error ||
              "Unable to process that request right now. Please try again.",
          },
        ]);
      } else {
        if (data.notice) setNotice(data.notice);
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            role: "assistant",
            content: data.reply!,
            mode: data.mode,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `net-err-${Date.now()}`,
          role: "assistant",
          content:
            "Connection issue while contacting Ask Malik AI. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <motion.div
      role="dialog"
      aria-label="Ask Malik AI Assistant"
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 18, scale: 0.96 }}
      transition={{ duration: 0.24 }}
      className="glass-surface fixed bottom-20 right-4 z-50 flex h-[min(540px,calc(100vh-7rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#FF2438]/40 shadow-[0_24px_64px_rgba(0,0,0,0.85)] sm:bottom-24 sm:right-6 sm:h-[min(560px,calc(100vh-8rem))]"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#110707]/95 px-4 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FF2438]/45 bg-[#FF2438]/15 text-[#FF4D61]">
            <Bot className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-lg tracking-wider text-[#f5f5f5]">
                ASK MALIK AI
              </h3>
              <span className="h-2 w-2 rounded-full bg-[#34d399]" />
            </div>
            <p className="text-[11px] text-[#9b9295]">
              Ask about research, projects & skills
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowSetupHint((s) => !s)}
            aria-label="Toggle LLM configuration info"
            className="rounded-lg p-1.5 text-[#9b9295] transition hover:bg-white/10 hover:text-[#f5f5f5]"
          >
            <Info className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Ask Malik AI"
            className="rounded-lg p-1.5 text-[#9b9295] transition hover:bg-white/10 hover:text-[#f5f5f5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mode / Configuration Banner */}
      {(showSetupHint || notice) && (
        <div className="border-b border-white/10 bg-[#0a0404]/90 px-4 py-2.5 text-[11px] leading-relaxed text-[#9b9295]">
          {notice ? (
            <span>{notice}</span>
          ) : (
            <span>
              Answers are strictly grounded in Malik&apos;s verified portfolio
              data. Configure{" "}
              <code className="text-[#34d399]">GEMINI_API_KEY</code> in{" "}
              <code className="text-[#f5f5f5]">.env.local</code> for live Gemini
              API synthesis; otherwise runs in local verified Q&amp;A mode.
            </span>
          )}
        </div>
      )}

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                msg.role === "user"
                  ? "rounded-br-sm bg-gradient-to-r from-[#ff1e2d] to-[#b51220] text-[#f5f5f5]"
                  : "rounded-bl-sm border border-white/10 bg-[#120809]/90 text-[#f5f5f5]/90"
              }`}
            >
              {msg.content.replace(/\*\*/g, "")}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/10 bg-[#120809]/90 px-4 py-2.5">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#ff1e2d]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#ff1e2d] [animation-delay:0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#ff1e2d] [animation-delay:0.3s]" />
            </div>
          </div>
        )}
      </div>

      {/* Suggested Questions */}
      <div className="border-t border-white/10 bg-[#0a0404]/70 px-3 py-2">
        <p className="mb-1.5 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6d6467]">
          <Sparkles className="h-3 w-3 text-[#ff1e2d]" />
          <span>Suggested Questions</span>
        </p>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => void sendMessage(q)}
              disabled={loading}
              className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#9b9295] transition hover:border-[#ff1e2d]/45 hover:text-[#f5f5f5] disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-white/10 bg-[#120809]/95 p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about projects, NRSC, skills..."
          maxLength={500}
          aria-label="Ask a question about Shaik Abdul Malik"
          className="flex-1 rounded-xl border border-white/10 bg-[#0a0404] px-3 py-2 text-xs text-[#f5f5f5] placeholder-[#6d6467] focus:border-[#ff1e2d]/60 focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label="Send message"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ff1e2d] text-[#f5f5f5] transition hover:brightness-110 disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </motion.div>
  );
}

