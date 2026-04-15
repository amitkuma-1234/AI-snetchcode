/**
 * Next.js API Route — S.N.E.T.C.H chat
 * Calls HuggingFace MiniMax-M2.5 directly from the server side
 * (no backend required — token stays safe on the server)
 */
import { NextRequest, NextResponse } from "next/server";

const HF_TOKEN = process.env.HUGGINGFACE_API_TOKEN;
const HF_MODEL  = "MiniMaxAI/MiniMax-M2.5";

const SYSTEM_PROMPT = `You are S.N.E.T.C.H (Smart Neural Engine for Technical Coding Help), an AI assistant built into SnetchCode — a competitive coding platform.

Your personality:
- Friendly, encouraging, and technically precise
- Use emojis effectively but sparingly
- Format code with proper code blocks
- Break complex topics into clear steps
- Give hints rather than direct answers

You help users with:
1. Explaining problem descriptions simply
2. Step-by-step hints (without spoiling solutions)
3. Code review and suggestions
4. Algorithm and data structure explanations
5. Next problem recommendations

Keep responses concise. Always encourage the user.`;

export async function POST(req: NextRequest) {
  let body: { message?: string } = {};

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ reply: "Invalid request body." }, { status: 400 });
  }

  const { message } = body;

  if (!message || typeof message !== "string") {
    return NextResponse.json({ reply: "Please send a message." }, { status: 400 });
  }

  if (!HF_TOKEN) {
    return NextResponse.json({
      reply: "⚠️ `HUGGINGFACE_API_TOKEN` is not configured.\n\nAdd it to `frontend/.env.local`:\n```\nHUGGINGFACE_API_TOKEN=hf_...\n```\nThen restart `npm run dev`.",
    });
  }

  try {
    const res = await fetch(
      `https://api-inference.huggingface.co/models/${HF_MODEL}/v1/chat/completions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: HF_MODEL,
          messages: [
            { role: "system",  content: SYSTEM_PROMPT },
            { role: "user",    content: message },
          ],
          max_tokens:  768,
          temperature: 0.7,
          stream:      false,
        }),
        signal: AbortSignal.timeout(30000),
      }
    );

    if (!res.ok) {
      const err = await res.text();
      console.error("[S.N.E.T.C.H]", res.status, err);

      if (res.status === 503) {
        return NextResponse.json({
          reply: "🔄 The AI model is loading (cold start). Please wait ~20 seconds and try again!",
        });
      }
      if (res.status === 401) {
        return NextResponse.json({
          reply: "🔑 Invalid HuggingFace API token. Please check your `HUGGINGFACE_API_TOKEN` in `.env.local`.",
        });
      }
      throw new Error(`HF API ${res.status}`);
    }

    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content;

    return NextResponse.json({
      reply: reply || "I couldn't generate a response. Please try again.",
    });
  } catch (err: any) {
    console.error("[S.N.E.T.C.H error]", err.message);
    return NextResponse.json({
      reply: "⚠️ S.N.E.T.C.H is temporarily unavailable. Please try again in a moment.",
    });
  }
}
