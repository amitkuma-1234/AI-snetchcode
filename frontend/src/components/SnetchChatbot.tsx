"use client";
import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "bot";
  content: string;
  time: string;
}

const initialMsg: Message = {
  role: "bot",
  content: "👋 Hi! I'm **S.N.E.T.C.H** — your Smart Neural Engine for Technical Coding Help.\n\nI can help you with:\n• 🧠 Problem explanations\n• 💡 Hint generation\n• 🔍 Code review\n• 📚 Algorithm concepts\n\nWhat would you like help with today?",
  time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
};

/* ── Built-in offline AI responses ── */
const OFFLINE_RESPONSES: Record<string, string> = {
  "explain": "📖 **Problem Explanation**\n\nLet me break this down:\n\n1. **Read the problem statement carefully** — identify what input you receive and what output is expected.\n2. **Look at the examples** — trace through them manually to understand the pattern.\n3. **Identify the constraints** — they often hint at the expected time complexity.\n4. **Think about edge cases** — empty arrays, single elements, negative numbers, etc.\n\n💡 Try to explain the problem in your own words before coding!",
  "hint": "💡 **Here's a hint:**\n\n1. Think about what data structure would help you solve this efficiently.\n2. For **O(n)** solutions, consider using a **Hash Map** for constant-time lookups.\n3. For **sorted data**, think **Binary Search** or **Two Pointers**.\n4. For **optimization** problems, consider **Dynamic Programming**.\n5. For **connected components**, think **BFS/DFS** or **Union-Find**.\n\n🎯 Start with a brute force approach, then optimize!",
  "review": "🔍 **Code Review Tips:**\n\n1. ✅ Does your function handle **edge cases**? (empty input, single element, etc.)\n2. ✅ Are you using the right **data structure**?\n3. ✅ Check your **loop bounds** — off-by-one errors are common!\n4. ✅ Are you **returning** the correct type? (array vs number vs string)\n5. ✅ What's your **time complexity**? Can it be improved?\n\n💪 Keep iterating — every submission teaches you something!",
  "array": "📚 **Array Tips:**\n\n• **Two pointers**: Great for sorted arrays or finding pairs\n• **Sliding window**: Perfect for contiguous subarrays\n• **Hash map**: O(1) lookups for finding complements\n• **Prefix sum**: Efficient for range sum queries\n• **Sort first**: Sometimes sorting simplifies the problem\n\n🎯 Most array problems can be solved in O(n) or O(n log n)!",
  "dp": "📚 **Dynamic Programming Guide:**\n\n1. **Identify overlapping subproblems** — Can you break it into smaller problems?\n2. **Define the state** — What does dp[i] represent?\n3. **Find the recurrence** — How do states relate to each other?\n4. **Set base cases** — What are the simplest cases?\n5. **Choose direction** — Top-down (memoization) or bottom-up (tabulation)?\n\n🧠 Common patterns: Fibonacci, Knapsack, LCS, LIS, Grid paths",
  "tree": "📚 **Tree Traversal Guide:**\n\n• **Preorder** (Root → Left → Right): Good for copying a tree\n• **Inorder** (Left → Root → Right): Gives sorted order in BST\n• **Postorder** (Left → Right → Root): Good for deletion\n• **Level-order** (BFS): Use a queue, good for level-based problems\n\n💡 Recursive solutions are natural for trees. Think: what should each node return?",
  "graph": "📚 **Graph Algorithms:**\n\n• **BFS**: Shortest path in unweighted graphs\n• **DFS**: Exploring all paths, cycle detection\n• **Dijkstra**: Shortest path in weighted graphs\n• **Topological Sort**: For directed acyclic graphs (dependencies)\n• **Union-Find**: Connected components, cycle detection\n\n🎯 Always start by building an adjacency list!",
  "string": "📚 **String Tips:**\n\n• **Sliding window**: For substring problems\n• **Two pointers**: For palindrome checks\n• **Hash map**: For anagram/frequency problems\n• **Trie**: For prefix-based searches\n• **KMP/Rabin-Karp**: For pattern matching\n\n💡 Remember: strings are immutable in most languages — use StringBuilder/list for modifications!",
  "time": "📚 **Time Complexity Guide:**\n\n• **O(1)**: Hash map lookup, array access\n• **O(log n)**: Binary search\n• **O(n)**: Single pass through array\n• **O(n log n)**: Sorting (merge sort, quicksort)\n• **O(n²)**: Nested loops\n• **O(2ⁿ)**: Recursive subsets\n• **O(n!)**: Permutations\n\n🎯 Constraints hint at expected complexity:\n• n ≤ 10⁴ → O(n²) is fine\n• n ≤ 10⁵ → Need O(n log n)\n• n ≤ 10⁶ → Need O(n)",
  "stuck": "🤔 **Feeling stuck? Try this:**\n\n1. **Re-read the problem** — you might have missed something\n2. **Work through examples by hand** — trace the logic step by step\n3. **Think of similar problems** — most problems follow known patterns\n4. **Start with brute force** — correctness first, optimize later\n5. **Draw it out** — diagrams help for trees, graphs, and matrices\n6. **Take a break** — sometimes a fresh perspective helps!\n\n💪 Every problem you struggle with makes you stronger!",
  "two sum": "💡 **Two Sum Approach:**\n\n1. Use a **Hash Map** to store {value: index}\n2. For each number, check if `target - num` exists in the map\n3. If yes, return both indices!\n4. If not, add the current number to the map\n\n⏱ Time: O(n) | 💾 Space: O(n)\n\n```javascript\nvar twoSum = function(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const complement = target - nums[i];\n        if (map.has(complement)) {\n            return [map.get(complement), i];\n        }\n        map.set(nums[i], i);\n    }\n};\n```",
};

