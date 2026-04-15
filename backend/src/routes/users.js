const express = require("express");
const auth    = require("../middleware/auth");
const db      = require("../db");

const router = express.Router();

// ── GET /api/users/profile ──
router.get("/profile", auth, async (req, res) => {
  try {
    const userResult = await db.query(
      "SELECT id, name, email, created_at FROM users WHERE id = $1",
      [req.user.id]
    );
    if (userResult.rows.length === 0) return res.status(404).json({ error: "User not found" });

    const statsResult = await db.query(
      `SELECT
        COUNT(DISTINCT s.problem_id) FILTER (WHERE s.status = 'accepted') AS solved,
        COUNT(*) AS total_submissions,
        COUNT(*) FILTER (WHERE s.status = 'accepted') AS accepted,
        COUNT(DISTINCT s.problem_id) FILTER (WHERE s.status = 'accepted' AND p.difficulty = 'easy')   AS easy_solved,
        COUNT(DISTINCT s.problem_id) FILTER (WHERE s.status = 'accepted' AND p.difficulty = 'medium') AS medium_solved,
        COUNT(DISTINCT s.problem_id) FILTER (WHERE s.status = 'accepted' AND p.difficulty = 'hard')   AS hard_solved
       FROM submissions s
       JOIN problems p ON s.problem_id = p.id
       WHERE s.user_id = $1`,
      [req.user.id]
    );

    res.json({
      user:  userResult.rows[0],
      stats: statsResult.rows[0],
    });
  } catch (err) {
    console.error("[GET /users/profile]", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ── GET /api/users/stats ──
router.get("/stats", auth, async (req, res) => {
  try {
    // Streak calculation
    const activityResult = await db.query(
      `SELECT DISTINCT DATE(created_at) AS day
       FROM submissions
       WHERE user_id = $1 AND status = 'accepted'
       ORDER BY day DESC`,
      [req.user.id]
    );

    let streak = 0;
    let today  = new Date();
    today.setHours(0, 0, 0, 0);

    for (const row of activityResult.rows) {
      const day = new Date(row.day);
      const diff = Math.floor((today - day) / 86400000);
      if (diff === streak) streak++;
      else break;
    }

    res.json({ streak, activity: activityResult.rows });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// ── GET /api/users/leaderboard ──
router.get("/leaderboard", async (_req, res) => {
  try {
    const result = await db.query(
      `SELECT u.id, u.name,
        COUNT(DISTINCT s.problem_id) FILTER (WHERE s.status = 'accepted') AS solved,
        (COUNT(DISTINCT s.problem_id) FILTER (WHERE s.status = 'accepted') * 100) AS score
       FROM users u
       LEFT JOIN submissions s ON u.id = s.user_id
       GROUP BY u.id, u.name
       ORDER BY score DESC
       LIMIT 100`
    );
    res.json({ leaders: result.rows.map((r, i) => ({ ...r, rank: i + 1 })) });
  } catch {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
