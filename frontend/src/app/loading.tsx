export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#0a0a0f" }}>
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-4"
          style={{ background: "linear-gradient(135deg,#00ff88,#00d4ff)", color: "#0a0a0f", animation: "glowPulse 1.5s ease-in-out infinite" }}>
          S
        </div>
        <p className="text-snetch-muted text-sm">Loading SnetchCode…</p>
      </div>
    </div>
  );
}
