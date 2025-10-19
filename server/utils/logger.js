import Log from "../model/Log.js";

export const recordLog = async (event, action, details) => {
  try {
    await Log.create({ event, action, details });
  } catch (err) {
    console.error("Log error:", err.message);
  }
};
