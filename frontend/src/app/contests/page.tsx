"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import SnetchChatbot from "@/components/SnetchChatbot";
import toast from "react-hot-toast";

interface Contest {
  id: number;
  name: string;
  status: "live" | "upcoming" | "ended";
  start: string;
  end: string;
  participants: number;
  problems: number;
  rated: boolean;
  description: string;
  rank?: number;
  score?: number;
  problemList?: { id: number; title: string; difficulty: string; solved?: boolean; points: number }[];
  standings?: { rank: number; user: string; score: number; time: string; solved: number }[];
}

const CONTESTS: Contest[] = [
  {
    id: 1, name: "SnetchCode Weekly #42", status: "live",
    start: "2026-04-14T18:00:00", end: "2026-04-15T20:00:00",
    participants: 1248, problems: 4, rated: true,
    description: "4 problems · 2 hours · Rated",
    problemList: [
      { id: 101, title: "Array Partition Sum", difficulty: "easy", points: 100 },
      { id: 102, title: "Circular Queue Design", difficulty: "medium", points: 200 },
      { id: 103, title: "Graph Bridge Finder", difficulty: "medium", points: 300 },
      { id: 104, title: "Optimal BST Construction", difficulty: "hard", points: 400 },
    ],
  },
  {
    id: 2, name: "Biweekly Contest #21", status: "upcoming",
    start: "2026-04-16T14:00:00", end: "2026-04-16T16:30:00",
    participants: 432, problems: 4, rated: true,
    description: "4 problems · 2.5 hours · Rated",
    problemList: [
      { id: 201, title: "String Rotation Check", difficulty: "easy", points: 100 },
      { id: 202, title: "Matrix Island Count", difficulty: "medium", points: 200 },
      { id: 203, title: "LRU Cache Design", difficulty: "medium", points: 300 },
      { id: 204, title: "Minimum Window Substring", difficulty: "hard", points: 400 },
    ],
  },
  {
    id: 3, name: "April Grand Prix", status: "upcoming",
    start: "2026-04-20T10:00:00", end: "2026-04-20T13:00:00",
    participants: 98, problems: 6, rated: true,
    description: "6 problems · 3 hours · Grand Prix",
    problemList: [
      { id: 301, title: "Fibonacci Variants", difficulty: "easy", points: 100 },
      { id: 302, title: "Stack with Min", difficulty: "easy", points: 100 },
      { id: 303, title: "Binary Tree Paths", difficulty: "medium", points: 200 },
      { id: 304, title: "Trie Auto-Complete", difficulty: "medium", points: 300 },
      { id: 305, title: "Segment Tree Range", difficulty: "hard", points: 400 },
      { id: 306, title: "DP Knapsack Variant", difficulty: "hard", points: 500 },
    ],
  },
  {
    id: 4, name: "SnetchCode Weekly #41", status: "ended",
    start: "2026-04-07T18:00:00", end: "2026-04-07T20:00:00",
    participants: 1105, problems: 4, rated: true,
    rank: 256, score: 2100,
    description: "4 problems · 2 hours · Rated",
    problemList: [
      { id: 401, title: "Reverse Integer", difficulty: "easy", solved: true, points: 100 },
      { id: 402, title: "Zigzag Traversal", difficulty: "medium", solved: true, points: 200 },
      { id: 403, title: "Word Break II", difficulty: "medium", solved: true, points: 300 },
      { id: 404, title: "N-Queens Solver", difficulty: "hard", solved: false, points: 400 },
    ],
    standings: [
      { rank: 1, user: "algorithm_king", score: 4000, time: "01:12:34", solved: 4 },
      { rank: 2, user: "code_ninja_42", score: 3800, time: "01:25:18", solved: 4 },
      { rank: 3, user: "dp_master", score: 3600, time: "01:33:45", solved: 4 },
      { rank: 4, user: "graph_wizard", score: 3200, time: "01:40:22", solved: 3 },
      { rank: 5, user: "binary_search_pro", score: 3000, time: "01:45:10", solved: 3 },
      { rank: 256, user: "you", score: 2100, time: "01:58:42", solved: 3 },
    ],
  },
  {
    id: 5, name: "Biweekly Contest #20", status: "ended",
    start: "2026-04-02T14:00:00", end: "2026-04-02T16:30:00",
    participants: 987, problems: 4, rated: true,
    rank: 412, score: 1600,
    description: "4 problems · 2.5 hours",
    problemList: [
      { id: 501, title: "Valid Anagram", difficulty: "easy", solved: true, points: 100 },
      { id: 502, title: "Merge Intervals", difficulty: "medium", solved: true, points: 200 },
      { id: 503, title: "Course Schedule", difficulty: "medium", solved: false, points: 300 },
      { id: 504, title: "Alien Dictionary", difficulty: "hard", solved: false, points: 400 },
    ],
    standings: [
      { rank: 1, user: "speed_coder", score: 4000, time: "01:05:22", solved: 4 },
      { rank: 2, user: "algo_ace", score: 3900, time: "01:18:55", solved: 4 },
      { rank: 3, user: "tree_traverser", score: 3500, time: "01:28:10", solved: 4 },
      { rank: 412, user: "you", score: 1600, time: "02:10:30", solved: 2 },
    ],
  },
];

