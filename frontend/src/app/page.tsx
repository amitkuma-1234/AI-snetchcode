"use client";
import Link from "next/link";
import SnetchChatbot from "@/components/SnetchChatbot";

const stats = [
  { label: "Problems", value: "3,800+", icon: "📋" },
  { label: "Users",    value: "50K+",   icon: "👥" },
  { label: "Contests", value: "200+",   icon: "⚡" },
  { label: "Languages",value: "10+",    icon: "💻" },
];

const features = [
  { icon: "🧠", title: "AI-Powered Hints", desc: "S.N.E.T.C.H gives you step-by-step hints without spoiling the solution." },
  { icon: "🔒", title: "Secure Judge",     desc: "Docker-sandboxed execution with time & memory limits for fair results." },
  { icon: "⚡", title: "Real-time Contests", desc: "Compete live with ratings, rankings and contest performance tracking." },
  { icon: "📊", title: "Progress Tracking", desc: "Beautiful dashboards showing solved problems, streaks and difficulty stats." },
  { icon: "🔍", title: "Code Review AI",   desc: "Get instant feedback on your code quality, patterns and optimizations." },
  { icon: "🌐", title: "Multi-language",   desc: "Write in Python, C++, Java, JavaScript, Go and more." },
];

const problems = [
  { id: 1, title: "Two Sum",                 difficulty: "easy",   tags: ["Array","Hash Map"]     },
  { id: 2, title: "Add Two Numbers",         difficulty: "medium", tags: ["Linked List","Math"]   },
  { id: 3, title: "Longest Substring",       difficulty: "medium", tags: ["Sliding Window"]       },
  { id: 4, title: "Median of Two Arrays",    difficulty: "hard",   tags: ["Binary Search","Array"]},
  { id: 6, title: "Valid Parentheses",       difficulty: "easy",   tags: ["Stack","String"]      },
];

export default function HomePage() {
  return (
    <main className="min-h-screen" style={{ background: "#0a0a0f" }}>
      {/* ──── HERO ──── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden grid-bg">
        {/* Ambient blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle,#00ff88,transparent)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full opacity-8 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle,#a855f7,transparent)" }} />

        <div style={{ animation: "fadeIn 0.8s ease-out" }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-sm font-medium"
            style={{ background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.2)", color: "#00ff88" }}>
            <span style={{ animation: "glowPulse 2s infinite", display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#00ff88" }} />
            AI-Powered Coding Platform
          </div>

          <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-6 leading-none">
            <span style={{ color: "#fff" }}>Code.</span>{" "}
            <span className="gradient-text">Compete.</span>{" "}
            <span style={{ color: "#fff" }}>Conquer.</span>
          </h1>

          <p className="text-lg sm:text-xl text-snetch-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            The next-generation competitive coding platform with <span style={{ color: "#00d4ff" }}>AI-powered assistance</span>,
            secure Docker-based judging, and real-time contests.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/signup" id="hero-signup-btn" className="btn-primary text-base px-8 py-3">
              🚀 Start Coding Free
            </Link>
            <Link href="/problems" id="hero-problems-btn" className="btn-outline text-base px-8 py-3">
              📋 Browse Problems
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="card p-4 text-center hover:glow-green">
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-2xl font-bold gradient-text">{s.value}</div>
                <div className="text-xs text-snetch-muted mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── FEATURES ──── */}
      <section className="py-24 px-4" style={{ background: "#0d0d14" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black mb-4 gradient-text-purple">Why SnetchCode?</h2>
            <p className="text-snetch-muted text-lg max-w-xl mx-auto">
              Everything you need to level up your competitive programming skills — all in one place.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className="card p-6 group" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
                <h3 className="font-bold text-white mb-2 text-lg">{f.title}</h3>
                <p className="text-snetch-muted text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──── PROBLEM PREVIEW ──── */}
      <section className="py-24 px-4 grid-bg">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4" style={{ color: "#fff" }}>
              Featured <span className="gradient-text">Problems</span>
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            {problems.map((p) => (
              <Link key={p.id} href={`/problems/${p.id}`}
                className="card p-4 flex items-center gap-4 hover:glow-green group no-underline">
                <span className="text-snetch-muted text-sm w-8 font-mono">{p.id}.</span>
                <span className={`badge-${p.difficulty}`}>{p.difficulty.charAt(0).toUpperCase() + p.difficulty.slice(1)}</span>
                <span className="text-white font-semibold flex-1 group-hover:text-snetch-green transition-colors">{p.title}</span>
                <div className="hidden sm:flex gap-2">
                  {p.tags.map((t) => <span key={t} className="badge-tag">{t}</span>)}
                </div>
                <span className="text-snetch-muted text-lg">→</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/problems" className="btn-primary">View All Problems →</Link>
          </div>
        </div>
      </section>

      {/* ──── S.N.E.T.C.H CTA ──── */}
      <section className="py-24 px-4" style={{ background: "#0d0d14" }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="card p-10 relative overflow-hidden" style={{ border: "1px solid rgba(0,255,136,0.2)" }}>
            <div className="absolute inset-0 opacity-5"
              style={{ background: "radial-gradient(circle at center,#00ff88,transparent)" }} />
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-6"
              style={{ background: "linear-gradient(135deg,#00ff88,#00d4ff)", color: "#0a0a0f", animation: "float 6s ease-in-out infinite" }}>
              S
            </div>
            <h2 className="text-3xl font-black mb-4 gradient-text">Meet S.N.E.T.C.H</h2>
            <p className="text-snetch-muted text-lg mb-6 leading-relaxed">
              Your <strong className="text-white">Smart Neural Engine for Technical Coding Help</strong>.
              Get AI explanations, hints, code reviews, and personalized problem recommendations — 24/7.
            </p>
            <Link href="/signup" className="btn-primary text-base px-8 py-3">
              Try S.N.E.T.C.H Free →
            </Link>
          </div>
        </div>
      </section>

      {/* ──── FOOTER ──── */}
      <footer className="border-t py-10 px-4 text-center" style={{ borderColor: "#1e1e2e" }}>
        <p className="logo-text text-xl mb-2">SnetchCode</p>
        <p className="text-snetch-muted text-sm">
          © {new Date().getFullYear()} SnetchCode. Built with ❤️ and AI.
        </p>
      </footer>

      <SnetchChatbot />
    </main>
  );
}
