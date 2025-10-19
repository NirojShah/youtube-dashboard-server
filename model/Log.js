import mongoose from "mongoose";

const logSchema = new mongoose.Schema(
  {
    event: String,
    action: String,
    details: Object,
  },
  { timestamps: true }
);

export default mongoose.model("Log", logSchema);
