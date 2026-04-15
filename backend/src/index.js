require("dotenv").config();
const express      = require("express");
const cors         = require("cors");
const helmet       = require("helmet");
const morgan       = require("morgan");
const rateLimit    = require("express-rate-limit");

const authRouter        = require("./routes/auth");
const problemsRouter    = require("./routes/problems");
const submissionsRouter = require("./routes/submissions");
const usersRouter       = require("./routes/users");
const chatRouter        = require("./routes/chat");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Security ──
app.use(helmet());
app.use(cors({
  origin: ["http://localhost:3000", "https://snetchcode.io"],
  credentials: true,
}));
app.use(morgan("dev"));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

// ── Rate limiting ──
const limiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max:      Number(process.env.RATE_LIMIT_MAX) || 100,
  message:  { error: "Too many requests, please slow down." },
  standardHeaders: true,
  legacyHeaders:   false,
});
app.use("/api/", limiter);

// ── Routes ──
app.use("/api/auth",        authRouter);
app.use("/api/problems",    problemsRouter);
app.use("/api",             submissionsRouter);  // /api/run, /api/submit, /api/submissions
app.use("/api/users",       usersRouter);
app.use("/api/chat",        chatRouter);

// ── Health check ──
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString(), service: "SnetchCode API" });
});

// ── 404 ──
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ── Global error handler ──
app.use((err, _req, res, _next) => {
  console.error("[ERROR]", err.message);
  res.status(err.status || 500).json({ error: err.message || "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════╗
║   SnetchCode API — v1.0.0            ║
║   Running on http://localhost:${PORT}   ║
║   S.N.E.T.C.H AI — ONLINE           ║
╚══════════════════════════════════════╝
  `);
});

module.exports = app;
