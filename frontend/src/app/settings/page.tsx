"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import SnetchChatbot from "@/components/SnetchChatbot";
import toast from "react-hot-toast";

type Section = "account" | "editor" | "notifications" | "appearance";

export default function SettingsPage() {
  const [section, setSection] = useState<Section>("account");
  const [editor, setEditor] = useState({
    fontSize: "14",
    tabSize: "4",
    theme: "vs-dark",
    ligatures: true,
    minimap: false,
    wordWrap: true,
    autoComplete: true,
  });
  const [notifs, setNotifs] = useState({
    contestReminders: true,
    submissionResults: true,
    weeklyDigest: false,
    aiHints: true,
  });
  const [pwForm, setPwForm] = useState({ current: "", next: "", confirm: "" });

  const sections: { id: Section; label: string; icon: string }[] = [
    { id: "account",       label: "Account",       icon: "👤" },
    { id: "editor",        label: "Code Editor",   icon: "💻" },
    { id: "notifications", label: "Notifications", icon: "🔔" },
    { id: "appearance",    label: "Appearance",    icon: "🎨" },
  ];

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) { toast.error("Passwords don't match"); return; }
    if (pwForm.next.length < 6)         { toast.error("Min 6 characters"); return; }
    toast.success("Password updated!");
    setPwForm({ current: "", next: "", confirm: "" });
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">Settings ⚙️</h1>
          <p className="text-snetch-muted text-sm">Manage your account and preferences</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {/* Sidebar nav */}
          <div className="card p-2 h-fit">
            {sections.map(s => (
              <button key={s.id} onClick={() => setSection(s.id)}
                className={`w-full sidebar-item text-left ${section === s.id ? "active" : ""}`}>
                <span>{s.icon}</span> {s.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="md:col-span-3 space-y-5">
            {/* ── ACCOUNT ── */}
            {section === "account" && (
              <>
                <div className="card p-6">
                  <h3 className="font-bold text-white mb-4 text-lg">Account Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">Display Name</label>
                      <input className="input-snetch" defaultValue="Demo User" />
                    </div>
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">Email</label>
                      <input className="input-snetch" defaultValue="demo@snetchcode.io" type="email" />
                    </div>
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">Location</label>
                      <input className="input-snetch" defaultValue="India 🇮🇳" />
                    </div>
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">GitHub URL</label>
                      <input className="input-snetch" defaultValue="https://github.com/demo" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm text-snetch-muted mb-1.5">Bio</label>
                      <textarea className="input-snetch resize-none" rows={3}
                        defaultValue="Competitive programmer | CS Student | Love DP and Graphs" />
                    </div>
                  </div>
                  <div className="flex justify-end mt-4">
                    <button className="btn-primary" onClick={() => toast.success("Account updated!")}>
                      Save Changes
                    </button>
                  </div>
                </div>

                {/* Change Password */}
                <div className="card p-6">
                  <h3 className="font-bold text-white mb-4 text-lg">Change Password</h3>
                  <form onSubmit={handlePasswordChange} className="flex flex-col gap-4 max-w-md">
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">Current Password</label>
                      <input type="password" className="input-snetch" value={pwForm.current}
                        onChange={e => setPwForm({ ...pwForm, current: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">New Password</label>
                      <input type="password" className="input-snetch" value={pwForm.next}
                        onChange={e => setPwForm({ ...pwForm, next: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">Confirm New Password</label>
                      <input type="password" className="input-snetch" value={pwForm.confirm}
                        onChange={e => setPwForm({ ...pwForm, confirm: e.target.value })} />
                    </div>
                    <button type="submit" className="btn-primary w-fit">Update Password</button>
                  </form>
                </div>

                {/* Danger Zone */}
                <div className="card p-6" style={{ borderColor: "rgba(248,113,113,0.2)" }}>
                  <h3 className="font-bold text-red-400 mb-4 text-lg">Danger Zone</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white font-medium">Delete Account</p>
                      <p className="text-xs text-snetch-muted mt-0.5">Permanently delete your account and all data. This cannot be undone.</p>
                    </div>
                    <button className="btn-ghost text-sm"
                      style={{ color: "#f87171", borderColor: "rgba(248,113,113,0.3)" }}
                      onClick={() => toast.error("Are you sure? This action is irreversible!")}>
                      Delete Account
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* ── EDITOR ── */}
            {section === "editor" && (
              <div className="card p-6">
                <h3 className="font-bold text-white mb-6 text-lg">Code Editor Settings</h3>
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">Font Size</label>
                      <select className="input-snetch" value={editor.fontSize}
                        onChange={e => setEditor({ ...editor, fontSize: e.target.value })}>
                        {["12","13","14","15","16","18","20"].map(s => (
                          <option key={s} value={s}>{s}px</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">Tab Size</label>
                      <select className="input-snetch" value={editor.tabSize}
                        onChange={e => setEditor({ ...editor, tabSize: e.target.value })}>
                        {["2","4","8"].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-snetch-muted mb-1.5">Theme</label>
                      <select className="input-snetch" value={editor.theme}
                        onChange={e => setEditor({ ...editor, theme: e.target.value })}>
                        <option value="vs-dark">Dark (VS Code)</option>
                        <option value="hc-black">High Contrast</option>
                        <option value="vs">Light</option>
                      </select>
                    </div>
                  </div>

                  {[ 
                    { key: "ligatures",    label: "Font Ligatures",          desc: "Enable programming ligatures (→, >=, etc.)" },
                    { key: "minimap",      label: "Show Minimap",            desc: "Show code minimap in the editor" },
                    { key: "wordWrap",     label: "Word Wrap",               desc: "Wrap long lines automatically" },
                    { key: "autoComplete", label: "Auto-Complete",           desc: "Enable IntelliSense suggestions" },
                  ].map(opt => (
                    <div key={opt.key} className="flex items-center justify-between py-3 border-t"
                      style={{ borderColor: "#1e1e2e" }}>
                      <div>
                        <p className="text-sm font-medium text-white">{opt.label}</p>
                        <p className="text-xs text-snetch-muted">{opt.desc}</p>
                      </div>
                      <button
                        onClick={() => setEditor({ ...editor, [opt.key]: !(editor as any)[opt.key] })}
                        className="relative w-12 h-6 rounded-full transition-all flex-shrink-0"
                        style={{
                          background: (editor as any)[opt.key] ? "#00ff88" : "#1e1e2e",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }}>
                        <span className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all shadow"
                          style={{ left: (editor as any)[opt.key] ? "calc(100% - 22px)" : "2px" }} />
                      </button>
                    </div>
                  ))}

                  <div className="flex justify-end pt-2">
                    <button className="btn-primary" onClick={() => toast.success("Editor settings saved!")}>
                      Save Editor Settings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── NOTIFICATIONS ── */}
            {section === "notifications" && (
              <div className="card p-6">
                <h3 className="font-bold text-white mb-6 text-lg">Notification Preferences</h3>
                <div className="space-y-0">
                  {[
                    { key: "contestReminders",  label: "Contest Reminders",    desc: "Get notified 1 hour before contests start" },
                    { key: "submissionResults", label: "Submission Results",   desc: "Instant notification when your code is judged" },
                    { key: "weeklyDigest",      label: "Weekly Digest",        desc: "Weekly summary of your progress and new problems" },
                    { key: "aiHints",           label: "S.N.E.T.C.H Tips",    desc: "Receive personalized problem recommendations from AI" },
                  ].map(n => (
                    <div key={n.key} className="flex items-center justify-between py-4 border-b"
                      style={{ borderColor: "#1e1e2e" }}>
                      <div>
                        <p className="text-sm font-medium text-white">{n.label}</p>
                        <p className="text-xs text-snetch-muted mt-0.5">{n.desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifs({ ...notifs, [n.key]: !(notifs as any)[n.key] })}
                        className="relative w-12 h-6 rounded-full transition-all flex-shrink-0"
                        style={{
                          background: (notifs as any)[n.key] ? "#00ff88" : "#1e1e2e",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }}>
                        <span className="absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all shadow"
                          style={{ left: (notifs as any)[n.key] ? "calc(100% - 22px)" : "2px" }} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end mt-4">
                  <button className="btn-primary" onClick={() => toast.success("Notification settings saved!")}>
                    Save Preferences
                  </button>
                </div>
              </div>
            )}

            {/* ── APPEARANCE ── */}
            {section === "appearance" && (
              <div className="card p-6">
                <h3 className="font-bold text-white mb-6 text-lg">Appearance</h3>
                <div>
                  <p className="text-sm text-snetch-muted mb-3">Accent Color</p>
                  <div className="flex gap-3 mb-6">
                    {[
                      { label: "Neon Green",   color: "#00ff88" },
                      { label: "Cyber Cyan",   color: "#00d4ff" },
                      { label: "Electric Blue",color: "#3b82f6" },
                      { label: "Vivid Purple", color: "#a855f7" },
                      { label: "Hot Orange",   color: "#f97316" },
                    ].map(c => (
                      <button key={c.color} title={c.label}
                        className="w-9 h-9 rounded-full border-2 transition-all hover:scale-110"
                        style={{ background: c.color, borderColor: c.color === "#00ff88" ? "white" : "transparent" }}
                        onClick={() => toast.success(`Accent: ${c.label}`)} />
                    ))}
                  </div>
                  <p className="text-xs text-snetch-muted">
                    More themes and customization coming soon. Currently using the default <span style={{ color: "#00ff88" }}>Neon Green</span> theme.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <SnetchChatbot />
    </div>
  );
}
