"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import SnetchChatbot from "@/components/SnetchChatbot";

const LEADERS = [
  { rank: 1,  name: "AlgoMaster99",  score: 9840, solved: 542, country: "🇮🇳", streak: 180, badge: "🥇" },
  { rank: 2,  name: "ByteWizard",    score: 9620, solved: 518, country: "🇺🇸", streak: 145, badge: "🥈" },
  { rank: 3,  name: "CodeNinja_v2",  score: 9410, solved: 503, country: "🇨🇳", streak: 132, badge: "🥉" },
  { rank: 4,  name: "SyntaxSavant",  score: 8950, solved: 489, country: "🇩🇪", streak: 98,  badge: "" },
  { rank: 5,  name: "DataStructPro", score: 8720, solved: 476, country: "🇬🇧", streak: 87,  badge: "" },
  { rank: 6,  name: "GreedyGuru",    score: 8510, solved: 461, country: "🇯🇵", streak: 73,  badge: "" },
  { rank: 7,  name: "DPDragon",      score: 8340, solved: 447, country: "🇰🇷", streak: 65,  badge: "" },
  { rank: 8,  name: "GraphGhost",    score: 8180, solved: 430, country: "🇧🇷", streak: 54,  badge: "" },
  { rank: 9,  name: "Stack_Senpai",  score: 7990, solved: 418, country: "🇫🇷", streak: 48,  badge: "" },
  { rank: 10, name: "demo_user",     score: 0,    solved: 0,   country: "🇮🇳", streak: 0,   badge: "⭐", isYou: true },
];

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<"all" | "month" | "week">("all");

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">Leaderboard 🏆</h1>
          <p className="text-snetch-muted text-sm">Global ranking based on problems solved and contest scores</p>
        </div>

        {/* Period toggle */}
        <div className="flex gap-2 mb-8">
          {(["all","month","week"] as const).map((p) => (
            <button key={p} onClick={() => setPeriod(p)}
              className="px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all"
              style={{
                background: period === p ? "rgba(0,255,136,0.1)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${period === p ? "rgba(0,255,136,0.4)" : "#1e1e2e"}`,
                color: period === p ? "#00ff88" : "#8b8b9a",
              }}>
              {p === "all" ? "All Time" : p === "month" ? "This Month" : "This Week"}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
          {[LEADERS[1], LEADERS[0], LEADERS[2]].map((user, i) => {
            const heights = ["h-24", "h-32", "h-20"];
            const podiumColors = ["#c0c0c0", "#ffd700", "#cd7f32"];
            return (
              <div key={user.rank} className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-black"
                  style={{ background: `linear-gradient(135deg,${podiumColors[i]}44,${podiumColors[i]}22)`, border: `2px solid ${podiumColors[i]}` }}>
                  {user.name[0].toUpperCase()}
                </div>
                <p className="text-sm font-bold text-white text-center">{user.name}</p>
                <p className="text-xs text-snetch-muted">{user.score.toLocaleString()} pts</p>
                <div className={`w-full ${heights[i]} rounded-t-xl flex items-end justify-center pb-2`}
                  style={{ background: `linear-gradient(to top,${podiumColors[i]}22,${podiumColors[i]}08)`, border: `1px solid ${podiumColors[i]}33` }}>
                  <span className="text-2xl">{user.badge || `#${user.rank}`}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Table */}
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: "rgba(255,255,255,0.02)", borderBottom: "1px solid #1e1e2e" }}>
                <th className="text-left px-5 py-3 text-snetch-muted font-medium">Rank</th>
                <th className="text-left px-5 py-3 text-snetch-muted font-medium">User</th>
                <th className="text-right px-5 py-3 text-snetch-muted font-medium hidden sm:table-cell">Score</th>
                <th className="text-right px-5 py-3 text-snetch-muted font-medium hidden md:table-cell">Solved</th>
                <th className="text-right px-5 py-3 text-snetch-muted font-medium hidden lg:table-cell">Streak</th>
              </tr>
            </thead>
            <tbody>
              {LEADERS.map((u) => (
                <tr key={u.rank}
                  className="border-b transition-colors"
                  style={{
                    borderColor: "#1a1a28",
                    background: u.isYou ? "rgba(0,255,136,0.04)" : undefined,
                  }}>
                  <td className="px-5 py-4">
                    <span className={`font-bold font-mono text-lg ${
                      u.rank === 1 ? "rank-1" : u.rank === 2 ? "rank-2" : u.rank === 3 ? "rank-3" : "text-snetch-muted"
                    }`}>
                      {u.badge || `#${u.rank}`}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                        style={{ background: u.isYou ? "linear-gradient(135deg,#00ff88,#00d4ff)" : "rgba(255,255,255,0.08)", color: u.isYou ? "#0a0a0f" : "#e2e8f0" }}>
                        {u.name[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-semibold" style={{ color: u.isYou ? "#00ff88" : "#fff" }}>
                          {u.name} {u.isYou && <span className="text-xs">(You)</span>}
                        </p>
                        <p className="text-xs text-snetch-muted">{u.country}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right hidden sm:table-cell font-mono font-bold" style={{ color: "#00d4ff" }}>
                    {u.score.toLocaleString()}
                  </td>
                  <td className="px-5 py-4 text-right hidden md:table-cell text-snetch-muted">{u.solved}</td>
                  <td className="px-5 py-4 text-right hidden lg:table-cell">
                    <span style={{ color: "#fbbf24" }}>🔥 {u.streak}d</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <SnetchChatbot />
    </div>
  );
}