function Countdown({ endTime }: { endTime: string }) {
  const [remaining, setRemaining] = useState("");

  useEffect(() => {
    const update = () => {
      const diff = new Date(endTime).getTime() - Date.now();
      if (diff <= 0) { setRemaining("Ended"); return; }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setRemaining(`${h.toString().padStart(2,"0")}:${m.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [endTime]);

  return <span className="font-mono font-bold text-lg" style={{ color: "#00ff88" }}>{remaining}</span>;
}

const statusStyles: Record<string, { label: string; border: string; bg: string; color: string }> = {
  live:     { label: "● LIVE",   border: "rgba(0,255,136,0.4)", bg: "rgba(0,255,136,0.08)", color: "#00ff88" },
  upcoming: { label: "Upcoming", border: "#1e1e2e",              bg: "rgba(0,212,255,0.06)",  color: "#00d4ff" },
  ended:    { label: "Ended",    border: "#1e1e2e",              bg: "rgba(255,255,255,0.02)", color: "#8b8b9a" },
};

const diffColors: Record<string, string> = {
  easy: "#4ade80", medium: "#fbbf24", hard: "#f87171",
};

export default function ContestsPage() {
  const [tab, setTab] = useState<"all" | "upcoming" | "ended">("all");
  const [registered, setRegistered] = useState<Set<number>>(new Set());
  const [joined, setJoined] = useState<Set<number>>(new Set());
  const [viewingResults, setViewingResults] = useState<Contest | null>(null);
  const [resultsTab, setResultsTab] = useState<"problems" | "standings">("problems");

  const filtered = CONTESTS.filter(c => tab === "all" || c.status === tab || (tab === "upcoming" && c.status === "live"));

  const handleRegister = (contest: Contest) => {
    setRegistered(prev => {
      const next = new Set(prev);
      if (next.has(contest.id)) {
        next.delete(contest.id);
        toast.success(`Unregistered from ${contest.name}`);
      } else {
        next.add(contest.id);
        toast.success(`✅ Registered for ${contest.name}!`);
      }
      return next;
    });
  };

  const handleJoin = (contest: Contest) => {
    setJoined(prev => {
      const next = new Set(prev);
      next.add(contest.id);
      return next;
    });
    toast.success(`🚀 Joined ${contest.name}! Good luck!`);
  };

  const handleViewResults = (contest: Contest) => {
    setViewingResults(contest);
    setResultsTab("problems");
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">Contests ⚡</h1>
          <p className="text-snetch-muted text-sm">Compete live, climb the rankings, and win badges</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          {(["all","upcoming","ended"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className="px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all"
              style={{
                background: tab === t ? "rgba(168,85,247,0.1)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${tab === t ? "rgba(168,85,247,0.4)" : "#1e1e2e"}`,
                color: tab === t ? "#c084fc" : "#8b8b9a",
              }}>
              {t === "all" ? "All Contests" : t === "upcoming" ? "Upcoming" : "Past"}
            </button>
          ))}
        </div>

        {/* Contest Cards */}
        <div className="flex flex-col gap-4">
          {filtered.map((c) => {
            const style = statusStyles[c.status];
            const isRegistered = registered.has(c.id);
            const isJoined = joined.has(c.id);
            return (
              <div key={c.id} className="card p-6 transition-all hover:scale-[1.005]"
                style={{ border: `1px solid ${style.border}`, background: style.bg }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-white text-xl">{c.name}</h3>
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                        style={{ color: style.color, background: `${style.color}18`, border: `1px solid ${style.color}44` }}>
                        {style.label}
                      </span>
                      {c.rated && <span className="badge-tag">Rated</span>}
                      {isRegistered && c.status === "upcoming" && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ color: "#4ade80", background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)" }}>
                          ✓ Registered
                        </span>
                      )}
                      {isJoined && c.status === "live" && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ color: "#4ade80", background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.2)" }}>
                          ✓ Joined
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-snetch-muted mb-3">{c.description}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-snetch-muted">
                      <span>👥 {c.participants.toLocaleString()} registered</span>
                      <span>📋 {c.problems} problems</span>
                      <span>📅 {new Date(c.start).toLocaleDateString("en-IN", { day:"numeric", month:"short", hour:"2-digit", minute:"2-digit" })}</span>
                    </div>

                    {/* Show problem list when joined */}
                    {isJoined && c.status === "live" && c.problemList && (
                      <div className="mt-4 p-4 rounded-xl" style={{ background: "rgba(0,0,0,0.3)", border: "1px solid #1e1e2e" }}>
                        <p className="text-xs font-bold text-white mb-3">Contest Problems</p>
                        <div className="space-y-2">
                          {c.problemList.map((p, i) => (
                            <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-all cursor-pointer"
                              onClick={() => toast.success(`Opening problem: ${p.title}`)}>
                              <span className="text-xs font-mono text-snetch-muted w-6">Q{i + 1}</span>
                              <span className="text-sm text-white flex-1">{p.title}</span>
                              <span className="text-xs font-semibold" style={{ color: diffColors[p.difficulty] }}>
                                {p.difficulty.charAt(0).toUpperCase() + p.difficulty.slice(1)}
                              </span>
                              <span className="text-xs text-snetch-muted">{p.points} pts</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    {c.status === "live" && (
                      <div className="text-center">
                        <p className="text-xs text-snetch-muted mb-1">Time Left</p>
                        <Countdown endTime={c.end} />
                      </div>
                    )}
                    {c.status === "ended" && c.rank && (
                      <div className="text-right">
                        <p className="text-xs text-snetch-muted">Your rank</p>
                        <p className="font-bold text-xl" style={{ color: "#a855f7" }}>#{c.rank}</p>
                        <p className="text-xs text-snetch-muted">{c.score} pts</p>
                      </div>
                    )}
                    {c.status === "live" && !isJoined && (
                      <button onClick={() => handleJoin(c)} className="btn-primary">
                        🚀 Join Now
                      </button>
                    )}
                    {c.status === "live" && isJoined && (
                      <button className="btn-ghost text-sm" style={{ color: "#4ade80", borderColor: "rgba(74,222,128,0.3)" }}>
                        ✅ In Contest
                      </button>
                    )}
                    {c.status === "upcoming" && (
                      <button onClick={() => handleRegister(c)}
                        className={isRegistered ? "btn-ghost" : "btn-outline"}
                        style={isRegistered ? { color: "#f87171", borderColor: "rgba(248,113,113,0.3)" } : {}}>
                        {isRegistered ? "✕ Unregister" : "📅 Register"}
                      </button>
                    )}
                    {c.status === "ended" && (
                      <button onClick={() => handleViewResults(c)} className="btn-ghost text-sm">
                        📊 View Results
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Contest Performance Summary */}
        <div className="card p-6 mt-8">
          <h3 className="font-bold text-white mb-4">Your Contest Performance</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Contests",    value: "12",   color: "#00ff88" },
              { label: "Best Rank",   value: "#256", color: "#fbbf24" },
              { label: "Rating",      value: "1847", color: "#a855f7" },
              { label: "Top %",       value: "8%",   color: "#00d4ff" },
            ].map((s) => (
              <div key={s.label} className="text-center p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid #1e1e2e" }}>
                <p className="text-2xl font-black mb-1" style={{ color: s.color }}>{s.value}</p>
                <p className="text-xs text-snetch-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════════════
            RESULTS MODAL — Past Contest Details
           ══════════════════════════════════════════════════ */}
        {viewingResults && (
          <div style={{
            position: "fixed", inset: 0, zIndex: 100,
            background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            animation: "fadeIn 0.2s ease-out",
          }} onClick={() => setViewingResults(null)}>
            <div className="card" style={{
              width: "90%", maxWidth: 720, maxHeight: "85vh",
              overflow: "hidden", display: "flex", flexDirection: "column",
              animation: "slideUp 0.3s ease-out",
              border: "1px solid rgba(168,85,247,0.3)",
            }} onClick={e => e.stopPropagation()}>
              {/* Modal Header */}
              <div className="p-5 border-b" style={{ borderColor: "#1e1e2e", background: "rgba(168,85,247,0.04)" }}>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold text-white">{viewingResults.name}</h2>
                  <button onClick={() => setViewingResults(null)} className="text-snetch-muted hover:text-white text-lg">✕</button>
                </div>
                <div className="flex gap-4 text-xs text-snetch-muted">
                  <span>📅 {new Date(viewingResults.start).toLocaleDateString("en-IN", { day:"numeric", month:"long", year:"numeric" })}</span>
                  <span>👥 {viewingResults.participants.toLocaleString()} participants</span>
                  {viewingResults.rank && (
                    <span style={{ color: "#a855f7" }}>🏆 Your Rank: #{viewingResults.rank}</span>
                  )}
                  {viewingResults.score && (
                    <span style={{ color: "#fbbf24" }}>⭐ Score: {viewingResults.score} pts</span>
                  )}
                </div>

                {/* Results Tabs */}
                <div className="flex gap-2 mt-4">
                  {(["problems", "standings"] as const).map(t => (
                    <button key={t} onClick={() => setResultsTab(t)}
                      className="px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-all"
                      style={{
                        background: resultsTab === t ? "rgba(168,85,247,0.15)" : "rgba(255,255,255,0.04)",
                        border: `1px solid ${resultsTab === t ? "rgba(168,85,247,0.4)" : "#1e1e2e"}`,
                        color: resultsTab === t ? "#c084fc" : "#8b8b9a",
                      }}>
                      {t === "problems" ? "📋 Problems" : "🏆 Standings"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-5 overflow-y-auto flex-1">
                {resultsTab === "problems" && viewingResults.problemList && (
                  <div className="space-y-3">
                    {viewingResults.problemList.map((p, i) => (
                      <div key={p.id} className="flex items-center gap-4 p-4 rounded-xl transition-all" style={{
                        background: p.solved ? "rgba(74,222,128,0.04)" : "rgba(248,113,113,0.04)",
                        border: `1px solid ${p.solved ? "rgba(74,222,128,0.15)" : "rgba(248,113,113,0.1)"}`,
                      }}>
                        <span className="text-lg">{p.solved ? "✅" : "❌"}</span>
                        <span className="text-sm font-mono text-snetch-muted w-8">Q{i + 1}</span>
                        <span className="text-sm font-medium text-white flex-1">{p.title}</span>
                        <span className={`badge-${p.difficulty}`}>
                          {p.difficulty.charAt(0).toUpperCase() + p.difficulty.slice(1)}
                        </span>
                        <span className="text-sm font-mono" style={{ color: p.solved ? "#4ade80" : "#f87171" }}>
                          {p.solved ? `+${p.points}` : "0"} pts
                        </span>
                      </div>
                    ))}

                    {/* Score Summary */}
                    <div className="mt-4 p-4 rounded-xl text-center" style={{ background: "rgba(168,85,247,0.06)", border: "1px solid rgba(168,85,247,0.2)" }}>
                      <p className="text-xs text-snetch-muted mb-1">Total Score</p>
                      <p className="text-3xl font-black" style={{ color: "#a855f7" }}>{viewingResults.score} pts</p>
                      <p className="text-xs text-snetch-muted mt-1">
                        {viewingResults.problemList.filter(p => p.solved).length}/{viewingResults.problemList.length} problems solved
                      </p>
                    </div>
                  </div>
                )}

                {resultsTab === "standings" && viewingResults.standings && (
                  <div>
                    <div className="grid grid-cols-12 gap-2 text-xs font-bold text-snetch-muted py-2 px-3 mb-2" style={{ borderBottom: "1px solid #1e1e2e" }}>
                      <span className="col-span-2">Rank</span>
                      <span className="col-span-4">User</span>
                      <span className="col-span-2 text-right">Score</span>
                      <span className="col-span-2 text-right">Solved</span>
                      <span className="col-span-2 text-right">Time</span>
                    </div>
                    {viewingResults.standings.map((s) => {
                      const isYou = s.user === "you";
                      const rankColors: Record<number, string> = { 1: "#ffd700", 2: "#c0c0c0", 3: "#cd7f32" };
                      return (
                        <div key={s.rank} className="grid grid-cols-12 gap-2 text-sm py-2.5 px-3 rounded-lg mb-1 transition-all" style={{
                          background: isYou ? "rgba(168,85,247,0.08)" : "transparent",
                          border: isYou ? "1px solid rgba(168,85,247,0.25)" : "1px solid transparent",
                        }}>
                          <span className="col-span-2 font-bold" style={{ color: rankColors[s.rank] || (isYou ? "#a855f7" : "#e2e8f0") }}>
                            {s.rank <= 3 ? ["🥇","🥈","🥉"][s.rank - 1] : `#${s.rank}`}
                          </span>
                          <span className="col-span-4 font-medium" style={{ color: isYou ? "#a855f7" : "#e2e8f0" }}>
                            {isYou ? "You" : s.user}
                          </span>
                          <span className="col-span-2 text-right font-mono" style={{ color: "#fbbf24" }}>{s.score}</span>
                          <span className="col-span-2 text-right font-mono" style={{ color: "#4ade80" }}>{s.solved}/{viewingResults.problems}</span>
                          <span className="col-span-2 text-right font-mono text-snetch-muted">{s.time}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
      <SnetchChatbot />
    </div>
  );
}
