"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { STUDY_PLANS, getPlanProgress, markPlanProblemDone, unmarkPlanProblem } from "@/lib/studyPlanData";
import { getSolvedSet } from "@/lib/problems";

export default function StudyPlanDetailPage() {
  const params = useParams();
  const planId = params.planId as string;
  const plan = useMemo(() => STUDY_PLANS.find(p => p.id === planId), [planId]);
  const [solved, setSolved] = useState<Set<number>>(new Set());
  const [planDone, setPlanDone] = useState<Set<number>>(new Set());

  useEffect(() => {
    setSolved(getSolvedSet());
    setPlanDone(getPlanProgress(planId));
  }, [planId]);

  if (!plan) {
    return (
      <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
        <Navbar /><Sidebar />
        <main className="page-content"><p className="text-snetch-muted">Plan not found.</p></main>
      </div>
    );
  }

  const allProblems = plan.categories.flatMap(c => c.problems);
  const totalDone = allProblems.filter(p => planDone.has(p.problemId) || solved.has(p.problemId)).length;

  const toggleDone = (problemId: number) => {
    const newDone = new Set(planDone);
    if (newDone.has(problemId)) {
      newDone.delete(problemId);
      unmarkPlanProblem(planId, problemId);
    } else {
      newDone.add(problemId);
      markPlanProblemDone(planId, problemId);
    }
    setPlanDone(newDone);
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        <Link href="/study-plan" className="text-xs text-snetch-muted hover:text-white mb-4 inline-block">← Back to Study Plans</Link>

        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl" style={{ background: plan.gradient }}>
            {plan.icon}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-black text-white">{plan.name}</h1>
            <p className="text-snetch-muted text-sm">{plan.description}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black" style={{ color: "#00ff88" }}>{totalDone}<span className="text-snetch-muted text-sm">/{plan.totalProblems}</span></p>
            <p className="text-xs text-snetch-muted">completed</p>
          </div>
        </div>

        {/* Progress */}
        <div className="card p-4 mb-8">
          <div className="h-3 rounded-full" style={{ background: "#1e1e2e" }}>
            <div className="h-full rounded-full transition-all" style={{
              width: `${(totalDone / plan.totalProblems) * 100}%`,
              background: plan.gradient,
            }} />
          </div>
          <p className="text-xs text-snetch-muted mt-2">{Math.round((totalDone / plan.totalProblems) * 100)}% complete</p>
        </div>

        {/* Categories */}
        {plan.categories.map((category, ci) => {
          const catDone = category.problems.filter(p => planDone.has(p.problemId) || solved.has(p.problemId)).length;
          return (
            <div key={ci} className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-bold text-white">{category.name}</h2>
                <span className="text-xs" style={{ color: "#00ff88" }}>{catDone}/{category.problems.length}</span>
              </div>
              <div className="card overflow-hidden">
                {category.problems.map((prob, pi) => {
                  const isDone = planDone.has(prob.problemId) || solved.has(prob.problemId);
                  return (
                    <div key={pi} className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-white/[0.02]"
                      style={{ borderBottom: pi < category.problems.length - 1 ? "1px solid #1a1a28" : "none" }}>
                      <button onClick={() => toggleDone(prob.problemId)}
                        className="w-5 h-5 rounded-md flex items-center justify-center text-xs transition-all shrink-0"
                        style={{
                          background: isDone ? "rgba(74,222,128,0.2)" : "transparent",
                          border: `2px solid ${isDone ? "#4ade80" : "#3a3a4e"}`,
                          color: isDone ? "#4ade80" : "transparent",
                        }}>
                        {isDone ? "✓" : ""}
                      </button>
                      <Link href={`/problems/${prob.problemId}`} className="flex-1 font-medium text-white text-sm hover:text-snetch-green transition-colors">
                        {prob.title}
                      </Link>
                      <span className={`badge-${prob.difficulty} text-xs`}>
                        {prob.difficulty.charAt(0).toUpperCase() + prob.difficulty.slice(1)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
