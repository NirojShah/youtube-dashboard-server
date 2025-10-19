import express from "express";
import Log from "../model/Log.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  try {
    const logs = await Log.find().sort({ createdAt: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
