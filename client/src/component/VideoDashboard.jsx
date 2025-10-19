import React, { useEffect, useState } from "react";
import { fetchVideoDetails } from "../api/api";

const VideoDashboard = ({ videoId }) => {
  const [video, setVideo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchVideoDetails(videoId)
      .then(setVideo)
      .catch(() => setError("Failed to load video details"));
  }, [videoId]);

  if (error) return <div className="error">{error}</div>;
  if (!video) return <div>Loading video details...</div>;

  const {
    snippet: { title, description, thumbnails, channelTitle },
    statistics,
  } = video;

  return (
    <div>
      <h2>{title}</h2>
      <img src={thumbnails.high.url} alt={`Thumbnail of ${title}`} />
      <p>{description}</p>
      <p>
        Channel: <strong>{channelTitle}</strong>
      </p>
      <p>Views: {statistics.viewCount}</p>
      <p>Likes: {statistics.likeCount}</p>
    </div>
  );
};

export default VideoDashboard;
