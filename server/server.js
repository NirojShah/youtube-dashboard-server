import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import videoRoutes from "./controller/videoController.js";
import commentRoutes from "./controller/commentController.js";
import noteRoutes from "./controller/noteController.js";
import logRoutes from "./controller/logController.js";
import router from "./route.js/auth.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI, {
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Mongo Error:", err));

// Routes
app.use("/api/video", videoRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/logs", logRoutes);
app.use("/auth",router)

app.get("/", (req, res) => {
  res.send("YouTube Dashboard API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
