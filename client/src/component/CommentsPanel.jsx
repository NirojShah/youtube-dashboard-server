import React, { useEffect, useState } from "react";
import { fetchComments, addComment, replyComment, deleteComment } from "../api/api";

const CommentsPanel = ({ videoId, userAccessToken }) => {
  const [comments, setComments] = useState([]);
  const [error, setError] = useState("");
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState({});
  const [replyingTo, setReplyingTo] = useState(null);

  const loadComments = () => {
    fetchComments(videoId)
      .then(setComments)
      .catch(() => setError("Failed to load comments"));
  };

  useEffect(() => {
    loadComments();
  }, [videoId]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      await addComment({ videoId, text: newComment, accessToken: userAccessToken });
      setNewComment("");
      loadComments();
    } catch {
      setError("Failed to add comment");
    }
  };

  const handleReply = async (commentId) => {
    if (!replyText[commentId]?.trim()) return;
    try {
      await replyComment({
        commentId,
        text: replyText[commentId],
        accessToken: userAccessToken,
      });
      setReplyText((prev) => ({ ...prev, [commentId]: "" }));
      setReplyingTo(null);
      loadComments();
    } catch (err) {
      console.log(err);
      setError("Failed to reply");
    }
  };

  const handleDelete = async (commentId) => {
    try {
      await deleteComment(commentId, userAccessToken);
      loadComments();
    } catch {
      setError("Failed to delete comment");
    }
  };

  if (error) return <div>{error}</div>;
  if (!comments.length) return <div>No comments yet.</div>;

  return (
    <div>
      <h3>Comments</h3>
      <textarea
        rows="2"
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        placeholder="Add a comment"
      />
      <button onClick={handleAddComment}>Post Comment</button>
      <ul>
        {comments.map((comment) => (
          <li key={comment.id} style={{ marginBottom: "1rem" }}>
            <strong>{comment.authorDisplayName}:</strong>{" "}
            <span dangerouslySetInnerHTML={{ __html: comment.textDisplay }} />
            <br />
            <button onClick={() => setReplyingTo(comment.id)}>Reply</button>
            <button onClick={() => handleDelete(comment.id)}>Delete</button>
            {replyingTo === comment.id && (
              <div>
                <textarea
                  rows="1"
                  value={replyText[comment.id] || ""}
                  onChange={(e) =>
                    setReplyText((prev) => ({ ...prev, [comment.id]: e.target.value }))
                  }
                  placeholder="Write a reply"
                />
                <button onClick={() => handleReply(comment.id)}>Send Reply</button>
                <button onClick={() => setReplyingTo(null)}>Cancel</button>
              </div>
            )}
            {/* Replies */}
            {comment.replies.length > 0 && (
              <ul style={{ marginLeft: "1rem" }}>
                {comment.replies.map((reply) => (
                  <li key={reply.id}>
                    <strong>{reply.authorDisplayName}:</strong>{" "}
                    <span dangerouslySetInnerHTML={{ __html: reply.textDisplay }} />
                    <button onClick={() => handleDelete(reply.id)}>Delete</button>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CommentsPanel;
