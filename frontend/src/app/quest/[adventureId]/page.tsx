"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { ADVENTURES, getQuestProgress, markQuestLevelComplete } from "@/lib/questData";
import { getSolvedSet } from "@/lib/problems";

export default function AdventureDetailPage() {
  const params = useParams();
  const adventureId = params.adventureId as string;
  const adventure = useMemo(() => ADVENTURES.find(a => a.id === adventureId), [adventureId]);
  const [solved, setSolved] = useState<Set<number>>(new Set());

  useEffect(() => { setSolved(getSolvedSet()); }, []);

  if (!adventure) {
    return (
      <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
        <Navbar /><Sidebar />
        <main className="page-content">
          <p className="text-snetch-muted">Adventure not found.</p>
        </main>
      </div>
    );
  }

  const solvedCount = adventure.levels.filter(l => solved.has(l.problemId)).length;

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        {/* Header */}
        <Link href="/quest" className="text-xs text-snetch-muted hover:text-white mb-4 inline-block">← Back to Adventures</Link>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl"
            style={{ background: adventure.gradient }}>
            {adventure.icon}
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">{adventure.name}</h1>
            <p className="text-snetch-muted text-sm">{adventure.description}</p>
            <div className="flex items-center gap-4 mt-1.5">
              <span className="text-xs" style={{ color: "#00ff88" }}>⭐ {solvedCount}/{adventure.levels.length} completed</span>
              <span className="text-xs" style={{ color: "#fbbf24" }}>⚡ {adventure.totalXP} XP total</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="card p-4 mb-8">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-snetch-muted">Quest Progress</span>
            <span style={{ color: "#00ff88" }}>{Math.round((solvedCount / adventure.levels.length) * 100)}%</span>
          </div>
          <div className="h-3 rounded-full" style={{ background: "#1e1e2e" }}>
            <div className="h-full rounded-full transition-all duration-700"
              style={{ width: `${(solvedCount / adventure.levels.length) * 100}%`, background: adventure.gradient }} />
          </div>
        </div>

        {/* Adventure Path — Visual roadmap */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-[39px] top-0 bottom-0 w-0.5" style={{ background: "#1e1e2e" }} />

          {adventure.levels.map((level, i) => {
            const isSolved = solved.has(level.problemId);
            const isLocked = i > 0 && !solved.has(adventure.levels[i - 1].problemId) && !isSolved;
            const isNext = !isSolved && (i === 0 || solved.has(adventure.levels[i - 1].problemId));

            return (
              <div key={level.id} className="relative flex items-start gap-6 mb-6"
                style={{ animation: `slideUp 0.3s ease-out ${i * 0.05}s both` }}>
                {/* Node */}
                <div className={`relative z-10 w-20 h-20 rounded-2xl flex flex-col items-center justify-center shrink-0 transition-all ${isNext ? "animate-pulse" : ""}`}
                  style={{
                    background: isSolved
                      ? adventure.gradient
                      : level.isBoss
                        ? "linear-gradient(135deg, rgba(248,113,113,0.2), rgba(239,68,68,0.1))"
                        : isNext
                          ? "rgba(0,255,136,0.1)"
                          : "rgba(255,255,255,0.04)",
                    border: `2px solid ${
                      isSolved ? "transparent"
                      : level.isBoss ? "rgba(248,113,113,0.4)"
                      : isNext ? "rgba(0,255,136,0.4)"
                      : "#1e1e2e"
                    }`,
                    boxShadow: isNext ? "0 0 20px rgba(0,255,136,0.2)" : level.isBoss && !isSolved ? "0 0 20px rgba(248,113,113,0.15)" : "none",
                  }}>
                  <span className="text-2xl">{isSolved ? "✅" : level.isBoss ? "👑" : isLocked ? "🔒" : "⭐"}</span>
                  <span className="text-xs font-bold mt-0.5" style={{
                    color: isSolved ? "#0a0a0f" : isLocked ? "#555" : "#e2e8f0"
                  }}>
                    Lv.{level.id}
                  </span>
                </div>

                {/* Card */}
                <div className={`card p-5 flex-1 ${isLocked ? "opacity-50" : ""}`}
                  style={{
                    borderColor: isSolved ? "rgba(0,255,136,0.2)" : level.isBoss ? "rgba(248,113,113,0.2)" : undefined,
                    background: isSolved ? "rgba(0,255,136,0.02)" : undefined,
                  }}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white text-base">{level.title}</h3>
                      {level.isBoss && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                          style={{ background: "rgba(248,113,113,0.15)", color: "#f87171", border: "1px solid rgba(248,113,113,0.3)" }}>
                          BOSS
                        </span>
                      )}
                      {isSolved && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                          style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80" }}>
                          Completed
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono" style={{ color: "#fbbf24" }}>+{level.xp} XP</span>
                  </div>

                  <p className="text-xs text-snetch-muted mb-3">
                    Problem #{level.problemId} • {level.isBoss ? "Boss Challenge — Defeat to unlock the next adventure!" : "Solve to progress"}
                  </p>

                  {!isLocked ? (
                    <Link href={`/problems/${level.problemId}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-lg transition-all hover:scale-105"
                      style={{
                        background: isSolved ? "rgba(255,255,255,0.06)" : adventure.gradient,
                        color: isSolved ? "#4ade80" : "#0a0a0f",
                      }}>
                      {isSolved ? "✓ Solved — View" : isNext ? "⚔️ Start Challenge" : "Solve"}
                    </Link>
                  ) : (
                    <span className="text-xs text-snetch-muted">🔒 Complete the previous level to unlock</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
