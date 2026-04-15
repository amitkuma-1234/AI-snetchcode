"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      toast.error("Please fill all fields");
      return;
    }
    setLoading(true);

    // Try real backend, fall back to demo mode
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        signal: AbortSignal.timeout(3000),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success("Welcome back! 🎉");
      router.push("/problems");
    } catch {
      // Demo mode — backend offline
      const demoUser = { id: "demo-001", name: "Demo User", email: form.email };
      localStorage.setItem("token", "demo_token_" + Date.now());
      localStorage.setItem("user", JSON.stringify(demoUser));
      toast.success("Logged in! 🎉 (Demo Mode)");
      router.push("/problems");
    } finally {
      setLoading(false);
    }
  };

  // Demo login helper
  const demoLogin = () => {
    setForm({ email: "demo@snetchcode.io", password: "demo1234" });
    toast("Demo credentials filled!", { icon: "💡" });
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 grid-bg"
      style={{ background: "#0a0a0f" }}>

      {/* Ambient glow */}
      <div className="fixed top-1/3 left-1/3 w-72 h-72 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle,#00ff88,transparent)" }} />

      <div className="w-full max-w-md" style={{ animation: "slideUp 0.4s ease-out" }}>
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="logo-text text-3xl">SnetchCode</Link>
          <p className="text-snetch-muted mt-2 text-sm">Sign in to continue coding</p>
        </div>

        <div className="card p-8">
          <h1 className="text-2xl font-bold text-white mb-6">Welcome back 👋</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-snetch-muted mb-1.5">Email</label>
              <input
                id="login-email"
                type="email"
                className="input-snetch"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                autoComplete="email"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-snetch-muted">Password</label>
                <Link href="/forgot-password" className="text-xs" style={{ color: "#00ff88" }}>
                  Forgot password?
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                className="input-snetch"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                autoComplete="current-password"
              />
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base mt-2"
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Signing in…" : "Sign In →"}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: "#1e1e2e" }} />
            </div>
            <div className="relative flex justify-center">
              <span className="px-3 text-xs text-snetch-muted" style={{ background: "#111118" }}>or</span>
            </div>
          </div>

          <button onClick={demoLogin} className="btn-ghost w-full justify-center py-2.5 text-sm">
            🎯 Use Demo Account
          </button>

          <p className="text-center text-sm text-snetch-muted mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/signup" style={{ color: "#00ff88" }} className="font-medium hover:underline">
              Sign up free
            </Link>
          </p>
        </div>

        {/* S.N.E.T.C.H hint */}
        <div className="mt-4 p-3 rounded-xl text-center text-sm text-snetch-muted"
          style={{ border: "1px solid rgba(0,255,136,0.1)", background: "rgba(0,255,136,0.03)" }}>
          🤖 <span style={{ color: "#00ff88" }}>S.N.E.T.C.H</span> AI will be available after login
        </div>
      </div>
    </main>
  );
}
