function NoteCard({ note, index, deleteNote }) {
  return (
    <div className="note-card">
      <p>{note}</p>
      <button onClick={() => deleteNote(index)} style={{ marginTop: "10px" }}>
        Delete
      </button>
    </div>
  );
}

export default NoteCard;
