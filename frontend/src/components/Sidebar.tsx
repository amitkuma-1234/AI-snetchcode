"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/problems",    label: "Problems",    icon: "📋" },
  { href: "/quest",       label: "Quest",       icon: "⚔️", badge: "New" },
  { href: "/study-plan",  label: "Study Plan",  icon: "📚" },
  { href: "/interview",   label: "Interview",   icon: "🎤" },
  { href: "/dashboard",   label: "Dashboard",   icon: "📊" },
  { href: "/leaderboard", label: "Leaderboard", icon: "🏆" },
  { href: "/contests",    label: "Contests",    icon: "⚡" },
];

const bottomLinks = [
  { href: "/store",         label: "Store",         icon: "🛍️" },
  { href: "/notifications", label: "Notifications", icon: "🔔" },
  { href: "/premium",       label: "Premium",       icon: "⭐" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router   = useRouter();
  const [user, setUser] = useState<{ name?: string; email?: string } | null>(null);
  const [points, setPoints] = useState(0);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) setUser(JSON.parse(stored));
    } catch {}
    try { setPoints(parseInt(localStorage.getItem("snetchcode_points") || "0")); } catch {}
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    router.push("/login");
  };

  return (
    <aside className="sidebar">
      {/* User Card */}
      {user && (
        <div className="card p-3 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: "linear-gradient(135deg,#00ff88,#00d4ff)", color: "#0a0a0f" }}>
              {user.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              <p className="text-xs text-snetch-muted truncate">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-2 pt-2" style={{ borderTop: "1px solid #1e1e2e" }}>
            <span className="text-xs font-mono" style={{ color: "#fbbf24" }}>🪙 {points} pts</span>
          </div>
        </div>
      )}

      {/* Nav Links */}
      <nav className="flex flex-col gap-0.5">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`sidebar-item ${pathname.startsWith(link.href) ? "active" : ""}`}
          >
            <span className="icon">{link.icon}</span>
            {link.label}
            {link.badge && (
              <span className="ml-auto text-[9px] px-1.5 py-0.5 rounded-full font-bold"
                style={{ background: "rgba(0,255,136,0.15)", color: "#00ff88" }}>{link.badge}</span>
            )}
          </Link>
        ))}
      </nav>

      {/* My Lists */}
      <div className="mt-4 mb-2 flex items-center justify-between">
        <p className="text-xs font-bold text-snetch-muted uppercase tracking-wider">My Lists</p>
        <button className="text-snetch-muted hover:text-white text-xs">+  ▾</button>
      </div>
      <nav className="flex flex-col gap-0.5">
        <Link href="/problems?status=Solved" className="sidebar-item">
          <span className="icon">⭐</span> Favorite
        </Link>
      </nav>

      <div className="flex-1" />

      {/* Bottom links */}
      <div className="flex flex-col gap-0.5">
        {bottomLinks.map((link) => (
          <Link key={link.href} href={link.href}
            className={`sidebar-item ${pathname === link.href ? "active" : ""}`}>
            <span className="icon">{link.icon}</span>
            {link.label}
          </Link>
        ))}
        <Link href="/profile" className={`sidebar-item ${pathname === "/profile" ? "active" : ""}`}>
          <span className="icon">👤</span> Profile
        </Link>
        <Link href="/settings" className="sidebar-item">
          <span className="icon">⚙️</span> Settings
        </Link>
        <button onClick={handleLogout} className="sidebar-item text-left w-full" style={{ color: "#f87171" }}>
          <span className="icon">🚪</span> Logout
        </button>
      </div>

      {/* Snetch Badge */}
      <div className="mt-4 p-2 rounded-lg text-center" style={{ border: "1px solid rgba(0,255,136,0.15)", background: "rgba(0,255,136,0.04)" }}>
        <p className="text-xs" style={{ color: "#00ff88" }}>⚡ S.N.E.T.C.H AI</p>
        <p className="text-xs text-snetch-muted mt-0.5">AI assistant active</p>
      </div>
    </aside>
  );
}
