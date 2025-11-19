import { useState } from "react";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterColor, setFilterColor] = useState("all");

  const colors = [
    { name: "purple", hex: "#7c3aed" },
    { name: "pink", hex: "#ec4899" },
    { name: "blue", hex: "#3b82f6" },
    { name: "green", hex: "#10b981" },
    { name: "amber", hex: "#f59e0b" },
    { name: "red", hex: "#ef4444" },
    { name: "cyan", hex: "#06b6d4" },
    { name: "violet", hex: "#8b5cf6" },
    { name: "teal", hex: "#14b8a6" },
    { name: "orange", hex: "#f97316" },
  ];

  const addNote = () => {
    if (input.trim() === "") return;
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setNotes([
      ...notes,
      {
        id: Date.now(),
        text: input,
        color: randomColor.hex,
        colorName: randomColor.name,
        createdAt: new Date().toLocaleString(),
        pinned: false,
      },
    ]);
    setInput("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const togglePin = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note
      )
    );
  };

  const duplicateNote = (note) => {
    setNotes([
      ...notes,
      {
        ...note,
        id: Date.now(),
        createdAt: new Date().toLocaleString(),
      },
    ]);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addNote();
    }
  };

  const filteredNotes = notes
    .filter((note) =>
      note.text.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((note) => filterColor === "all" || note.colorName === filterColor)
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0e1a",
        padding: "40px 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .note-card {
          animation: fadeIn 0.4s ease-out;
        }
        * {
          box-sizing: border-box;
        }
        ::placeholder {
          color: #64748b;
        }
      `}</style>

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <header
          style={{
            textAlign: "center",
            marginBottom: "50px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "20px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                width: "70px",
                height: "70px",
                background: "#7c3aed",
                borderRadius: "20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "32px",
                color: "white",
              }}
            >
              <i className="fas fa-note-sticky"></i>
            </div>
            <h1
              style={{
                fontSize: "4.5rem",
                margin: 0,
                color: "#ffffff",
                fontWeight: "800",
                letterSpacing: "-3px",
              }}
            >
              ENotes
            </h1>
          </div>
          <p
            style={{
              color: "#a0aec0",
              fontSize: "1.3rem",
              margin: 0,
              fontWeight: "500",
            }}
          >
            <i className="fas fa-sparkles" style={{ marginRight: "8px" }}></i>
            Capture your thoughts with colors
          </p>
        </header>

        {/* Stats Bar */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginBottom: "30px",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "#151b2e",
              padding: "16px 24px",
              borderRadius: "12px",
              border: "1px solid #1f2937",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <i
              className="fas fa-clipboard-list"
              style={{ color: "#7c3aed", fontSize: "20px" }}
            ></i>
            <span style={{ color: "#e2e8f0", fontWeight: "600" }}>
              Total: {notes.length}
            </span>
          </div>
          <div
            style={{
              background: "#151b2e",
              padding: "16px 24px",
              borderRadius: "12px",
              border: "1px solid #1f2937",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <i
              className="fas fa-thumbtack"
              style={{ color: "#f59e0b", fontSize: "20px" }}
            ></i>
            <span style={{ color: "#e2e8f0", fontWeight: "600" }}>
              Pinned: {notes.filter((n) => n.pinned).length}
            </span>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div
          style={{
            background: "#151b2e",
            borderRadius: "16px",
            padding: "24px",
            marginBottom: "30px",
            border: "1px solid #1f2937",
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <div style={{ flex: "1", minWidth: "250px", position: "relative" }}>
            <i
              className="fas fa-search"
              style={{
                position: "absolute",
                left: "16px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#64748b",
              }}
            ></i>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search notes..."
              style={{
                width: "100%",
                padding: "12px 12px 12px 45px",
                fontSize: "1rem",
                borderRadius: "10px",
                border: "1px solid #2d3748",
                background: "#1a1f2e",
                color: "#e2e8f0",
                outline: "none",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
              onBlur={(e) => (e.target.style.borderColor = "#2d3748")}
            />
          </div>
          <select
            value={filterColor}
            onChange={(e) => setFilterColor(e.target.value)}
            style={{
              padding: "12px 16px",
              fontSize: "1rem",
              borderRadius: "10px",
              border: "1px solid #2d3748",
              background: "#1a1f2e",
              color: "#e2e8f0",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <option value="all">All Colors</option>
            {colors.map((color) => (
              <option key={color.name} value={color.name}>
                {color.name.charAt(0).toUpperCase() + color.name.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Input Section */}
        <div
          style={{
            background: "#151b2e",
            borderRadius: "20px",
            padding: "32px",
            marginBottom: "48px",
            border: "1px solid #1f2937",
          }}
        >
          <div style={{ position: "relative" }}>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Write something amazing..."
              style={{
                width: "100%",
                minHeight: "120px",
                padding: "20px",
                fontSize: "1.1rem",
                borderRadius: "12px",
                border: "1px solid #2d3748",
                background: "#1a1f2e",
                color: "#e2e8f0",
                resize: "vertical",
                fontFamily: "inherit",
                marginBottom: "16px",
                outline: "none",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
              onBlur={(e) => (e.target.style.borderColor = "#2d3748")}
            />
            <div
              style={{
                position: "absolute",
                bottom: "24px",
                right: "12px",
                color: "#64748b",
                fontSize: "0.9rem",
              }}
            >
              {input.length} characters
            </div>
          </div>
          <button
            onClick={addNote}
            style={{
              background: "#7c3aed",
              color: "white",
              border: "none",
              padding: "16px 32px",
              fontSize: "1.1rem",
              borderRadius: "12px",
              cursor: "pointer",
              fontWeight: "600",
              width: "100%",
              transition: "all 0.2s ease",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#6d28d9";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "#7c3aed";
              e.target.style.transform = "translateY(0)";
            }}
          >
            <i className="fas fa-plus"></i>
            Add Note
          </button>
        </div>

        {/* Notes Grid */}
        {filteredNotes.length > 0 ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className="note-card"
                style={{
                  background: "#151b2e",
                  borderRadius: "16px",
                  padding: "24px",
                  position: "relative",
                  border: `2px solid ${note.color}`,
                  transition: "all 0.3s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = `0 20px 40px ${note.color}33`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {note.pinned && (
                  <div
                    style={{
                      position: "absolute",
                      top: "-10px",
                      left: "20px",
                      background: "#f59e0b",
                      padding: "4px 12px",
                      borderRadius: "12px",
                      fontSize: "0.75rem",
                      fontWeight: "600",
                      color: "white",
                    }}
                  >
                    <i
                      className="fas fa-thumbtack"
                      style={{ marginRight: "6px" }}
                    ></i>
                    Pinned
                  </div>
                )}
                <div
                  style={{
                    width: "40px",
                    height: "4px",
                    background: note.color,
                    borderRadius: "2px",
                    marginBottom: "16px",
                  }}
                ></div>
                <p
                  style={{
                    color: "#e2e8f0",
                    fontSize: "1.05rem",
                    lineHeight: "1.6",
                    margin: "0 0 16px 0",
                    wordBreak: "break-word",
                  }}
                >
                  {note.text}
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.85rem",
                    color: "#64748b",
                    marginBottom: "16px",
                  }}
                >
                  <i className="fas fa-clock"></i>
                  {note.createdAt}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    justifyContent: "flex-end",
                  }}
                >
                  <button
                    onClick={() => togglePin(note.id)}
                    style={{
                      background: note.pinned ? "#f59e0b" : "#1f2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      cursor: "pointer",
                      color: "white",
                      transition: "all 0.2s ease",
                    }}
                    title={note.pinned ? "Unpin" : "Pin"}
                  >
                    <i className="fas fa-thumbtack"></i>
                  </button>
                  <button
                    onClick={() => duplicateNote(note)}
                    style={{
                      background: "#1f2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      cursor: "pointer",
                      color: "white",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "#3b82f6";
                      e.target.style.borderColor = "#3b82f6";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "#1f2937";
                      e.target.style.borderColor = "#374151";
                    }}
                    title="Duplicate"
                  >
                    <i className="fas fa-copy"></i>
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    style={{
                      background: "#1f2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      cursor: "pointer",
                      color: "white",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "#ef4444";
                      e.target.style.borderColor = "#ef4444";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "#1f2937";
                      e.target.style.borderColor = "#374151";
                    }}
                    title="Delete"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              background: "#151b2e",
              borderRadius: "20px",
              border: "2px dashed #2d3748",
            }}
          >
            <i
              className="fas fa-note-sticky"
              style={{
                fontSize: "64px",
                marginBottom: "16px",
                color: "#374151",
              }}
            ></i>
            <p
              style={{
                color: "#a0aec0",
                fontSize: "1.2rem",
                margin: 0,
              }}
            >
              {searchTerm || filterColor !== "all"
                ? "No notes found matching your filters"
                : "No notes yet. Start creating your first note!"}
            </p>
          </div>
        )}

        {/* Footer */}
        <footer
          style={{
            marginTop: "80px",
            paddingTop: "40px",
            borderTop: "1px solid #1f2937",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "#a0aec0",
                fontSize: "1rem",
              }}
            >
              <i className="fas fa-copyright"></i>
              <span>2025 ENotes. All rights reserved.</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "#e2e8f0",
                fontSize: "1.05rem",
                fontWeight: "500",
              }}
            >
              <i className="fas fa-code" style={{ color: "#7c3aed" }}></i>
              <span>Developed by</span>
              <span
                style={{
                  color: "#7c3aed",
                  fontWeight: "600",
                }}
              >
                K.V.K.Phani Kumar
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
