import express from "express";
import axios from "axios";
import Log from "../model/Log.js";

const router = express.Router();

// Add a comment
router.post("/", async (req, res) => {
  const { videoId, text } = req.body;
  try {
    await Log.create({ event: "ADD_COMMENT", action: "POST", details: { videoId, text } });
    res.json({ message: "Comment added (mock)." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Reply to a comment
router.post("/reply", async (req, res) => {
  const { commentId, text } = req.body;
  try {
    await Log.create({ event: "REPLY_COMMENT", action: "POST", details: { commentId, text } });
    res.json({ message: "Reply posted (mock)." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete a comment
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await Log.create({ event: "DELETE_COMMENT", action: "DELETE", details: { id } });
    res.json({ message: "Comment deleted (mock)." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
