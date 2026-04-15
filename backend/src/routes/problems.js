const express = require("express");
const db      = require("../db");
const auth    = require("../middleware/auth");

const router = express.Router();

// ── GET /api/problems ──
router.get("/", async (req, res) => {
  try {
    const { difficulty, tag, search, limit = 50, offset = 0 } = req.query;
    let query  = "SELECT id, title, difficulty, tags, acceptance_rate FROM problems WHERE is_active = true";
    const vals = [];

    if (difficulty) { vals.push(difficulty);  query += ` AND difficulty = $${vals.length}`; }
    if (search)      { vals.push(`%${search}%`); query += ` AND title ILIKE $${vals.length}`; }
    if (tag)         { vals.push(tag); query += ` AND $${vals.length} = ANY(tags)`; }

    vals.push(Number(limit));
    vals.push(Number(offset));
    query += ` ORDER BY id LIMIT $${vals.length - 1} OFFSET $${vals.length}`;

    const result = await db.query(query, vals);
    const countQuery = "SELECT COUNT(*) FROM problems WHERE is_active = true";
    const count  = await db.query(countQuery);

    res.json({ problems: result.rows, total: parseInt(count.rows[0].count) });
  } catch (err) {
    console.error("[GET /problems]", err);
    res.status(500).json({ error: "Failed to fetch problems" });
  }
});

// ── GET /api/problems/:id ──
router.get("/:id", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT * FROM problems WHERE id = $1 AND is_active = true",
      [req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: "Problem not found" });

    const testCases = await db.query(
      "SELECT id, input, expected_output FROM test_cases WHERE problem_id = $1 AND is_sample = true",
      [req.params.id]
    );

    res.json({ ...result.rows[0], sample_test_cases: testCases.rows });
  } catch (err) {
    console.error("[GET /problems/:id]", err);
    res.status(500).json({ error: "Failed to fetch problem" });
  }
});

// ── GET /api/problems/:id/hints (auth protected) ──
router.get("/:id/hints", auth, async (req, res) => {
  try {
    const result = await db.query(
      "SELECT hint_order, content FROM problem_hints WHERE problem_id = $1 ORDER BY hint_order",
      [req.params.id]
    );
    res.json({ hints: result.rows });
  } catch {
    res.status(500).json({ error: "Failed to fetch hints" });
  }
});

module.exports = router;
