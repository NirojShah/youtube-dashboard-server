import React from "react";
import VideoDashboard from "./component/VideoDashboard";
import CommentsPanel from "./component/CommentsPanel";
import NotesManager from "./component/NotesManager";


const VIDEO_ID = "jO908y0x94c"; // Your uploaded video ID

const App = () => {
  return (
    <div style={{ maxWidth: "800px", margin: "auto", padding: "2rem" }}>
      <h1>YouTube Companion Dashboard</h1>
      <VideoDashboard videoId={VIDEO_ID} />
      <hr />
      <CommentsPanel videoId={VIDEO_ID} />
      <hr />
      <NotesManager />
    </div>
  );
};

export default App;
