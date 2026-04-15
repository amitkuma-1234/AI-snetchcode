// ── SnetchCode Points System ──

const POINTS_KEY = "snetchcode_points";
const POINTS_LOG_KEY = "snetchcode_points_log";

export interface PointsEntry {
  amount: number;
  reason: string;
  timestamp: string;
}

export function getPoints(): number {
  if (typeof window === "undefined") return 0;
  try { return parseInt(localStorage.getItem(POINTS_KEY) || "0"); } catch { return 0; }
}

export function addPoints(amount: number, reason: string = "Problem solved") {
  const current = getPoints();
  localStorage.setItem(POINTS_KEY, String(current + amount));
  // Log the transaction
  const log = getPointsLog();
  log.unshift({ amount, reason, timestamp: new Date().toISOString() });
  localStorage.setItem(POINTS_LOG_KEY, JSON.stringify(log.slice(0, 100)));
}

export function spendPoints(amount: number, reason: string = "Store purchase"): boolean {
  const current = getPoints();
  if (current < amount) return false;
  localStorage.setItem(POINTS_KEY, String(current - amount));
  const log = getPointsLog();
  log.unshift({ amount: -amount, reason, timestamp: new Date().toISOString() });
  localStorage.setItem(POINTS_LOG_KEY, JSON.stringify(log.slice(0, 100)));
  return true;
}

export function getPointsLog(): PointsEntry[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(POINTS_LOG_KEY) || "[]"); } catch { return []; }
}

// Points rewards
export const POINTS_REWARDS = {
  easy: 10,
  medium: 25,
  hard: 50,
  dailyChallenge: 15,
  streak3: 30,
  streak7: 100,
  streak30: 500,
  questLevel: 20,
  questBoss: 75,
  contestParticipation: 50,
  contestTop10: 200,
  contestWin: 500,
};

// Notification types
export interface Notification {
  id: string;
  type: "badge" | "streak" | "contest" | "quest" | "system" | "points" | "daily";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  icon: string;
}

const NOTIF_KEY = "snetchcode_notifications";

export function getNotifications(): Notification[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(NOTIF_KEY) || "[]"); } catch { return []; }
}

export function addNotification(notif: Omit<Notification, "id" | "timestamp" | "read">) {
  const list = getNotifications();
  list.unshift({
    ...notif,
    id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
    read: false,
  });
  localStorage.setItem(NOTIF_KEY, JSON.stringify(list.slice(0, 50)));
}

export function markNotificationRead(id: string) {
  const list = getNotifications();
  const item = list.find(n => n.id === id);
  if (item) item.read = true;
  localStorage.setItem(NOTIF_KEY, JSON.stringify(list));
}

export function markAllNotificationsRead() {
  const list = getNotifications();
  list.forEach(n => n.read = true);
  localStorage.setItem(NOTIF_KEY, JSON.stringify(list));
}

export function getUnreadCount(): number {
  return getNotifications().filter(n => !n.read).length;
}

// Premium status
export function isPremium(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem("snetchcode_premium") === "true";
}

export function setPremium(val: boolean) {
  localStorage.setItem("snetchcode_premium", val ? "true" : "false");
}
