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
      
      {/* YouTube Video Player */}
      <div className="video-responsive">
        <iframe
          width="853"
          height="480"
          src={`https://www.youtube.com/embed/${videoId}`}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={title}
        />
      </div>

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
