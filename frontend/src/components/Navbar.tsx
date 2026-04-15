"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router   = useRouter();
  const [isAuth, setIsAuth] = useState(false);
  const [points, setPoints] = useState(0);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    const checkAuth = () => setIsAuth(!!localStorage.getItem("token"));
    const checkPoints = () => {
      try { setPoints(parseInt(localStorage.getItem("snetchcode_points") || "0")); } catch {}
    };
    const checkNotifs = () => {
      try {
        const notifs = JSON.parse(localStorage.getItem("snetchcode_notifications") || "[]");
        setUnread(notifs.filter((n: any) => !n.read).length);
      } catch {}
    };
    checkAuth(); checkPoints(); checkNotifs();
    window.addEventListener("storage", () => { checkAuth(); checkPoints(); checkNotifs(); });
    const interval = setInterval(() => { checkAuth(); checkPoints(); checkNotifs(); }, 2000);
    return () => { clearInterval(interval); };
  }, []);

  const navLinks = [
    { href: "/problems",    label: "Problems"    },
    { href: "/quest",       label: "Quest",      badge: "New" },
    { href: "/study-plan",  label: "Study Plan"  },
    { href: "/interview",   label: "Interview"   },
    { href: "/contests",    label: "Contests"    },
    { href: "/store",       label: "Store"       },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuth(false);
    router.push("/login");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <Link href="/" className="logo-text mr-4" style={{ fontSize: "1.15rem" }}>SnetchCode</Link>

      {/* Desktop nav */}
      <div className="hidden md:flex items-center gap-0.5 flex-1">
        {navLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 ${
              pathname.startsWith(l.href)
                ? "text-snetch-green bg-snetch-green/10"
                : "text-snetch-muted hover:text-white hover:bg-white/5"
            }`}
          >
            {l.label}
            {l.badge && (
              <span className="text-[9px] px-1.5 py-0.5 rounded-full font-bold"
                style={{ background: "rgba(0,255,136,0.15)", color: "#00ff88" }}>{l.badge}</span>
            )}
          </Link>
        ))}
      </div>

      <div className="flex-1 md:hidden" />

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div className="hidden lg:flex items-center px-3 py-1.5 rounded-lg text-xs text-snetch-muted"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #1e1e2e", minWidth: "140px" }}>
          🔍 Search
        </div>

        {/* Notifications */}
        <Link href="/notifications" className="relative p-1.5 rounded-lg hover:bg-white/5 transition-colors text-sm">
          🔔
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold"
              style={{ background: "#f87171", color: "white" }}>
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </Link>

        {/* Points */}
        <Link href="/store" className="hidden sm:flex items-center gap-1 text-xs font-mono px-2 py-1 rounded-lg hover:bg-white/5"
          style={{ color: "#fbbf24" }}>
          🪙 {points}
        </Link>

        {/* Premium */}
        <Link href="/premium" className="hidden sm:flex text-[10px] px-2 py-1 rounded-full font-bold"
          style={{ background: "linear-gradient(135deg, #fbbf24, #f97316)", color: "#0a0a0f" }}>
          Premium
        </Link>

        {isAuth ? (
          <button onClick={handleLogout} className="btn-ghost text-xs py-1.5">Logout</button>
        ) : (
          <>
            <Link href="/login"  className="btn-ghost text-xs hidden sm:flex py-1.5">Login</Link>
            <Link href="/signup" className="btn-primary text-xs py-1.5">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
