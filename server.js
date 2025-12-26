const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// Health check
app.get("/health", (req, res) => {
  return res.json({ status: "Backend running" });
});

// Transcript (mock) - returns a longer mock transcript for testing
app.post("/transcript", (req, res) => {
  const { video_id } = req.body || {};

  if (!video_id) {
    return res.status(400).json({ status: "error", message: "video_id is required" });
  }

  const transcript = `In this mock transcript we simulate a typical long-form YouTube video discussing technical topics, workflows, and practical tips. The speaker begins by introducing the problem space and why automation matters. They discuss background context, common pitfalls, and then move into several illustrative examples that demonstrate the recommended approach. Throughout the talk there are multiple transitions where the presenter summarizes key points and highlights actionable steps viewers can take immediately.

Later, the presenter walks through a case study showing how to identify the highest-impact tasks, prioritize them, and measure results. The narration includes short anecdotes, clarifying examples, and a brief recap at the end to reinforce the most important lessons. Timestamps and markers are present so downstream tools can extract relevant clips for highlights and share snippets for promotional use.`;

  return res.json({ video_id, transcript, status: "success" });
});

// Highlight detection (mock) - returns 3-5 timestamps, each 15-60s long
app.post("/highlight-detection", (req, res) => {
  const { video_id, transcript } = req.body || {};

  if (!video_id || !transcript) {
    return res.status(400).json({ status: "error", message: "video_id and transcript are required" });
  }

  // Mock timestamps (start/end in seconds) - durations between 15 and 60 seconds
  const timestamps = [
    { start: 12, end: 40, reason: "Opening summary" },
    { start: 85, end: 130, reason: "Key concept explained" },
    { start: 210, end: 260, reason: "Live demo" },
    { start: 300, end: 345, reason: "Conclusion and next steps" }
  ];

  return res.json({ video_id, timestamps, status: "success" });
});

// Process clips (mock) - generate fake clip URLs based on video_id and timestamps
app.post("/process-clips", (req, res) => {
  const { video_id, timestamps } = req.body || {};

  if (!video_id || !Array.isArray(timestamps)) {
    return res.status(400).json({ status: "error", message: "video_id and timestamps array are required" });
  }

  const clip_urls = timestamps.map((t, i) => {
    const start = typeof t.start === "number" ? t.start : i * 30 + 1;
    const end = typeof t.end === "number" ? t.end : start + 30;
    // Fake, deterministic URL based on video_id and timestamp
    return `https://cdn.example.com/${encodeURIComponent(video_id)}/clips/${encodeURIComponent(video_id)}_clip_${i + 1}_${start}-${end}.mp4`;
  });

  return res.json({ video_id, clip_urls, status: "success" });
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
});
