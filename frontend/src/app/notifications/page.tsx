"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { getNotifications, markNotificationRead, markAllNotificationsRead, addNotification, type Notification } from "@/lib/pointsSystem";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    // Seed some notifications if none exist
    let notifs = getNotifications();
    if (notifs.length === 0) {
      const seeds: Omit<Notification, "id" | "timestamp" | "read">[] = [
        { type: "daily", title: "Daily Challenge Available", message: "Today's daily challenge is ready! Solve it for bonus points.", icon: "📅" },
        { type: "streak", title: "Keep Your Streak!", message: "You're on a 3-day solving streak. Don't break it!", icon: "🔥" },
        { type: "badge", title: "New Badge Earned", message: "You earned the 'First Blood' badge for solving your first problem!", icon: "🏅" },
        { type: "contest", title: "Weekly Contest #42", message: "The weekly contest starts in 2 hours. Register now!", icon: "⚡" },
        { type: "system", title: "Welcome to SnetchCode!", message: "Start solving problems, earn points, and climb the leaderboard.", icon: "🎉" },
        { type: "points", title: "Points Earned", message: "You earned 25 points for solving a medium difficulty problem.", icon: "🪙" },
        { type: "quest", title: "Quest Update", message: "New adventure 'Graph Galaxy' is now available!", icon: "🌌" },
      ];
      seeds.forEach(s => addNotification(s));
      notifs = getNotifications();
    }
    setNotifications(notifs);
  }, []);

  const handleMarkRead = (id: string) => {
    markNotificationRead(id);
    setNotifications(getNotifications());
  };

  const handleMarkAllRead = () => {
    markAllNotificationsRead();
    setNotifications(getNotifications());
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const typeColors: Record<string, string> = {
    badge: "#fbbf24",
    streak: "#f97316",
    contest: "#a855f7",
    quest: "#06b6d4",
    system: "#00ff88",
    points: "#fbbf24",
    daily: "#4ade80",
  };

  const formatTime = (timestamp: string) => {
    const diff = Date.now() - new Date(timestamp).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "Just now";
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div style={{ background: "#0a0a0f", minHeight: "100vh" }}>
      <Navbar />
      <Sidebar />
      <main className="page-content">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-black text-white mb-1">🔔 Notifications</h1>
            <p className="text-snetch-muted text-sm">{unreadCount > 0 ? `${unreadCount} unread` : "All caught up!"}</p>
          </div>
          {unreadCount > 0 && (
            <button onClick={handleMarkAllRead} className="btn-ghost text-xs">Mark all read</button>
          )}
        </div>

        <div className="space-y-2">
          {notifications.map((notif) => (
            <div key={notif.id}
              className="card p-4 flex items-start gap-4 transition-all cursor-pointer hover:bg-white/[0.02]"
              onClick={() => handleMarkRead(notif.id)}
              style={{
                borderColor: !notif.read ? `${typeColors[notif.type] || "#00ff88"}30` : undefined,
                background: !notif.read ? `${typeColors[notif.type] || "#00ff88"}05` : undefined,
              }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                style={{ background: `${typeColors[notif.type] || "#00ff88"}15` }}>
                {notif.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="font-bold text-white text-sm">{notif.title}</h3>
                  {!notif.read && <span className="w-2 h-2 rounded-full shrink-0" style={{ background: typeColors[notif.type] || "#00ff88" }} />}
                </div>
                <p className="text-xs text-snetch-muted">{notif.message}</p>
              </div>
              <span className="text-xs text-snetch-muted shrink-0">{formatTime(notif.timestamp)}</span>
            </div>
          ))}
          {notifications.length === 0 && (
            <div className="card p-12 text-center">
              <span className="text-4xl block mb-3">🔕</span>
              <p className="text-snetch-muted text-sm">No notifications yet.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
