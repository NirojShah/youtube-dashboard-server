import express from "express";
import Note from "../model/Note.js";
import Log from "../model/Log.js";

const router = express.Router();

// Add a note
router.post("/", async (req, res) => {
  const { title, content, tags } = req.body;
  try {
    const note = await Note.create({ title, content, tags });
    await Log.create({ event: "ADD_NOTE", action: "POST", details: { title } });
    res.json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all notes
router.get("/", async (_req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Search notes by tag
router.get("/search", async (req, res) => {
  const { tag } = req.query;
  try {
    const notes = await Note.find({ tags: { $in: [tag] } });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete a note
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await Note.findByIdAndDelete(id);
    await Log.create({ event: "DELETE_NOTE", action: "DELETE", details: { id } });
    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
