"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import SnetchChatbot from "@/components/SnetchChatbot";
import toast from "react-hot-toast";
import {
  PROBLEMS, PROBLEM_COUNTS,
  getSolvedSet, getSolvedByDifficulty, getBadges,
} from "@/lib/problems";

export default function ProfilePage() {
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({
    name:     "Demo User",
    email:    "demo@snetchcode.io",
    bio:      "Competitive programmer | CS Student | Love DP and Graphs",
    github:   "https://github.com/demo",
    location: "India 🇮🇳",
  });
  const [form, setForm] = useState({ ...profile });
  const [solved, setSolved] = useState<Set<number>>(new Set());

  useEffect(() => {
    setSolved(getSolvedSet());
    // Load profile from localStorage if exists
    try {
      const saved = localStorage.getItem("snetchcode_profile");
      if (saved) {
        const p = JSON.parse(saved);
        setProfile(p);
        setForm(p);
      }
    } catch {}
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

  const badges = useMemo(() => getBadges(), [solved]);
  const earnedBadges = badges.filter(b => b.earned);

  // Get solved problems list
  const solvedProblems = useMemo(() => {
    return PROBLEMS.filter(p => solved.has(p.id)).slice(0, 20);
  }, [solved]);

  const handleSave = () => {
    setProfile({ ...form });
    setEditMode(false);
    localStorage.setItem("snetchcode_profile", JSON.stringify(form));
    toast.success("Profile updated!");
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        {/* Profile Header */}
        <div className="card p-8 mb-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5"
            style={{ background: "radial-gradient(circle at top right,#00ff88,transparent)" }} />

          <div className="flex flex-col sm:flex-row items-start gap-6 relative">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-black"
                style={{ background: "linear-gradient(135deg,#00ff88,#00d4ff)", color: "#0a0a0f" }}>
                {profile.name[0].toUpperCase()}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-snetch-dark"
                style={{ background: "#00ff88", boxShadow: "0 0 8px #00ff88" }} />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {editMode ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                  <div>
                    <label className="text-xs text-snetch-muted mb-1 block">Name</label>
                    <input className="input-snetch text-sm" value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-snetch-muted mb-1 block">Location</label>
                    <input className="input-snetch text-sm" value={form.location}
                      onChange={e => setForm({ ...form, location: e.target.value })} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs text-snetch-muted mb-1 block">Bio</label>
                    <textarea className="input-snetch text-sm resize-none" rows={2} value={form.bio}
                      onChange={e => setForm({ ...form, bio: e.target.value })} />
                  </div>
                  <div>
                    <label className="text-xs text-snetch-muted mb-1 block">GitHub URL</label>
                    <input className="input-snetch text-sm" value={form.github}
                      onChange={e => setForm({ ...form, github: e.target.value })} />
                  </div>
                </div>
              ) : (
                <>
                  <h1 className="text-2xl font-black text-white mb-1">{profile.name}</h1>
                  <p className="text-snetch-muted text-sm mb-2">{profile.email}</p>
                  <p className="text-sm mb-3" style={{ color: "#c4c4d0" }}>{profile.bio}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-snetch-muted">
                    <span>📍 {profile.location}</span>
                    {profile.github && (
                      <a href={profile.github} target="_blank" rel="noreferrer"
                        style={{ color: "#00ff88" }} className="hover:underline">
                        🐙 GitHub
                      </a>
                    )}
                    <span>📅 Joined April 2026</span>
                  </div>
                </>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2 flex-shrink-0">
              {editMode ? (
                <>
                  <button onClick={handleSave} className="btn-primary text-sm py-2">Save</button>
                  <button onClick={() => { setForm({ ...profile }); setEditMode(false); }}
                    className="btn-ghost text-sm py-2">Cancel</button>
                </>
              ) : (
                <button id="edit-profile-btn" onClick={() => setEditMode(true)}
                  className="btn-ghost text-sm py-2">✏️ Edit Profile</button>
              )}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6">
          {[
            { label: "Solved",   value: `${solvedCount}`,         color: "#00ff88" },
            { label: "Easy",     value: `${solvedByDiff.easy}`,   color: "#4ade80" },
            { label: "Medium",   value: `${solvedByDiff.medium}`, color: "#fbbf24" },
            { label: "Hard",     value: `${solvedByDiff.hard}`,   color: "#f87171" },
            { label: "Badges",   value: `${earnedBadges.length}`, color: "#a855f7" },
            { label: "Streak",   value: "0🔥",                    color: "#fb923c" },
          ].map(s => (
            <div key={s.label} className="card p-3 text-center">
              <p className="font-bold text-lg" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-snetch-muted">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Badges */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-white">🏅 Badges</h3>
              <span className="text-xs text-snetch-muted">{earnedBadges.length}/{badges.length}</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {badges.slice(0, 9).map(b => (
                <div key={b.id} title={`${b.name}: ${b.description}`}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-center transition-all"
                  style={{
                    background: b.earned ? `${b.color}0f` : "rgba(255,255,255,0.03)",
                    border: `1px solid ${b.earned ? b.color + "33" : "#1e1e2e"}`,
                    opacity: b.earned ? 1 : 0.3,
                    filter: b.earned ? "none" : "grayscale(1)",
                  }}>
                  <span className="text-2xl">{b.icon}</span>
                  <span className="text-xs font-medium leading-tight" style={{ color: b.earned ? b.color : "#8b8b9a", fontSize: "0.65rem" }}>
                    {b.name}
                  </span>
                </div>
              ))}
            </div>
            <Link href="/dashboard" className="text-xs mt-3 block text-center" style={{ color: "#00ff88" }}>
              View all badges →
            </Link>
          </div>

          {/* Solved Problems */}
          <div className="lg:col-span-2 card overflow-hidden">
            <div className="px-5 py-4 border-b" style={{ borderColor: "#1e1e2e" }}>
              <h3 className="font-bold text-white">Recent Solutions</h3>
            </div>
            {solvedProblems.length > 0 ? (
              <>
                <div className="divide-y" style={{ borderColor: "#1a1a28" }}>
                  {solvedProblems.map(p => (
                    <Link key={p.id} href={`/problems/${p.id}`}
                      className="px-5 py-3 flex items-center gap-3 hover:bg-white/[0.02] transition-colors block">
                      <span className="text-snetch-green text-sm font-bold w-4">✓</span>
                      <span className="text-xs font-mono text-snetch-muted w-8">#{p.id}</span>
                      <span className={`badge-${p.difficulty} flex-shrink-0`}>
                        {p.difficulty.charAt(0).toUpperCase() + p.difficulty.slice(1)}
                      </span>
                      <span className="font-medium text-white text-sm flex-1 truncate">{p.title}</span>
                      <div className="flex gap-1">
                        {p.tags.slice(0, 1).map(t => <span key={t} className="badge-tag">{t}</span>)}
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="px-5 py-3">
                  <Link href="/problems" className="text-sm" style={{ color: "#00ff88" }}>
                    View all solved problems →
                  </Link>
                </div>
              </>
            ) : (
              <div className="px-5 py-12 text-center">
                <p className="text-4xl mb-3">🚀</p>
                <p className="text-snetch-muted text-sm">No problems solved yet</p>
                <p className="text-snetch-muted text-xs mt-1">Start your coding journey!</p>
                <Link href="/problems" className="btn-primary inline-flex mt-4 text-sm">
                  Start Solving →
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
      <SnetchChatbot />
    </div>
  );
}