function getOfflineResponse(message: string): string {
  const lower = message.toLowerCase();

  // Check keyword matches
  if (lower.includes("explain") || lower.includes("what is") || lower.includes("describe"))
    return OFFLINE_RESPONSES["explain"]!;
  if (lower.includes("hint") || lower.includes("help") || lower.includes("clue"))
    return OFFLINE_RESPONSES["hint"]!;
  if (lower.includes("review") || lower.includes("check") || lower.includes("wrong") || lower.includes("debug"))
    return OFFLINE_RESPONSES["review"]!;
  if (lower.includes("two sum"))
    return OFFLINE_RESPONSES["two sum"]!;
  if (lower.includes("array") || lower.includes("subarray"))
    return OFFLINE_RESPONSES["array"]!;
  if (lower.includes("dp") || lower.includes("dynamic programming"))
    return OFFLINE_RESPONSES["dp"]!;
  if (lower.includes("tree") || lower.includes("binary tree") || lower.includes("bst"))
    return OFFLINE_RESPONSES["tree"]!;
  if (lower.includes("graph") || lower.includes("bfs") || lower.includes("dfs"))
    return OFFLINE_RESPONSES["graph"]!;
  if (lower.includes("string") || lower.includes("substring") || lower.includes("palindrome"))
    return OFFLINE_RESPONSES["string"]!;
  if (lower.includes("time") || lower.includes("complexity") || lower.includes("big o"))
    return OFFLINE_RESPONSES["time"]!;
  if (lower.includes("stuck") || lower.includes("can't") || lower.includes("don't know"))
    return OFFLINE_RESPONSES["stuck"]!;
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey"))
    return "👋 Hey there! How can I help you today?\n\nTry asking me to:\n• Explain a problem\n• Give you a hint\n• Review your code\n• Explain an algorithm\n\n💡 I'm here to help you level up!";

  // Default fallback
  return `🧠 **Great question!**\n\nHere are some general tips:\n\n1. **Break the problem into smaller parts** — solve each part separately\n2. **Think about the data structures** — the right structure makes the problem easier\n3. **Write pseudocode first** — plan before you code\n4. **Test with examples** — verify your logic manually\n\n💡 Try asking me about specific topics like "arrays", "dp", "trees", "graphs", or say "I'm stuck" for more guidance!`;
}

