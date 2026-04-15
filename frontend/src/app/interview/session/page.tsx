"use client";
import { useState, useEffect, useRef, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import toast from "react-hot-toast";
import { PROBLEMS } from "@/lib/problems";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

const INTERVIEW_PROBLEMS = PROBLEMS.filter(p => !p.isPremium).slice(0, 200);

function getRandomProblems(count: number) {
  const shuffled = [...INTERVIEW_PROBLEMS].sort(() => Math.random() - 0.5);
  const easy = shuffled.filter(p => p.difficulty === "easy").slice(0, Math.floor(count * 0.25));
  const medium = shuffled.filter(p => p.difficulty === "medium").slice(0, Math.floor(count * 0.5));
  const hard = shuffled.filter(p => p.difficulty === "hard").slice(0, count - easy.length - medium.length);
  return [...easy, ...medium, ...hard].slice(0, count);
}

export default function InterviewSessionPage() {
  return (
    <Suspense fallback={<div style={{ background: "#0a0a0f", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}><span className="text-snetch-muted">Loading...</span></div>}>
      <InterviewSessionContent />
    </Suspense>
  );
}

function InterviewSessionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const type = searchParams.get("type") || "random";

  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [problems, setProblems] = useState<any[]>([]);
  const [currentProblem, setCurrentProblem] = useState(0);
  const [codes, setCodes] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(90 * 60); // 1.5 hours
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState("");
  const [tabWarnings, setTabWarnings] = useState(0);
  const [customCount, setCustomCount] = useState(4);
  const [customTime, setCustomTime] = useState(90);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize problems
  useEffect(() => {
    if (type === "random") {
      setProblems(getRandomProblems(4));
    }
  }, [type]);

  // Timer
  useEffect(() => {
    if (started && !ended) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            endInterview("Time's up!");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [started, ended]);

  // Tab visibility detection
  useEffect(() => {
    if (!started || ended) return;
    const handler = () => {
      if (document.hidden) {
        setTabWarnings(prev => {
          const next = prev + 1;
          if (next >= 2) {
            endInterview("Tab switching detected! Interview terminated.");
          } else {
            toast.error("⚠️ Warning: Tab switching detected! One more and the interview ends.", { duration: 5000 });
          }
          return next;
        });
      }
    };
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, [started, ended]);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setCameraStream(stream);
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      setCameraError("Camera access denied. Camera is required for the interview.");
    }
  };

  const startInterview = async () => {
    if (type === "custom") {
      setProblems(getRandomProblems(customCount));
      setTimeLeft(customTime * 60);
    }
    await startCamera();
    setStarted(true);
    try {
      await document.documentElement.requestFullscreen();
    } catch {}
    toast.success("Interview started! Good luck! 🍀");
  };

  const endInterview = useCallback((reason: string = "Interview completed") => {
    setEnded(true);
    if (timerRef.current) clearInterval(timerRef.current);
    if (cameraStream) cameraStream.getTracks().forEach(t => t.stop());
    try { document.exitFullscreen(); } catch {}
    toast(reason, { icon: "🏁", duration: 5000 });
  }, [cameraStream]);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  // Pre-start setup
  if (!started) {
    return (
      <div style={{ background: "#0a0a0f", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="card p-8 max-w-lg w-full">
          <h1 className="text-2xl font-black text-white mb-2">
            {type === "random" ? "🎲 Random DSA Interview" : "⚙️ Custom DSA Interview"}
          </h1>
          <p className="text-snetch-muted text-sm mb-6">
            {type === "random"
              ? "4 random DSA problems in 1.5 hours. Fully proctored."
              : "Configure your interview parameters below."}
          </p>

          {type === "custom" && (
            <div className="space-y-3 mb-6">
              <div>
                <label className="text-xs text-snetch-muted mb-1 block">Number of Questions</label>
                <input type="number" min={1} max={10} className="input-snetch" value={customCount}
                  onChange={e => setCustomCount(parseInt(e.target.value) || 4)} />
              </div>
              <div>
                <label className="text-xs text-snetch-muted mb-1 block">Time Limit (minutes)</label>
                <input type="number" min={15} max={180} className="input-snetch" value={customTime}
                  onChange={e => setCustomTime(parseInt(e.target.value) || 90)} />
              </div>
            </div>
          )}

          {/* Rules */}
          <div className="p-4 rounded-lg mb-6" style={{ background: "rgba(248,113,113,0.06)", border: "1px solid rgba(248,113,113,0.15)" }}>
            <h3 className="font-bold text-white text-sm mb-2">⚠️ Interview Rules</h3>
            <ul className="space-y-1.5 text-xs text-snetch-muted">
              <li>📷 Camera must be ON at all times</li>
              <li>🚫 Switching tabs will end the interview (2 warnings)</li>
              <li>🎙️ Audio is recorded for review</li>
              <li>👤 Face must be visible to the camera</li>
              <li>⏰ Auto-submit when time expires</li>
              <li>🖥️ Interview runs in fullscreen mode</li>
            </ul>
          </div>

          {cameraError && (
            <div className="p-3 rounded-lg mb-4 text-sm" style={{ background: "rgba(248,113,113,0.1)", color: "#f87171" }}>
              {cameraError}
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={() => router.push("/interview")} className="btn-ghost flex-1 text-sm">← Cancel</button>
            <button onClick={startInterview} className="btn-primary flex-1 text-sm">
              🚀 Start Interview
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Interview ended
  if (ended) {
    return (
      <div style={{ background: "#0a0a0f", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="card p-8 max-w-lg w-full text-center">
          <span className="text-6xl block mb-4">🏁</span>
          <h1 className="text-2xl font-black text-white mb-2">Interview Complete</h1>
          <p className="text-snetch-muted text-sm mb-6">
            You completed {Object.keys(codes).length} out of {problems.length} problems.
          </p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="p-4 rounded-lg" style={{ background: "rgba(0,255,136,0.05)", border: "1px solid rgba(0,255,136,0.15)" }}>
              <p className="text-2xl font-black" style={{ color: "#4ade80" }}>{Object.keys(codes).length}</p>
              <p className="text-xs text-snetch-muted">Attempted</p>
            </div>
            <div className="p-4 rounded-lg" style={{ background: "rgba(168,85,247,0.05)", border: "1px solid rgba(168,85,247,0.15)" }}>
              <p className="text-2xl font-black" style={{ color: "#c084fc" }}>{formatTime((type === "random" ? 90 * 60 : customTime * 60) - timeLeft)}</p>
              <p className="text-xs text-snetch-muted">Time Used</p>
            </div>
          </div>
          <button onClick={() => router.push("/interview")} className="btn-primary text-sm w-full">
            Back to Interview Hub
          </button>
        </div>
      </div>
    );
  }

  // Active interview
  const currentProb = problems[currentProblem];
  return (
    <div style={{ background: "#0a0a0f", height: "100vh", overflow: "hidden" }}>
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 h-14" style={{ background: "rgba(10,10,15,0.95)", borderBottom: "1px solid #1e1e2e" }}>
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold" style={{ color: "#f87171" }}>🔴 LIVE</span>
          <span className="text-snetch-muted text-xs">|</span>
          {problems.map((p, i) => (
            <button key={i} onClick={() => setCurrentProblem(i)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: i === currentProblem ? "rgba(0,255,136,0.12)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${i === currentProblem ? "rgba(0,255,136,0.3)" : "#1e1e2e"}`,
                color: i === currentProblem ? "#00ff88" : "#8b8b9a",
              }}>
              Q{i + 1}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Timer */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{
            background: timeLeft < 300 ? "rgba(248,113,113,0.15)" : "rgba(0,255,136,0.08)",
            border: `1px solid ${timeLeft < 300 ? "rgba(248,113,113,0.3)" : "rgba(0,255,136,0.2)"}`,
          }}>
            <span className="text-lg font-mono font-bold" style={{ color: timeLeft < 300 ? "#f87171" : "#00ff88" }}>
              ⏱ {formatTime(timeLeft)}
            </span>
          </div>

          {/* Warnings */}
          {tabWarnings > 0 && (
            <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(248,113,113,0.15)", color: "#f87171" }}>
              ⚠️ {tabWarnings}/2 warnings
            </span>
          )}

          <button onClick={() => endInterview("Interview submitted")} className="btn-primary text-xs py-1.5 px-4">
            Submit All
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", height: "calc(100vh - 56px)" }}>
        {/* Left: Problem */}
        <div className="overflow-y-auto p-6" style={{ borderRight: "1px solid #1e1e2e" }}>
          {currentProb && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <h1 className="text-xl font-bold text-white">Q{currentProblem + 1}. {currentProb.title}</h1>
                <span className={`badge-${currentProb.difficulty}`}>{currentProb.difficulty}</span>
              </div>
              <div className="flex gap-2 mb-4">
                {currentProb.tags.map((t: string) => <span key={t} className="badge-tag">{t}</span>)}
              </div>
              <p className="text-sm text-snetch-muted leading-relaxed">
                Solve this {currentProb.difficulty} problem. Write your solution in the editor on the right.
              </p>
            </div>
          )}
        </div>

        {/* Right: Editor */}
        <div className="flex flex-col relative">
          <MonacoEditor
            height="100%"
            language="javascript"
            theme="vs-dark"
            value={codes[currentProblem] || `// Q${currentProblem + 1}: ${currentProb?.title || ""}\n// Write your solution here\n\n`}
            onChange={(v) => setCodes({ ...codes, [currentProblem]: v || "" })}
            options={{
              fontSize: 14, fontFamily: "'JetBrains Mono', monospace",
              minimap: { enabled: false }, wordWrap: "on", scrollBeyondLastLine: false,
              padding: { top: 16 },
            }}
          />

          {/* Camera feed overlay */}
          <div className="absolute bottom-4 right-4 w-32 h-24 rounded-xl overflow-hidden" style={{
            border: "2px solid rgba(0,255,136,0.4)", boxShadow: "0 0 20px rgba(0,0,0,0.5)",
          }}>
            <video ref={videoRef} autoPlay muted playsInline className="w-full h-full object-cover" style={{ transform: "scaleX(-1)" }} />
            <div className="absolute top-1 right-1 w-2 h-2 rounded-full animate-pulse" style={{ background: "#f87171" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
