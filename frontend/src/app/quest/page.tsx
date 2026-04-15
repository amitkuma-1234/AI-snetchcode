"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { ADVENTURES, getQuestProgress, getAdventureProgress } from "@/lib/questData";
import { getSolvedSet } from "@/lib/problems";

export default function QuestPage() {
  const [solved, setSolved] = useState<Set<number>>(new Set());
  const [progress, setProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    setSolved(getSolvedSet());
    const p: Record<string, number> = {};
    ADVENTURES.forEach(a => { p[a.id] = getAdventureProgress(a.id); });
    setProgress(p);
  }, []);

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">⚔️</span>
            <h1 className="text-3xl font-black text-white">SnetchCode Quest</h1>
            <span className="text-xs px-2 py-1 rounded-full font-bold" style={{ background: "rgba(0,255,136,0.15)", color: "#00ff88", border: "1px solid rgba(0,255,136,0.3)" }}>
              NEW
            </span>
          </div>
          <p className="text-snetch-muted text-sm">
            Embark on coding adventures! Solve problems, defeat bosses, earn XP and climb the ranks.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Adventures", value: ADVENTURES.length, icon: "🗺️", color: "#00ff88" },
            { label: "Total Levels", value: ADVENTURES.reduce((s, a) => s + a.levels.length, 0), icon: "⭐", color: "#fbbf24" },
            { label: "Completed", value: Object.values(progress).filter(p => p === 100).length, icon: "🏆", color: "#a855f7" },
            { label: "Total XP Available", value: ADVENTURES.reduce((s, a) => s + a.totalXP, 0), icon: "⚡", color: "#00d4ff" },
          ].map((s, i) => (
            <div key={i} className="card p-5 text-center">
              <span className="text-2xl">{s.icon}</span>
              <p className="text-2xl font-black mt-1" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-snetch-muted">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Adventure Cards */}
        <h2 className="text-xl font-bold text-white mb-4">Choose Your Adventure</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ADVENTURES.map((adventure) => {
            const prog = progress[adventure.id] || 0;
            const questProg = getQuestProgress();
            const completedLevels = questProg[adventure.id]?.size || 0;
            const solvedCount = adventure.levels.filter(l => solved.has(l.problemId)).length;

            return (
              <Link key={adventure.id} href={`/quest/${adventure.id}`}
                className="card p-6 hover:scale-[1.02] transition-all duration-300 cursor-pointer group relative overflow-hidden">
                {/* Background gradient overlay */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
                  style={{ background: adventure.gradient }} />
                
                <div className="relative z-10">
                  {/* Icon and title */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
                      style={{ background: adventure.gradient }}>
                      {adventure.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-snetch-green transition-colors">{adventure.name}</h3>
                      <p className="text-xs text-snetch-muted">{adventure.levels.length} levels • {adventure.totalXP} XP</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-snetch-muted mb-4 leading-relaxed">{adventure.description}</p>

                  {/* Progress */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-snetch-muted">Progress</span>
                      <span style={{ color: "#00ff88" }}>{solvedCount}/{adventure.levels.length}</span>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: "#1e1e2e" }}>
                      <div className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${(solvedCount / adventure.levels.length) * 100}%`, background: adventure.gradient }} />
                    </div>
                  </div>

                  {/* Boss indicators */}
                  <div className="flex gap-2 flex-wrap">
                    {adventure.levels.map((level) => (
                      <div key={level.id}
                        className="w-6 h-6 rounded-md flex items-center justify-center text-xs transition-all"
                        style={{
                          background: solved.has(level.problemId)
                            ? "rgba(0,255,136,0.2)"
                            : level.isBoss ? "rgba(248,113,113,0.15)" : "rgba(255,255,255,0.05)",
                          border: `1px solid ${solved.has(level.problemId) ? "rgba(0,255,136,0.4)" : level.isBoss ? "rgba(248,113,113,0.3)" : "#1e1e2e"}`,
                          color: solved.has(level.problemId) ? "#4ade80" : level.isBoss ? "#f87171" : "#8b8b9a",
                        }}
                        title={`${level.title}${level.isBoss ? " (Boss)" : ""}`}>
                        {solved.has(level.problemId) ? "✓" : level.isBoss ? "👑" : level.id}
                      </div>
                    ))}
                  </div>

                  {/* Start button */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs" style={{ color: prog === 100 ? "#4ade80" : "#fbbf24" }}>
                      {prog === 100 ? "✅ Completed!" : prog > 0 ? "🔥 In Progress" : "Ready to start"}
                    </span>
                    <span className="text-xs font-bold px-3 py-1.5 rounded-lg transition-all group-hover:scale-105"
                      style={{ background: adventure.gradient, color: "#0a0a0f" }}>
                      {prog > 0 ? "Continue →" : "Start →"}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
