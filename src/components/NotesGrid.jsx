import NoteCard from "./NoteCard";

function NotesGrid({ notes, deleteNote }) {
  return (
    <div className="notes-container">
      {notes.map((note, index) => (
        <NoteCard
          key={index}
          note={note}
          index={index}
          deleteNote={deleteNote}
        />
      ))}
    </div>
  );
}

export default NotesGrid;
