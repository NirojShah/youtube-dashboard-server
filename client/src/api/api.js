const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const fetchVideoDetails = async (videoId) => {
  const res = await fetch(`${API_URL}/video/${videoId}`);
  if (!res.ok) throw new Error("Failed to fetch video details");
  return await res.json();
};

// Stub comments APIs (to be implemented)
export const fetchComments = async (videoId) => {
  const res = await fetch(`${API_URL}/comments/${videoId}`);
  if (!res.ok) throw new Error("Failed to fetch comments");
  return await res.json();
};


export const addNote = async (note) => {
  const res = await fetch(`${API_URL}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  });
  if (!res.ok) throw new Error("Failed to add note");
  return await res.json();
};

export const fetchNotes = async () => {
  const res = await fetch(`${API_URL}/notes`);
  if (!res.ok) throw new Error("Failed to fetch notes");
  return await res.json();
};

export const deleteComment = async (commentId) => {
  const res = await fetch(`${API_URL}/comments/${commentId}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete comment");
  return await res.json();
};

export const addComment = async ({ videoId, text }) => {
  const res = await fetch(`${API_URL}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ videoId, text }),
  });
  if (!res.ok) throw new Error("Failed to add comment");
  return await res.json();
};

export const replyComment = async ({ commentId, text, accessToken }) => {
  const res = await fetch(`${API_URL}/comments/reply`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ commentId, text, accessToken }),
  });
  if (!res.ok) throw new Error("Failed to reply");
  return await res.json();
};
