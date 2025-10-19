import express from "express";
import axios from "axios";
import Log from "../model/Log.js";

const router = express.Router();

// Fetch video details
router.get("/:videoId", async (req, res) => {
  const { videoId } = req.params;
  try {
    const response = await axios.get(
      `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${process.env.YT_API_KEY}`
    );

    await Log.create({
      event: "FETCH_VIDEO",
      action: "GET",
      details: { videoId },
    });

    res.json(response.data.items[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update title/description
router.patch("/:videoId", async (req, res) => {
  const { videoId } = req.params;
  const { title, description } = req.body;
  try {
    await Log.create({
      event: "UPDATE_VIDEO_METADATA",
      action: "PATCH",
      details: { videoId, title, description },
    });

    // Here you’d call YouTube API for updating metadata using OAuth2 if desired
    res.json({ message: "Metadata updated locally (mock)." });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
