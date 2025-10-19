import React, { useState, useEffect } from "react";
import { fetchNotes, addNote } from "../api/api";

const NotesManager = () => {
  const [notes, setNotes] = useState([]);
  const [noteText, setNoteText] = useState("");

  useEffect(() => {
    fetchNotes().then(setNotes);
  }, []);

  const handleAddNote = async () => {
    if (!noteText.trim()) return;
    const newNote = await addNote({ title: "Note", content: noteText, tags: [] });
    setNotes((prev) => [newNote, ...prev]);
    setNoteText("");
  };

  return (
    <div>
      <h3>Notes</h3>
      <textarea
        rows="3"
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        placeholder="Write your note here"
      />
      <button onClick={handleAddNote}>Add Note</button>
      <ul>
        {notes.map((n) => (
          <li key={n._id}>{n.content}</li>
        ))}
      </ul>
    </div>
  );
};

export default NotesManager;
