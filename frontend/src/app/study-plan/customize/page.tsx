"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { PROBLEMS, type Problem } from "@/lib/problems";
import { saveCustomPlan, getCustomPlans, type CustomStudyPlan } from "@/lib/studyPlanData";
import toast from "react-hot-toast";

export default function CustomizePlanPage() {
  const router = useRouter();
  const [planName, setPlanName] = useState("");
  const [planDesc, setPlanDesc] = useState("");
  const [deadline, setDeadline] = useState("");
  const [selectedProblems, setSelectedProblems] = useState<Problem[]>([]);
  const [search, setSearch] = useState("");
  const [diffFilter, setDiffFilter] = useState("All");

  const filtered = PROBLEMS.filter(p => {
    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.id.toString().includes(search)) return false;
    if (diffFilter !== "All" && p.difficulty !== diffFilter.toLowerCase()) return false;
    return true;
  }).slice(0, 50);

  const addProblem = (p: Problem) => {
    if (selectedProblems.some(sp => sp.id === p.id)) return;
    setSelectedProblems([...selectedProblems, p]);
  };

  const removeProblem = (id: number) => {
    setSelectedProblems(selectedProblems.filter(p => p.id !== id));
  };

  const handleSave = () => {
    if (!planName.trim()) { toast.error("Plan name is required"); return; }
    if (selectedProblems.length === 0) { toast.error("Add at least one problem"); return; }

    const plan: CustomStudyPlan = {
      id: `custom_${Date.now()}`,
      name: planName,
      description: planDesc,
      problems: selectedProblems.map(p => ({
        problemId: p.id,
        title: p.title,
        difficulty: p.difficulty,
      })),
      createdAt: new Date().toISOString(),
      deadline: deadline || undefined,
    };
    saveCustomPlan(plan);
    toast.success("Study plan created! 🎉");
    router.push("/study-plan");
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        <Link href="/study-plan" className="text-xs text-snetch-muted hover:text-white mb-4 inline-block">← Back to Study Plans</Link>
        <h1 className="text-2xl font-black text-white mb-6">📝 Create Custom Study Plan</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Plan Details & Selected */}
          <div>
            <div className="card p-5 mb-4">
              <h2 className="text-sm font-bold text-white mb-3">Plan Details</h2>
              <input className="input-snetch mb-3" placeholder="Plan Name (e.g., My DSA Prep)" value={planName} onChange={e => setPlanName(e.target.value)} />
              <textarea className="input-snetch mb-3" placeholder="Description (optional)" rows={2} value={planDesc} onChange={e => setPlanDesc(e.target.value)}
                style={{ resize: "none" }} />
              <input type="date" className="input-snetch" value={deadline} onChange={e => setDeadline(e.target.value)} />
              <p className="text-xs text-snetch-muted mt-1">Deadline (optional)</p>
            </div>

            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-white">Selected Problems ({selectedProblems.length})</h2>
                <button onClick={handleSave} className="btn-primary text-xs py-1.5 px-4">💾 Save Plan</button>
              </div>
              {selectedProblems.length === 0 ? (
                <p className="text-snetch-muted text-sm text-center py-6">Search and add problems from the right panel →</p>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {selectedProblems.map((p, i) => (
                    <div key={p.id} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid #1e1e2e" }}>
                      <span className="text-xs text-snetch-muted font-mono w-6">{i + 1}</span>
                      <span className="flex-1 text-sm text-white">{p.title}</span>
                      <span className={`badge-${p.difficulty} text-xs`}>{p.difficulty}</span>
                      <button onClick={() => removeProblem(p.id)} className="text-red-400 hover:text-red-300 text-xs">✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Problem Search */}
          <div className="card p-5">
            <h2 className="text-sm font-bold text-white mb-3">Add Problems</h2>
            <div className="flex gap-2 mb-3">
              <input className="input-snetch flex-1" placeholder="🔍 Search problems..." value={search} onChange={e => setSearch(e.target.value)} />
              <select className="input-snetch w-auto" value={diffFilter} onChange={e => setDiffFilter(e.target.value)}>
                <option>All</option><option>Easy</option><option>Medium</option><option>Hard</option>
              </select>
            </div>
            <div className="space-y-1 max-h-[500px] overflow-y-auto">
              {filtered.map(p => {
                const isAdded = selectedProblems.some(sp => sp.id === p.id);
                return (
                  <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-white/[0.03] transition-colors cursor-pointer"
                    onClick={() => !isAdded && addProblem(p)}>
                    <span className="text-xs text-snetch-muted font-mono w-8">{p.id}</span>
                    <span className="flex-1 text-sm text-white">{p.title}</span>
                    <span className={`badge-${p.difficulty} text-xs`}>{p.difficulty}</span>
                    {isAdded ? (
                      <span className="text-xs" style={{ color: "#4ade80" }}>✓ Added</span>
                    ) : (
                      <span className="text-xs text-snetch-muted">+ Add</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
