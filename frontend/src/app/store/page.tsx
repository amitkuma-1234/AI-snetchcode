"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { getPoints, spendPoints } from "@/lib/pointsSystem";
import toast from "react-hot-toast";

const PRODUCTS = [
  { id: "tshirt", name: "SnetchCode T-Shirt", desc: "Premium cotton tee with SnetchCode logo", points: 500, emoji: "👕", color: "#00ff88" },
  { id: "cap", name: "SnetchCode Cap", desc: "Snapback cap with embroidered logo", points: 300, emoji: "🧢", color: "#00d4ff" },
  { id: "notebook", name: "Algorithm Notebook", desc: "Lined notebook for DSA notes & diagrams", points: 200, emoji: "📓", color: "#a855f7" },
  { id: "pen", name: "Code Pen Set", desc: "Set of 3 premium pens with code quotes", points: 100, emoji: "🖊️", color: "#fbbf24" },
  { id: "jersey", name: "SnetchCode Jersey", desc: "Full-print coding jersey with rank badge", points: 1000, emoji: "🏆", color: "#f97316" },
  { id: "laptop", name: "Laptop Sticker Pack", desc: "10 premium die-cut stickers for your laptop", points: 150, emoji: "💻", color: "#ec4899" },
  { id: "phone", name: "Phone Case", desc: "SnetchCode branded phone case (fits most phones)", points: 400, emoji: "📱", color: "#06b6d4" },
  { id: "hoodie", name: "SnetchCode Hoodie", desc: "Premium pullover hoodie with glow-in-dark logo", points: 800, emoji: "🧥", color: "#8b5cf6" },
  { id: "mug", name: "Debug Mug", desc: '"I don\'t always test my code, but when I do..."', points: 250, emoji: "☕", color: "#10b981" },
  { id: "mousepad", name: "XL Desk Mat", desc: "Full-size desk mat with algorithm cheat sheet", points: 350, emoji: "🖱️", color: "#f43f5e" },
];

export default function StorePage() {
  const [points, setPoints] = useState(0);
  const [orders, setOrders] = useState<string[]>([]);

  useEffect(() => {
    setPoints(getPoints());
    try {
      setOrders(JSON.parse(localStorage.getItem("snetchcode_orders") || "[]"));
    } catch {}
  }, []);

  const handleBuy = (product: typeof PRODUCTS[0]) => {
    if (points < product.points) {
      toast.error(`Not enough points! You need ${product.points - points} more.`);
      return;
    }
    const success = spendPoints(product.points, `Purchased: ${product.name}`);
    if (success) {
      setPoints(getPoints());
      const newOrders = [...orders, product.id];
      setOrders(newOrders);
      localStorage.setItem("snetchcode_orders", JSON.stringify(newOrders));
      toast.success(`🎉 ${product.name} redeemed! Check your email for details.`);
    }
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">🛍️ Store</h1>
            <p className="text-snetch-muted text-sm">Redeem your points for exclusive SnetchCode merchandise</p>
          </div>
          <div className="card p-4 flex items-center gap-3">
            <span className="text-3xl">🪙</span>
            <div>
              <p className="text-2xl font-black" style={{ color: "#fbbf24" }}>{points.toLocaleString()}</p>
              <p className="text-xs text-snetch-muted">Available Points</p>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {PRODUCTS.map((product) => {
            const canAfford = points >= product.points;
            const owned = orders.includes(product.id);
            return (
              <div key={product.id}
                className="card overflow-hidden group hover:scale-[1.02] transition-all duration-300"
                style={{ borderColor: owned ? "rgba(74,222,128,0.3)" : undefined }}>
                {/* Product image area */}
                <div className="h-40 flex items-center justify-center relative"
                  style={{ background: `linear-gradient(135deg, ${product.color}15, ${product.color}05)` }}>
                  <span className="text-7xl group-hover:scale-110 transition-transform duration-300">{product.emoji}</span>
                  {owned && (
                    <div className="absolute top-3 right-3 text-xs px-2 py-1 rounded-full font-bold"
                      style={{ background: "rgba(74,222,128,0.2)", color: "#4ade80" }}>
                      ✓ Owned
                    </div>
                  )}
                </div>
                {/* Product details */}
                <div className="p-4">
                  <h3 className="font-bold text-white text-sm mb-1">{product.name}</h3>
                  <p className="text-xs text-snetch-muted mb-3 leading-relaxed">{product.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-sm" style={{ color: "#fbbf24" }}>
                      🪙 {product.points}
                    </span>
                    <button
                      onClick={() => handleBuy(product)}
                      disabled={owned}
                      className="text-xs font-bold px-4 py-2 rounded-lg transition-all"
                      style={{
                        background: owned ? "rgba(74,222,128,0.1)" : canAfford ? "linear-gradient(135deg, #00ff88, #00d4ff)" : "rgba(255,255,255,0.06)",
                        color: owned ? "#4ade80" : canAfford ? "#0a0a0f" : "#555",
                        cursor: owned ? "default" : canAfford ? "pointer" : "not-allowed",
                        opacity: owned ? 0.7 : 1,
                      }}>
                      {owned ? "✓ Redeemed" : canAfford ? "Redeem" : "Not enough"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* How to earn points */}
        <div className="card p-6 mt-8">
          <h2 className="text-lg font-bold text-white mb-4">💡 How to Earn Points</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { action: "Solve Easy", points: "+10", icon: "🟢" },
              { action: "Solve Medium", points: "+25", icon: "🟡" },
              { action: "Solve Hard", points: "+50", icon: "🔴" },
              { action: "Daily Challenge", points: "+15", icon: "📅" },
              { action: "7-Day Streak", points: "+100", icon: "🔥" },
              { action: "Quest Boss", points: "+75", icon: "👑" },
              { action: "Contest Top 10", points: "+200", icon: "🏆" },
              { action: "Contest Win", points: "+500", icon: "🥇" },
            ].map((item, i) => (
              <div key={i} className="p-3 rounded-lg text-center" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid #1e1e2e" }}>
                <span className="text-xl">{item.icon}</span>
                <p className="text-xs text-white font-medium mt-1">{item.action}</p>
                <p className="text-xs font-mono" style={{ color: "#fbbf24" }}>{item.points}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
