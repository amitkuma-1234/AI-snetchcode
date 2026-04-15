"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { STUDY_PLANS, getPlanProgress, getCustomPlans, type StudyPlan } from "@/lib/studyPlanData";
import { getSolvedSet } from "@/lib/problems";

export default function StudyPlanPage() {
  const [solved, setSolved] = useState<Set<number>>(new Set());
  const [activePlans, setActivePlans] = useState<string[]>([]);

  useEffect(() => {
    setSolved(getSolvedSet());
    // Check which plans have progress
    const active: string[] = [];
    STUDY_PLANS.forEach(plan => {
      const prog = getPlanProgress(plan.id);
      if (prog.size > 0) active.push(plan.id);
    });
    setActivePlans(active);
  }, []);

  const featured = STUDY_PLANS.filter(p => p.isFeatured);
  const ongoing = STUDY_PLANS.filter(p => activePlans.includes(p.id));

  function getPlanProgressCount(plan: StudyPlan): { done: number; total: number } {
    const prog = getPlanProgress(plan.id);
    const allProblems = plan.categories.flatMap(c => c.problems);
    return { done: allProblems.filter(p => prog.has(p.problemId) || solved.has(p.problemId)).length, total: plan.totalProblems };
  }

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">Study Plan</h1>
            <p className="text-snetch-muted text-sm">Structured learning paths to ace your coding interviews</p>
          </div>
          <Link href="/study-plan/customize" className="btn-primary text-sm">
            + My Study Plan →
          </Link>
        </div>

        {/* Ongoing Plans */}
        {ongoing.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Ongoing</h2>
              <div className="flex gap-1">
                <button className="p-1.5 rounded-lg text-snetch-muted hover:text-white hover:bg-white/5 text-sm">‹</button>
                <button className="p-1.5 rounded-lg text-snetch-muted hover:text-white hover:bg-white/5 text-sm">›</button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ongoing.map(plan => {
                const { done, total } = getPlanProgressCount(plan);
                return (
                  <Link key={plan.id} href={`/study-plan/${plan.id}`}
                    className="card p-5 hover:border-green-500/30 transition-all group">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                        style={{ background: plan.gradient }}>
                        {plan.icon}
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-sm group-hover:text-snetch-green transition-colors">{plan.name}</h3>
                        <p className="text-xs text-snetch-muted">Total Progress</p>
                      </div>
                    </div>
                    {/* Progress bar */}
                    <div className="h-2 rounded-full mb-2" style={{ background: "#1e1e2e" }}>
                      <div className="h-full rounded-full" style={{
                        width: `${(done / total) * 100}%`,
                        background: plan.gradient,
                        transition: "width 0.5s",
                      }} />
                    </div>
                    <p className="text-xs text-snetch-muted text-right">{done} / {total}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Featured Plans */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Featured</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {featured.map(plan => (
              <Link key={plan.id} href={`/study-plan/${plan.id}`}
                className="group relative overflow-hidden rounded-2xl transition-all hover:scale-[1.02] cursor-pointer"
                style={{ background: plan.gradient, minHeight: "180px" }}>
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all" />
                <div className="relative z-10 p-5 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-black text-white mb-1">{plan.name}</h3>
                    <p className="text-xs text-white/80">{plan.description}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-white/60">{plan.totalProblems} problems</span>
                    <span className="text-4xl opacity-30">{plan.icon}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* All Plans */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">All Study Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STUDY_PLANS.map(plan => {
              const { done, total } = getPlanProgressCount(plan);
              return (
                <Link key={plan.id} href={`/study-plan/${plan.id}`}
                  className="card p-5 hover:border-green-500/30 transition-all group flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
                    style={{ background: plan.gradient }}>
                    {plan.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-white group-hover:text-snetch-green transition-colors">{plan.name}</h3>
                    <p className="text-xs text-snetch-muted mb-2">{plan.description}</p>
                    <div className="h-1.5 rounded-full" style={{ background: "#1e1e2e" }}>
                      <div className="h-full rounded-full" style={{
                        width: `${total > 0 ? (done / total) * 100 : 0}%`,
                        background: plan.gradient,
                      }} />
                    </div>
                  </div>
                  <span className="text-xs text-snetch-muted shrink-0">{done}/{total}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Custom Plans */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">My Custom Plans</h2>
            <Link href="/study-plan/customize" className="btn-ghost text-xs">+ Create New</Link>
          </div>
          <CustomPlansList />
        </div>
      </main>
    </div>
  );
}

function CustomPlansList() {
  const [plans, setPlans] = useState<any[]>([]);
  useEffect(() => { setPlans(getCustomPlans()); }, []);

  if (plans.length === 0) {
    return (
      <div className="card p-8 text-center">
        <span className="text-3xl mb-3 block">📝</span>
        <p className="text-snetch-muted text-sm mb-3">No custom plans yet. Create one to organize your study!</p>
        <Link href="/study-plan/customize" className="btn-primary text-xs inline-flex">Create Custom Plan</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {plans.map(plan => (
        <Link key={plan.id} href={`/study-plan/customize?edit=${plan.id}`}
          className="card p-5 hover:border-green-500/30 transition-all">
          <h3 className="font-bold text-white mb-1">{plan.name}</h3>
          <p className="text-xs text-snetch-muted mb-2">{plan.description || "Custom study plan"}</p>
          <p className="text-xs" style={{ color: "#00ff88" }}>{plan.problems?.length || 0} problems</p>
        </Link>
      ))}
    </div>
  );
}
