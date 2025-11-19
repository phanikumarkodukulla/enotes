function NoteInput({ input, setInput, addNote }) {
  const lines = input.split("\n").length;
  if (lines > 3) {
    setInput(input.split("\n").slice(0, 3).join("\n"));
  }
  return (
    <div>
      <textarea
        className="note-input"
        rows={lines}
        placeholder="Write your note..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      ></textarea>

      <button onClick={addNote}>Add Note</button>
    </div>
  );
}

export default NoteInput;
