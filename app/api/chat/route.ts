import { NextRequest, NextResponse } from "next/server";
import { answerLocally, buildPortfolioSystemContext } from "@/lib/chatbot";

interface RateBucket {
  count: number;
  resetAt: number;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const buckets = new Map<string, RateBucket>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") ?? "local";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = buckets.get(ip);

  if (!existing || now > existing.resetAt) {
    buckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX) {
    return true;
  }

  existing.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute before asking again." },
      { status: 429 }
    );
  }

  let body: { message?: unknown };
  try {
    body = (await req.json()) as { message?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const rawMessage = typeof body.message === "string" ? body.message.trim() : "";
  if (!rawMessage) {
    return NextResponse.json(
      { error: "Please enter a question." },
      { status: 400 }
    );
  }

  if (rawMessage.length > 500) {
    return NextResponse.json(
      { error: "Question must be 500 characters or fewer." },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    const local = answerLocally(rawMessage);
    return NextResponse.json({
      ...local,
      notice:
        "Running in local verified Q&A mode. Set GEMINI_API_KEY in .env.local to enable live Gemini API responses.",
    });
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: buildPortfolioSystemContext() }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: rawMessage }],
            },
          ],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 400,
          },
        }),
      }
    );

    if (!response.ok) {
      const fallback = answerLocally(rawMessage);
      return NextResponse.json({
        ...fallback,
        notice:
          "Live Gemini request could not be completed; responded using verified local portfolio data.",
      });
    }

    const data = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const replyText =
      data.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? "")
        .join("")
        .trim() ?? "";

    if (!replyText) {
      const fallback = answerLocally(rawMessage);
      return NextResponse.json(fallback);
    }

    return NextResponse.json({
      reply: replyText,
      mode: "gemini",
    });
  } catch {
    const fallback = answerLocally(rawMessage);
    return NextResponse.json({
      ...fallback,
      notice:
        "Network fallback activated; responded using verified local portfolio data.",
    });
  }
}

