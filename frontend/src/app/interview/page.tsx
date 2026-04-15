"use client";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function InterviewPage() {
  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white mb-1">🎤 Interview</h1>
          <p className="text-snetch-muted text-sm">Prepare and simulate real coding interviews with proctoring</p>
        </div>

        {/* Interview Types */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* Online Interview */}
          <div className="card p-6 relative overflow-hidden group hover:border-green-500/30 transition-all">
            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity"
              style={{ background: "linear-gradient(135deg, #00ff88, #00d4ff)" }} />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
                  style={{ background: "linear-gradient(135deg, #00ff88, #00d4ff)" }}>
                  🖥️
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Online Interview</h2>
                  <p className="text-xs text-snetch-muted">Proctored coding interview simulation</p>
                </div>
              </div>
              <p className="text-sm text-snetch-muted mb-4 leading-relaxed">
                Full-screen proctored interview with webcam monitoring, tab-switch detection, voice recording, and face detection.
                If the camera doesn&apos;t detect your face, the exam ends automatically.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {["📷 Camera Required", "🔇 No Tab Switching", "🎙️ Audio Recording", "👤 Face Detection"].map((f, i) => (
                  <span key={i} className="text-xs px-2 py-1 rounded-full"
                    style={{ background: "rgba(0,255,136,0.08)", color: "#00ff88", border: "1px solid rgba(0,255,136,0.2)" }}>
                    {f}
                  </span>
                ))}
              </div>

              {/* Two Sub-types */}
              <div className="space-y-3">
                <Link href="/interview/session?type=random"
                  className="card p-4 flex items-center gap-4 hover:bg-white/[0.03] transition-all">
                  <span className="text-2xl">🎲</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-sm">Random DSA Interview</h3>
                    <p className="text-xs text-snetch-muted">4 random DSA questions • 1.5 hours</p>
                  </div>
                  <span className="btn-ghost text-xs py-1.5">Start →</span>
                </Link>

                <Link href="/interview/session?type=custom"
                  className="card p-4 flex items-center gap-4 hover:bg-white/[0.03] transition-all">
                  <span className="text-2xl">⚙️</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-white text-sm">Custom DSA Interview</h3>
                    <p className="text-xs text-snetch-muted">Choose questions, set your own time limit</p>
                  </div>
                  <span className="btn-ghost text-xs py-1.5">Configure →</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Assessments */}
          <div className="card p-6 relative overflow-hidden group hover:border-purple-500/30 transition-all">
            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity"
              style={{ background: "linear-gradient(135deg, #a855f7, #ec4899)" }} />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl"
                  style={{ background: "linear-gradient(135deg, #a855f7, #ec4899)" }}>
                  📚
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Assessments</h2>
                  <p className="text-xs text-snetch-muted">Mentorship & Courses</p>
                </div>
              </div>
              <p className="text-sm text-snetch-muted mb-5 leading-relaxed">
                Buy mentorship sessions or enroll in structured courses to accelerate your learning.
                Expert-led content with hands-on practice.
              </p>
              <div className="space-y-3">
                {[
                  { name: "1:1 DSA Mentorship", price: "500 points", icon: "👨‍🏫", desc: "Personal mentoring session with an expert" },
                  { name: "System Design Course", price: "1000 points", icon: "🏗️", desc: "Complete system design interview prep" },
                  { name: "Mock Interview Pack", price: "750 points", icon: "🎯", desc: "5 mock interviews with feedback" },
                ].map((item, i) => (
                  <div key={i} className="card p-4 flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div className="flex-1">
                      <h3 className="font-bold text-white text-sm">{item.name}</h3>
                      <p className="text-xs text-snetch-muted">{item.desc}</p>
                    </div>
                    <span className="text-xs font-mono" style={{ color: "#fbbf24" }}>🪙 {item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interview Tips */}
        <div className="card p-6">
          <h2 className="text-lg font-bold text-white mb-4">💡 Interview Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { icon: "🎯", title: "Understand the problem", desc: "Read carefully, ask clarifying questions, identify constraints" },
              { icon: "📝", title: "Plan before coding", desc: "Discuss your approach, analyze time/space complexity" },
              { icon: "🧪", title: "Test your solution", desc: "Walk through examples, handle edge cases, optimize" },
            ].map((tip, i) => (
              <div key={i} className="p-4 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid #1e1e2e" }}>
                <span className="text-2xl">{tip.icon}</span>
                <h3 className="font-bold text-white text-sm mt-2 mb-1">{tip.title}</h3>
                <p className="text-xs text-snetch-muted">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
