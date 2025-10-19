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
  const { commentId, text, accessToken } = req.body;

  console.log({commentId,text,accessToken})
  try {
    await Log.create({ event: "REPLY_COMMENT", action: "POST", details: { commentId, text } });
    const response = await axios.post(
      "https://youtube.googleapis.com/youtube/v3/comments?part=snippet",
      {
        snippet: {
          parentId: commentId,
          textOriginal: text
        }
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json"
        }
      }
    );
    res.json(response.data);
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


router.get("/:videoId", async (req, res) => {
  const { videoId } = req.params;
  try {
    const response = await axios.get(
      `https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&videoId=${videoId}&key=${process.env.YT_API_KEY}`
    );
    await Log.create({ event: "FETCH_COMMENTS", action: "GET", details: { videoId } });

    // Format comments and replies
    const comments = response.data.items.map((item) => {
      const topComment = item.snippet.topLevelComment.snippet;
      const replies = item.replies?.comments.map((reply) => ({
        id: reply.id,
        authorDisplayName: reply.snippet.authorDisplayName,
        textDisplay: reply.snippet.textDisplay,
        publishedAt: reply.snippet.publishedAt,
      })) || [];

      return {
        id: item.id,
        authorDisplayName: topComment.authorDisplayName,
        textDisplay: topComment.textDisplay,
        publishedAt: topComment.publishedAt,
        replies,
      };
    });

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});




export default router;