export default function SnetchChatbot() {
  const [open, setOpen]       = useState(false);
  const [messages, setMessages] = useState<Message[]>([initialMsg]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = {
      role: "user",
      content: text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch("/api/chat", {
        method: "POST",
        headers,
        body: JSON.stringify({ message: text }),
        signal: AbortSignal.timeout(10000),
      });
      const data = await res.json();

      // Check if the response is an error/unavailable message
      const reply = data.reply || "";
      const isError = reply.includes("temporarily unavailable") ||
                      reply.includes("HUGGINGFACE_API_TOKEN") ||
                      reply.includes("trouble connecting") ||
                      reply.includes("model is loading");

      if (isError) {
        // Use offline response instead
        throw new Error("API unavailable");
      }

      const botMsg: Message = {
        role: "bot",
        content: reply || "Sorry, I couldn't process that. Please try again.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      // Use built-in offline AI responses
      await new Promise(r => setTimeout(r, 500 + Math.random() * 500));
      const offlineReply = getOfflineResponse(text);
      const botMsg: Message = {
        role: "bot",
        content: offlineReply,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const renderContent = (text: string) =>
    text.split("\n").map((line, i) => <p key={i} className="mb-0.5 leading-relaxed">{line}</p>);

  return (
    <>
      {/* Chat Window */}
      {open && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-base font-bold animate-glow-pulse"
                style={{ background: "linear-gradient(135deg,#00ff88,#00d4ff)", color: "#0a0a0f" }}>
                S
              </div>
              <div>
                <p className="font-bold text-sm gradient-text">S.N.E.T.C.H</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-snetch-green inline-block"
                    style={{ boxShadow: "0 0 6px #00ff88", animation: "glowPulse 2s infinite" }} />
                  <span className="text-xs text-snetch-muted">AI Online</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMessages([initialMsg])}
                className="w-7 h-7 rounded-md flex items-center justify-center text-snetch-muted hover:text-white hover:bg-white/5 transition-all text-xs"
                title="Clear chat"
              >🗑️</button>
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-md flex items-center justify-center text-snetch-muted hover:text-white hover:bg-white/5 transition-all"
              >✕</button>
            </div>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={msg.role === "user" ? "msg-user" : "msg-bot"}>
                {msg.role === "bot" && (
                  <p className="text-xs font-bold mb-1" style={{ color: "#00ff88" }}>S.N.E.T.C.H</p>
                )}
                <div>{renderContent(msg.content)}</div>
                <p className="text-xs mt-1 opacity-50">{msg.time}</p>
              </div>
            ))}
            {loading && (
              <div className="msg-bot">
                <p className="text-xs font-bold mb-1" style={{ color: "#00ff88" }}>S.N.E.T.C.H</p>
                <div className="flex gap-1 items-center py-1">
                  <span className="w-2 h-2 rounded-full bg-snetch-green animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 rounded-full bg-snetch-green animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 rounded-full bg-snetch-green animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick prompts */}
          <div className="px-3 pb-1 flex gap-2 flex-wrap">
            {["Explain this problem", "Give me a hint", "Review my code", "I'm stuck"].map((q) => (
              <button
                key={q}
                onClick={() => { setInput(q); }}
                className="text-xs px-2.5 py-1 rounded-full border transition-all hover:bg-white/5"
                style={{ borderColor: "rgba(0,255,136,0.2)", color: "#00ff88" }}
              >{q}</button>
            ))}
          </div>

          {/* Input */}
          <div className="chatbot-input-area">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              rows={1}
              placeholder="Ask S.N.E.T.C.H anything..."
              className="input-snetch resize-none text-sm"
              style={{ minHeight: "40px", maxHeight: "100px" }}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              className="btn-primary px-3 flex-shrink-0"
              style={{ opacity: !input.trim() || loading ? 0.5 : 1 }}
            >
              ➤
            </button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        id="snetch-chatbot-btn"
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold z-50 transition-all hover:scale-110"
        style={{
          background: open
            ? "rgba(17,17,24,0.95)"
            : "linear-gradient(135deg,#00ff88,#00d4ff)",
          color: open ? "#00ff88" : "#0a0a0f",
          border: open ? "1px solid rgba(0,255,136,0.4)" : "none",
          boxShadow: "0 0 30px rgba(0,255,136,0.3)",
        }}
        title="S.N.E.T.C.H AI Assistant"
      >
        {open ? "✕" : "S"}
      </button>
    </>
  );
}
