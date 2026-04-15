"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast.error("Please fill all fields");
      return;
    }
    if (form.password !== form.confirm) {
      toast.error("Passwords do not match");
      return;
    }
    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setLoading(true);

    // Try real backend first, fall back to demo mode
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
        signal: AbortSignal.timeout(3000),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success("Account created! Welcome to SnetchCode 🚀");
      router.push("/problems");
    } catch {
      // Demo mode — backend not running
      const demoUser = { id: "demo-001", name: form.name, email: form.email };
      const demoToken = "demo_token_" + Date.now();
      localStorage.setItem("token", demoToken);
      localStorage.setItem("user", JSON.stringify(demoUser));
      toast.success("Welcome to SnetchCode! 🚀 (Demo Mode — no backend needed)");
      router.push("/problems");
    } finally {
      setLoading(false);
    }
  };

  const strength = (() => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6)  s++;
    if (p.length >= 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  })();

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong", "Very Strong"];
  const strengthColor = ["", "#f87171", "#fbbf24", "#60a5fa", "#4ade80", "#00ff88"];

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-12 grid-bg"
      style={{ background: "#0a0a0f" }}>

      <div className="fixed top-1/3 right-1/3 w-72 h-72 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle,#a855f7,transparent)" }} />

      <div className="w-full max-w-md" style={{ animation: "slideUp 0.4s ease-out" }}>
        <div className="text-center mb-8">
          <Link href="/" className="logo-text text-3xl">SnetchCode</Link>
          <p className="text-snetch-muted mt-2 text-sm">Create your free account</p>
        </div>

        <div className="card p-8">
          <h1 className="text-2xl font-bold text-white mb-6">Join SnetchCode 🚀</h1>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium text-snetch-muted mb-1.5">Full Name</label>
              <input
                id="signup-name"
                type="text"
                className="input-snetch"
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-snetch-muted mb-1.5">Email</label>
              <input
                id="signup-email"
                type="email"
                className="input-snetch"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-snetch-muted mb-1.5">Password</label>
              <input
                id="signup-password"
                type="password"
                className="input-snetch"
                placeholder="Min 6 characters"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              {form.password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1,2,3,4,5].map((i) => (
                      <div key={i} className="flex-1 h-1 rounded-full transition-all"
                        style={{ background: i <= strength ? strengthColor[strength] : "#1e1e2e" }} />
                    ))}
                  </div>
                  <p className="text-xs" style={{ color: strengthColor[strength] }}>
                    {strengthLabel[strength]}
                  </p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-snetch-muted mb-1.5">Confirm Password</label>
              <input
                id="signup-confirm"
                type="password"
                className="input-snetch"
                placeholder="Repeat password"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                style={{
                  borderColor: form.confirm
                    ? form.confirm === form.password ? "#4ade80" : "#f87171"
                    : undefined,
                }}
              />
            </div>

            <p className="text-xs text-snetch-muted">
              By signing up, you agree to our{" "}
              <Link href="/terms" style={{ color: "#00ff88" }}>Terms of Service</Link>
              {" "}and{" "}
              <Link href="/privacy" style={{ color: "#00ff88" }}>Privacy Policy</Link>.
            </p>

            <button
              id="signup-submit-btn"
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center py-3 text-base mt-1"
              style={{ opacity: loading ? 0.7 : 1 }}
            >
              {loading ? "Creating account…" : "Create Account →"}
            </button>
          </form>

          <p className="text-center text-sm text-snetch-muted mt-6">
            Already have an account?{" "}
            <Link href="/login" style={{ color: "#00ff88" }} className="font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>

        {/* Perks */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {["Free Forever", "AI Hints", "Secure Judge"].map((p) => (
            <div key={p} className="p-2 rounded-lg text-xs text-snetch-muted"
              style={{ border: "1px solid #1e1e2e", background: "#111118" }}>
              ✓ {p}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
