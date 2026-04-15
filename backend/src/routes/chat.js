/**
 * S.N.E.T.C.H Chat Route
 * Smart Neural Engine for Technical Coding Help
 * Powered by HuggingFace MiniMax-M2.5
 */
const express = require("express");
const auth    = require("../middleware/auth");
const rateLimit = require("express-rate-limit");

const router = express.Router();

// Stricter rate limit for AI calls
const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  message: { error: "Too many chat requests. Please wait a moment." },
});

// Thread memory (in-memory for demo; use Redis in production)
const threadMemory = new Map();

const SYSTEM_PROMPT = `You are S.N.E.T.C.H (Smart Neural Engine for Technical Coding Help), 
an AI assistant built into SnetchCode — a competitive coding platform.

Your personality:
- Friendly, encouraging, and technically precise
- Use emojis sparingly but effectively 
- Format code blocks with language markers
- Break complex topics into digestible steps
- Never give direct solutions; guide users to discover them

Your capabilities:
1. Explain problem descriptions in simple terms
2. Give step-by-step hints WITHOUT spoiling the solution
3. Review code and suggest improvements
4. Explain algorithms and data structures
5. Recommend next problems based on current skill

Always end responses with a motivating note when relevant.`;

// ── POST /api/chat ──
router.post("/", auth, chatLimiter, async (req, res) => {
  const { message, threadId = "default", context } = req.body;

  if (!message || typeof message !== "string")
    return res.status(400).json({ error: "message is required" });

  if (message.length > 2000)
    return res.status(400).json({ error: "Message too long (max 2000 chars)" });

  // Get or create thread history
  const userId = req.user.id;
  const key    = `${userId}-${threadId}`;
  if (!threadMemory.has(key)) threadMemory.set(key, []);
  const history = threadMemory.get(key);

  // Add user message
  history.push({ role: "user", content: message });

  // Keep last 20 messages
  if (history.length > 20) history.splice(0, history.length - 20);

  try {
    const reply = await callHuggingFace(history, context);

    // Add bot response
    history.push({ role: "assistant", content: reply });

    res.json({ reply, threadId });
  } catch (err) {
    console.error("[POST /chat]", err.message);
    res.json({
      reply: "⚠️ I'm having trouble connecting to my AI backend right now. Please check your API key configuration or try again later.\n\n💡 Tip: Make sure HUGGINGFACE_API_TOKEN is set in your .env file.",
      threadId,
    });
  }
});

async function callHuggingFace(history, context) {
  const API_TOKEN = process.env.HUGGINGFACE_API_TOKEN;
  const MODEL     = process.env.HUGGINGFACE_MODEL || "MiniMaxAI/MiniMax-M2.5";

  if (!API_TOKEN) throw new Error("HUGGINGFACE_API_TOKEN not configured");

  // Build messages array with system prompt
  const messages = [
    { role: "system", content: SYSTEM_PROMPT + (context ? `\n\nCurrent problem context:\n${JSON.stringify(context)}` : "") },
    ...history,
  ];

  const response = await fetch(
    `https://api-inference.huggingface.co/models/${MODEL}/v1/chat/completions`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model:       MODEL,
        messages,
        max_tokens:  1024,
        temperature: 0.7,
        stream:      false,
      }),
    }
  );

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`HuggingFace API error ${response.status}: ${err}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "I couldn't generate a response. Please try again.";
}

// ── POST /api/chat/clear ──
router.post("/clear", auth, (req, res) => {
  const { threadId = "default" } = req.body;
  const key = `${req.user.id}-${threadId}`;
  threadMemory.delete(key);
  res.json({ success: true });
});

module.exports = router;
