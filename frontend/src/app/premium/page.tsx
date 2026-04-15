"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { isPremium, setPremium } from "@/lib/pointsSystem";
import toast from "react-hot-toast";

const PLANS = [
  { id: "monthly", name: "Monthly", price: "$9.99", period: "/month", savings: null, popular: false },
  { id: "annual", name: "Annual", price: "$79.99", period: "/year", savings: "Save 33%", popular: true },
  { id: "lifetime", name: "Lifetime", price: "$199.99", period: "one-time", savings: "Best Value", popular: false },
];

const FEATURES = [
  { name: "Access all 3800+ problems", free: true, premium: true },
  { name: "Code editor & submission", free: true, premium: true },
  { name: "Basic AI hints", free: true, premium: true },
  { name: "Leaderboard access", free: true, premium: true },
  { name: "Premium problems (locked)", free: false, premium: true },
  { name: "Editorial solutions", free: false, premium: true },
  { name: "Advanced AI coaching", free: false, premium: true },
  { name: "Priority judge queue", free: false, premium: true },
  { name: "No advertisements", free: false, premium: true },
  { name: "Exclusive contests", free: false, premium: true },
  { name: "Premium badge & profile flair", free: false, premium: true },
  { name: "Company-specific problems", free: false, premium: true },
  { name: "Download solutions", free: false, premium: true },
  { name: "2x points earning", free: false, premium: true },
];

export default function PremiumPage() {
  const [currentPremium, setCurrentPremium] = useState(() => isPremium());
  const [selectedPlan, setSelectedPlan] = useState("annual");

  const handleSubscribe = () => {
    setPremium(true);
    setCurrentPremium(true);
    toast.success("🎉 Welcome to SnetchCode Premium! All features unlocked.");
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        {/* Hero */}
        <div className="text-center mb-12 pt-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{ background: "linear-gradient(135deg, rgba(251,191,36,0.15), rgba(249,115,22,0.1))", border: "1px solid rgba(251,191,36,0.3)" }}>
            <span className="text-lg">⭐</span>
            <span className="text-sm font-bold" style={{ color: "#fbbf24" }}>SnetchCode Premium</span>
          </div>
          <h1 className="text-4xl font-black text-white mb-3">
            Unlock your full <span style={{ background: "linear-gradient(135deg, #fbbf24, #f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>potential</span>
          </h1>
          <p className="text-snetch-muted max-w-lg mx-auto">
            Get access to premium problems, editorial solutions, advanced AI coaching, and exclusive features to ace your interviews.
          </p>
        </div>

        {currentPremium ? (
          <div className="card p-8 text-center max-w-md mx-auto mb-12" style={{ border: "1px solid rgba(251,191,36,0.3)", background: "rgba(251,191,36,0.03)" }}>
            <span className="text-5xl block mb-3">👑</span>
            <h2 className="text-2xl font-black text-white mb-2">You&apos;re Premium!</h2>
            <p className="text-snetch-muted text-sm">All premium features are unlocked. Happy coding!</p>
          </div>
        ) : (
          <>
            {/* Pricing Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
              {PLANS.map((plan) => (
                <button key={plan.id} onClick={() => setSelectedPlan(plan.id)}
                  className="card p-6 text-center transition-all hover:scale-[1.02] relative"
                  style={{
                    borderColor: selectedPlan === plan.id ? "rgba(251,191,36,0.5)" : undefined,
                    background: selectedPlan === plan.id ? "rgba(251,191,36,0.03)" : undefined,
                  }}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs px-3 py-1 rounded-full font-bold"
                      style={{ background: "linear-gradient(135deg, #fbbf24, #f97316)", color: "#0a0a0f" }}>
                      Most Popular
                    </div>
                  )}
                  <h3 className="font-bold text-white mb-2 mt-2">{plan.name}</h3>
                  <p className="text-3xl font-black mb-1" style={{ color: "#fbbf24" }}>{plan.price}</p>
                  <p className="text-xs text-snetch-muted mb-2">{plan.period}</p>
                  {plan.savings && (
                    <span className="text-xs px-2 py-1 rounded-full" style={{ background: "rgba(74,222,128,0.15)", color: "#4ade80" }}>
                      {plan.savings}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="text-center mb-12">
              <button onClick={handleSubscribe} className="text-lg font-bold px-8 py-3.5 rounded-xl transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, #fbbf24, #f97316)", color: "#0a0a0f", boxShadow: "0 0 30px rgba(251,191,36,0.3)" }}>
                🚀 Subscribe to Premium
              </button>
            </div>
          </>
        )}

        {/* Feature Comparison */}
        <div className="card overflow-hidden max-w-2xl mx-auto">
          <div className="p-5" style={{ background: "rgba(255,255,255,0.02)" }}>
            <h2 className="text-lg font-bold text-white text-center">Feature Comparison</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid #1e1e2e" }}>
                <th className="text-left px-5 py-3 text-snetch-muted font-medium">Feature</th>
                <th className="text-center px-5 py-3 text-snetch-muted font-medium w-24">Free</th>
                <th className="text-center px-5 py-3 font-medium w-24" style={{ color: "#fbbf24" }}>Premium</th>
              </tr>
            </thead>
            <tbody>
              {FEATURES.map((f, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #1a1a28" }}>
                  <td className="px-5 py-3 text-white">{f.name}</td>
                  <td className="px-5 py-3 text-center">{f.free ? <span style={{ color: "#4ade80" }}>✓</span> : <span className="text-snetch-muted">—</span>}</td>
                  <td className="px-5 py-3 text-center"><span style={{ color: "#fbbf24" }}>✓</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
