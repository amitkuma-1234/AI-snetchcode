"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import SnetchChatbot from "@/components/SnetchChatbot";
import {
  PROBLEMS, ALL_TAGS, PROBLEM_COUNTS,
  getDailyProblem, getSolvedSet, getBadges,
  type Problem, type Badge,
} from "@/lib/problems";

const PAGE_SIZE = 50;

const TAGS_DISPLAY = ["All", "Array", "String", "Dynamic Programming", "Tree", "Graph",
  "Hash Map", "Binary Search", "Stack", "Linked List", "Sliding Window",
  "Greedy", "Backtracking", "Two Pointers", "Heap", "Trie", "Math", "Design",
  "Bit Manipulation", "Union Find", "Segment Tree", "Monotonic Stack"];

export default function ProblemsPage() {
  const [search,     setSearch]     = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [tag,        setTag]        = useState("All");
  const [status,     setStatus]     = useState("All");
  const [page,       setPage]       = useState(1);
  const [solved,     setSolved]     = useState<Set<number>>(new Set());

  // Load solved state from localStorage on mount
  useEffect(() => {
    setSolved(getSolvedSet());
  }, []);

  const daily = useMemo(() => getDailyProblem(), []);
  const badges = useMemo(() => getBadges(), [solved]);
  const earnedBadges = badges.filter(b => b.earned);

  const filtered = useMemo(() => {
    let p = PROBLEMS;
    if (search) {
      const q = search.toLowerCase();
      p = p.filter(x => x.title.toLowerCase().includes(q) || x.id.toString().includes(q));
    }
    if (difficulty !== "All") p = p.filter(x => x.difficulty === difficulty.toLowerCase());
    if (tag !== "All") p = p.filter(x => x.tags.includes(tag));
    if (status === "Solved")   p = p.filter(x => solved.has(x.id));
    if (status === "Unsolved") p = p.filter(x => !solved.has(x.id));
    return p;
  }, [search, difficulty, tag, status, solved]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Reset page when filters change
  useEffect(() => { setPage(1); }, [search, difficulty, tag, status]);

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

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-black text-white mb-1">Problem Set</h1>
          <p className="text-snetch-muted text-sm">
            Sharpen your skills with {PROBLEM_COUNTS.total.toLocaleString()} curated problems
          </p>
        </div>

        {/* ── Daily Challenge ── */}
        <div className="card p-5 mb-6" style={{ border: "1px solid rgba(0,255,136,0.2)", background: "linear-gradient(135deg, rgba(0,255,136,0.04), rgba(0,212,255,0.02))" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ background: "linear-gradient(135deg,#00ff88,#00d4ff)", color: "#0a0a0f" }}>
                📅
              </div>
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "rgba(0,255,136,0.15)", color: "#00ff88", border: "1px solid rgba(0,255,136,0.3)" }}>
                    Daily Challenge
                  </span>
                  <span className={`badge-${daily.difficulty}`}>
                    {daily.difficulty.charAt(0).toUpperCase() + daily.difficulty.slice(1)}
                  </span>
                  {solved.has(daily.id) && <span className="text-snetch-green text-sm">✓ Solved</span>}
                </div>
                <Link href={`/problems/${daily.id}`} className="font-bold text-white hover:text-snetch-green transition-colors text-lg">
                  {daily.id}. {daily.title}
                </Link>
                <div className="flex gap-2 mt-1">
                  {daily.tags.map(t => <span key={t} className="badge-tag">{t}</span>)}
                </div>
              </div>
            </div>
            <Link href={`/problems/${daily.id}`} className="btn-primary text-sm hidden sm:flex">
              Solve Now →
            </Link>
          </div>
        </div>

        {/* ── Stats + Badges Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {/* Solved Stats */}
          <div className="card p-5 lg:col-span-2">
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-3xl font-black" style={{ color: "#00ff88" }}>{solved.size}</p>
                <p className="text-xs text-snetch-muted">Solved</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold" style={{ color: "#4ade80" }}>{solvedByDiff.easy}<span className="text-xs text-snetch-muted">/{PROBLEM_COUNTS.easy}</span></p>
                <p className="text-xs text-snetch-muted">Easy</p>
                <div className="h-1.5 rounded-full mt-1.5" style={{ background: "#1e1e2e" }}>
                  <div className="h-full rounded-full" style={{ width: `${(solvedByDiff.easy / PROBLEM_COUNTS.easy) * 100}%`, background: "#4ade80" }} />
                </div>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold" style={{ color: "#fbbf24" }}>{solvedByDiff.medium}<span className="text-xs text-snetch-muted">/{PROBLEM_COUNTS.medium}</span></p>
                <p className="text-xs text-snetch-muted">Medium</p>
                <div className="h-1.5 rounded-full mt-1.5" style={{ background: "#1e1e2e" }}>
                  <div className="h-full rounded-full" style={{ width: `${(solvedByDiff.medium / PROBLEM_COUNTS.medium) * 100}%`, background: "#fbbf24" }} />
                </div>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold" style={{ color: "#f87171" }}>{solvedByDiff.hard}<span className="text-xs text-snetch-muted">/{PROBLEM_COUNTS.hard}</span></p>
                <p className="text-xs text-snetch-muted">Hard</p>
                <div className="h-1.5 rounded-full mt-1.5" style={{ background: "#1e1e2e" }}>
                  <div className="h-full rounded-full" style={{ width: `${(solvedByDiff.hard / PROBLEM_COUNTS.hard) * 100}%`, background: "#f87171" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Badges Preview */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">Badges</h3>
              <span className="text-xs text-snetch-muted">{earnedBadges.length}/{badges.length} earned</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {badges.slice(0, 9).map(b => (
                <div key={b.id} title={`${b.name}: ${b.description} (${b.requirement})`}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all"
                  style={{
                    background: b.earned ? `${b.color}15` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${b.earned ? `${b.color}40` : "#1e1e2e"}`,
                    opacity: b.earned ? 1 : 0.35,
                    filter: b.earned ? "none" : "grayscale(1)",
                  }}>
                  {b.icon}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Filters ── */}
        <div className="card p-4 mb-4 flex flex-wrap gap-3 items-center">
          <input
            id="problem-search"
            className="input-snetch flex-1 min-w-48"
            placeholder="🔍 Search problems by title or number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select id="difficulty-filter" className="input-snetch w-auto" value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}>
            <option>All</option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
          <select id="status-filter" className="input-snetch w-auto" value={status}
            onChange={(e) => setStatus(e.target.value)}>
            <option>All</option>
            <option>Solved</option>
            <option>Unsolved</option>
          </select>
        </div>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap mb-4">
          {TAGS_DISPLAY.map((t) => (
            <button key={t} onClick={() => setTag(t)}
              className="px-3 py-1 rounded-full text-xs font-medium transition-all"
              style={{
                background: tag === t ? "rgba(0,255,136,0.12)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${tag === t ? "rgba(0,255,136,0.4)" : "#1e1e2e"}`,
                color: tag === t ? "#00ff88" : "#8b8b9a",
              }}>
              {t}
            </button>
          ))}
        </div>

        {/* ── Problem Table ── */}
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid #1e1e2e", background: "rgba(255,255,255,0.02)" }}>
                <th className="text-left px-5 py-3 text-snetch-muted font-medium w-12">Status</th>
                <th className="text-left px-5 py-3 text-snetch-muted font-medium w-16">#</th>
                <th className="text-left px-5 py-3 text-snetch-muted font-medium">Title</th>
                <th className="text-left px-5 py-3 text-snetch-muted font-medium hidden sm:table-cell">Tags</th>
                <th className="text-left px-5 py-3 text-snetch-muted font-medium w-24">Difficulty</th>
                <th className="text-left px-5 py-3 text-snetch-muted font-medium hidden md:table-cell w-24">Acceptance</th>
              </tr>
            </thead>
            <tbody>
              {paged.map((p) => {
                const isSolved = solved.has(p.id);
                const isDaily = p.id === daily.id;
                return (
                  <tr key={p.id}
                    className="border-b transition-colors hover:bg-white/[0.02] cursor-pointer"
                    style={{ borderColor: "#1a1a28", background: isDaily ? "rgba(0,255,136,0.02)" : undefined }}>
                    <td className="px-5 py-3.5 text-center">
                      {isSolved
                        ? <span className="text-snetch-green text-base" title="Solved">✓</span>
                        : <span className="text-snetch-muted text-base">○</span>}
                    </td>
                    <td className="px-5 py-3.5 text-snetch-muted font-mono text-xs">{p.id}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <Link href={`/problems/${p.id}`}
                          className="font-semibold text-white hover:text-snetch-green transition-colors">
                          {p.title}
                        </Link>
                        {isDaily && (
                          <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "rgba(0,255,136,0.1)", color: "#00ff88", fontSize: "0.65rem" }}>
                            DAILY
                          </span>
                        )}
                        {p.isPremium && (
                          <span className="text-xs" style={{ color: "#fbbf24" }} title="Premium">🔒</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden sm:table-cell">
                      <div className="flex gap-1.5 flex-wrap">
                        {p.tags.slice(0, 2).map((t) => <span key={t} className="badge-tag">{t}</span>)}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`badge-${p.difficulty}`}>
                        {p.difficulty.charAt(0).toUpperCase() + p.difficulty.slice(1)}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell text-snetch-muted font-mono text-xs">{p.acceptance}%</td>
                  </tr>
                );
              })}
              {paged.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-snetch-muted">
                    No problems match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ── */}
        <div className="flex items-center justify-between mt-4">
          <p className="text-xs text-snetch-muted">
            Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length.toLocaleString()} problems
          </p>
          <div className="flex gap-1">
            <button onClick={() => setPage(1)} disabled={page === 1}
              className="btn-ghost py-1 px-2 text-xs" style={{ opacity: page === 1 ? 0.3 : 1 }}>
              «
            </button>
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
              className="btn-ghost py-1 px-2 text-xs" style={{ opacity: page === 1 ? 0.3 : 1 }}>
              ‹ Prev
            </button>

            {/* Page numbers */}
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum: number;
              if (totalPages <= 5) pageNum = i + 1;
              else if (page <= 3) pageNum = i + 1;
              else if (page >= totalPages - 2) pageNum = totalPages - 4 + i;
              else pageNum = page - 2 + i;
              return (
                <button key={pageNum} onClick={() => setPage(pageNum)}
                  className="py-1 px-3 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: page === pageNum ? "rgba(0,255,136,0.12)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${page === pageNum ? "rgba(0,255,136,0.3)" : "#1e1e2e"}`,
                    color: page === pageNum ? "#00ff88" : "#8b8b9a",
                  }}>
                  {pageNum}
                </button>
              );
            })}

            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
              className="btn-ghost py-1 px-2 text-xs" style={{ opacity: page === totalPages ? 0.3 : 1 }}>
              Next ›
            </button>
            <button onClick={() => setPage(totalPages)} disabled={page === totalPages}
              className="btn-ghost py-1 px-2 text-xs" style={{ opacity: page === totalPages ? 0.3 : 1 }}>
              »
            </button>
          </div>
        </div>
      </main>
      <SnetchChatbot />
    </div>
  );
}
