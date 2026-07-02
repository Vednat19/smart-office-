const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();
const port = process.env.PORT || 5000;

const builtInSopDocument = `
Company SOP Summary
- Leave and vacation requests should be submitted at least 5 business days in advance.
- Remote work approval is required from the direct manager and should be requested before the workweek begins.
- Expense reimbursement must include receipts and be submitted within 14 days of purchase.
- Confidential client data must never be shared outside approved systems.
- Passwords must be stored in the company vault and changed every 90 days.
`;

function buildSopAnswer(question) {
  const normalizedQuestion = (question || "").toLowerCase();

  if (normalizedQuestion.includes("leave") || normalizedQuestion.includes("vacation")) {
    return "According to the built-in SOP, leave and vacation requests should be submitted at least 5 business days in advance.";
  }

  if (normalizedQuestion.includes("remote") || normalizedQuestion.includes("work from home")) {
    return "For remote work, approval is required from your direct manager and should be requested before the workweek begins.";
  }

  if (normalizedQuestion.includes("expense") || normalizedQuestion.includes("reimbursement")) {
    return "Expense reimbursement requires receipts and must be submitted within 14 days of purchase.";
  }

  if (normalizedQuestion.includes("password") || normalizedQuestion.includes("security")) {
    return "Passwords must be stored in the company vault and changed every 90 days.";
  }

  if (normalizedQuestion.includes("data") || normalizedQuestion.includes("confidential")) {
    return "Confidential client data must never be shared outside approved systems.";
  }

  return `I’m answering from the built-in SOP document. ${builtInSopDocument.trim()}`;
}

app.use(cors());
app.use(express.json());

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  next(err);
});

const upload = multer({ storage: multer.memoryStorage() });

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/upload", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  res.json({
    success: true,
    fileName: req.file.originalname,
    size: req.file.size,
    message: "File received by backend",
  });
});

app.post("/api/chat", (req, res) => {
  const { question } = req.body;

  if (!question || typeof question !== "string" || !question.trim()) {
    return res.status(400).json({
      error: "Question is required",
      answer: "Please ask a question about the SOP.",
    });
  }

  res.json({
    answer: buildSopAnswer(question),
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
