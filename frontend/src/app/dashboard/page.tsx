"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import SnetchChatbot from "@/components/SnetchChatbot";
import { RadialBarChart, RadialBar, ResponsiveContainer, Tooltip } from "recharts";
import {
  PROBLEMS, PROBLEM_COUNTS,
  getDailyProblem, getSolvedSet, getSolvedByDifficulty, getBadges,
} from "@/lib/problems";

const CALENDAR = Array.from({ length: 52 * 7 }, (_, i) => ({
  day: i, count: 0,
}));

function ContributionCalendar() {
  const weeks = Array.from({ length: 52 }, (_, w) => CALENDAR.slice(w * 7, w * 7 + 7));
  return (
    <div className="overflow-x-auto">
      <div className="flex gap-1 min-w-max">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day, di) => (
              <div
                key={di}
                title={`${day.count} submissions`}
                style={{
                  width: 12, height: 12, borderRadius: 2,
                  background: day.count === 0 ? "#1e1e2e"
                    : day.count === 1 ? "#00ff8833"
                    : day.count === 2 ? "#00ff8866"
                    : day.count === 3 ? "#00ff8899"
                    : "#00ff88",
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const statusConfig: Record<string, { label: string; color: string }> = {
  accepted: { label: "Accepted",   color: "#4ade80" },
  wrong:    { label: "Wrong Ans",  color: "#f87171" },
  tle:      { label: "TLE",        color: "#fbbf24" },
  error:    { label: "Error",      color: "#f97316" },
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"submissions" | "stats">("stats");
  const [solved, setSolved] = useState<Set<number>>(new Set());

  useEffect(() => {
    setSolved(getSolvedSet());
  }, []);

  const solvedCount = solved.size;
  const solvedByDiff = useMemo(() => {
    let easy = 0, medium = 0, hard = 0;
    for (const id of solved) {
      const p = PROBLEMS.find(x => x.id === id);
      if (p?.difficulty === "easy") easy++;
      else if (p?.difficulty === "medium") medium++;
      else if (p?.difficulty === "hard") hard++;
    }
    return { easy, medium, hard };
  }, [solved]);

  const daily = useMemo(() => getDailyProblem(), []);
  const badges = useMemo(() => getBadges(), [solved]);
  const earnedBadges = badges.filter(b => b.earned);

  const radialData = [
    { name: "Hard",   value: solvedByDiff.hard,   fill: "#f87171" },
    { name: "Medium", value: solvedByDiff.medium,  fill: "#fbbf24" },
    { name: "Easy",   value: solvedByDiff.easy,   fill: "#4ade80" },
  ];

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">Dashboard</h1>
            <p className="text-snetch-muted text-sm">Track your progress and performance</p>
          </div>
        </div>

        {/* ── Daily Challenge Card ── */}
        <div className="card p-5 mb-6" style={{ border: "1px solid rgba(0,255,136,0.2)", background: "linear-gradient(135deg, rgba(0,255,136,0.05), rgba(168,85,247,0.03))" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: "linear-gradient(135deg,#00ff88,#00d4ff)", color: "#0a0a0f" }}>
                📅
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(0,255,136,0.15)", color: "#00ff88", border: "1px solid rgba(0,255,136,0.3)" }}>
                    🔥 Daily Challenge
                  </span>
                  <span className={`badge-${daily.difficulty}`}>
                    {daily.difficulty.charAt(0).toUpperCase() + daily.difficulty.slice(1)}
                  </span>
                  {solved.has(daily.id) && <span className="text-sm" style={{ color: "#4ade80" }}>✓ Completed</span>}
                </div>
                <Link href={`/problems/${daily.id}`} className="font-bold text-white hover:text-snetch-green transition-colors text-xl">
                  {daily.id}. {daily.title}
                </Link>
                <div className="flex gap-2 mt-1">
                  {daily.tags.map(t => <span key={t} className="badge-tag">{t}</span>)}
                </div>
              </div>
            </div>
            <Link href={`/problems/${daily.id}`} className="btn-primary hidden sm:flex">
              {solved.has(daily.id) ? "View Solution" : "Solve Now →"}
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Solved",    value: `${solvedCount}`, sub: `/ ${PROBLEM_COUNTS.total.toLocaleString()} problems`, color: "#00ff88", icon: "📋" },
            { label: "Current Streak",  value: "0",              sub: "days",              color: "#fbbf24", icon: "🔥" },
            { label: "Badges Earned",   value: `${earnedBadges.length}`, sub: `/ ${badges.length} total`, color: "#a855f7", icon: "🏅" },
            { label: "Contests Joined", value: "0",              sub: "join one!",         color: "#00d4ff", icon: "⚡" },
          ].map((s) => (
            <div key={s.label} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{s.icon}</span>
                <span className="text-xs text-snetch-muted">{s.sub}</span>
              </div>
              <p className="text-3xl font-black mb-1" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-snetch-muted">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">
          {/* Solved Radial */}
          <div className="card p-5">
            <h3 className="font-bold text-white mb-4">Problems Solved</h3>
            <div className="flex items-center gap-4">
              <div className="relative w-32 h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart cx="50%" cy="50%" innerRadius="55%" outerRadius="100%"
                    data={radialData} startAngle={90} endAngle={-270}>
                    <RadialBar dataKey="value" cornerRadius={4} />
                    <Tooltip
                      contentStyle={{ background: "#111118", border: "1px solid #1e1e2e", borderRadius: 8 }}
                      itemStyle={{ color: "#e2e8f0" }}
                    />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-2xl font-black text-white">{solvedCount}</p>
                  <p className="text-xs text-snetch-muted">solved</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                {[
                  { label: "Easy",   solved: solvedByDiff.easy,   total: PROBLEM_COUNTS.easy,   color: "#4ade80" },
                  { label: "Medium", solved: solvedByDiff.medium,  total: PROBLEM_COUNTS.medium,  color: "#fbbf24" },
                  { label: "Hard",   solved: solvedByDiff.hard,   total: PROBLEM_COUNTS.hard,   color: "#f87171" },
                ].map((d) => (
                  <div key={d.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span style={{ color: d.color }}>{d.label}</span>
                      <span className="text-snetch-muted">{d.solved}/{d.total}</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: "#1e1e2e" }}>
                      <div className="h-full rounded-full transition-all"
                        style={{ width: `${d.total > 0 ? (d.solved / d.total) * 100 : 0}%`, background: d.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Language Distribution */}
          <div className="card p-5">
            <h3 className="font-bold text-white mb-4">Languages Used</h3>
            <div className="space-y-3">
              {[
                { lang: "Python",     count: 0, pct: 0, color: "#3b82f6" },
                { lang: "C++",        count: 0, pct: 0, color: "#f59e0b" },
                { lang: "Java",       count: 0, pct: 0, color: "#ef4444" },
                { lang: "JavaScript", count: 0, pct: 0, color: "#10b981" },
              ].map((l) => (
                <div key={l.lang}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-white">{l.lang}</span>
                    <span className="text-snetch-muted">{l.count} ({l.pct}%)</span>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: "#1e1e2e" }}>
                    <div className="h-full rounded-full"
                      style={{ width: `${l.pct}%`, background: l.color }} />
                  </div>
                </div>
              ))}
              <p className="text-xs text-snetch-muted mt-2 italic">Start solving to see your language stats!</p>
            </div>
          </div>

          {/* Skill Areas */}
          <div className="card p-5">
            <h3 className="font-bold text-white mb-4">Skill Areas</h3>
            <div className="space-y-2.5">
              {[
                { area: "Arrays & Strings", score: 0, color: "#00ff88" },
                { area: "Dynamic Programming", score: 0, color: "#a855f7" },
                { area: "Graphs & Trees", score: 0, color: "#00d4ff" },
                { area: "Binary Search", score: 0, color: "#fbbf24" },
                { area: "Backtracking", score: 0, color: "#f87171" },
                { area: "Greedy",       score: 0, color: "#10b981" },
              ].map((s) => (
                <div key={s.area}>
                  <div className="flex justify-between text-xs mb-1">
                    <span style={{ color: "#c4c4d0" }}>{s.area}</span>
                    <span style={{ color: s.color }}>{s.score}%</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "#1e1e2e" }}>
                    <div className="h-full rounded-full"
                      style={{ width: `${s.score}%`, background: s.color }} />
                  </div>
                </div>
              ))}
              <p className="text-xs text-snetch-muted mt-2 italic">Solve problems to build your skills!</p>
            </div>
          </div>
        </div>

        {/* ── Badges Section ── */}
        <div className="card p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-white text-lg">🏅 Badges</h3>
            <span className="text-xs text-snetch-muted">{earnedBadges.length}/{badges.length} earned</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {badges.map(b => (
              <div key={b.id} className="p-3 rounded-xl text-center transition-all hover:scale-105"
                style={{
                  background: b.earned ? `${b.color}08` : "rgba(255,255,255,0.02)",
                  border: `1px solid ${b.earned ? `${b.color}30` : "#1e1e2e"}`,
                  opacity: b.earned ? 1 : 0.4,
                }}>
                <div className="text-3xl mb-2" style={{ filter: b.earned ? "none" : "grayscale(1)" }}>
                  {b.icon}
                </div>
                <p className="text-xs font-bold mb-0.5" style={{ color: b.earned ? b.color : "#8b8b9a" }}>
                  {b.name}
                </p>
                <p className="text-xs text-snetch-muted" style={{ fontSize: "0.65rem" }}>
                  {b.requirement}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contribution Calendar */}
        <div className="card p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-white">Activity — Last 12 Months</h3>
            <div className="flex items-center gap-2 text-xs text-snetch-muted">
              <span>Less</span>
              {["#1e1e2e","#00ff8833","#00ff8866","#00ff8899","#00ff88"].map((c, i) => (
                <div key={i} className="w-3 h-3 rounded-sm" style={{ background: c }} />
              ))}
              <span>More</span>
            </div>
          </div>
          <ContributionCalendar />
          <p className="text-xs text-snetch-muted mt-3 italic">Start solving daily to fill up your activity chart!</p>
        </div>

        {/* Recent Submissions */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "#1e1e2e" }}>
            <h3 className="font-bold text-white">Recent Submissions</h3>
            <a href="/problems" className="text-xs" style={{ color: "#00ff88" }}>Solve problems →</a>
          </div>
          <div className="px-5 py-12 text-center">
            <p className="text-4xl mb-3">📝</p>
            <p className="text-snetch-muted text-sm">No submissions yet</p>
            <p className="text-snetch-muted text-xs mt-1">Go solve some problems to see your submissions here!</p>
            <Link href="/problems" className="btn-primary inline-flex mt-4 text-sm">
              Start Solving →
            </Link>
          </div>
        </div>
      </main>
      <SnetchChatbot />
    </div>
  );
}
