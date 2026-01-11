import { useState, useEffect } from "react";
import "./App.css";
import Draggable from "react-draggable";
import { v4 as uuidv4 } from "uuid";
import randomColor from "randomcolor";

function App() {
  const [notice, setNotice] = useState({ title: "", description: "", date: "" });
  const [notices, setNotices] = useState(
    JSON.parse(localStorage.getItem("notices")) || []
  );

  useEffect(() => {
    localStorage.setItem("notices", JSON.stringify(notices));
  }, [notices]);

  const addNotice = () => {
    if (!notice.title.trim() || !notice.date) {
      alert("Please add a title and date!");
      return;
    }
    const newNotice = {
      id: uuidv4(),
      title: notice.title.trim(),
      description: notice.description.trim(),
      date: notice.date,
      color: randomColor({ luminosity: "light" }),
      defaultPos: { x: Math.random() * 300 + 50, y: Math.random() * 200 + 50 },
    };
    setNotices([...notices, newNotice]);
    setNotice({ title: "", description: "", date: "" });
  };

  const updatePos = (data, index) => {
    const updated = [...notices];
    updated[index].defaultPos = { x: data.x, y: data.y };
    setNotices(updated);
  };

  const deleteNotice = (id) => {
    setNotices(notices.filter((n) => n.id !== id));
  };

  return (
    <div className="App">
      <h1>Digital Notice Board</h1>
      
      <div className="form">
        <input
          placeholder="Notice Title"
          value={notice.title}
          onChange={(e) => setNotice({ ...notice, title: e.target.value })}
        />
        <textarea
          placeholder="Description (optional)"
          value={notice.description}
          onChange={(e) => setNotice({ ...notice, description: e.target.value })}
        />
        <input
          type="date"
          value={notice.date}
          onChange={(e) => setNotice({ ...notice, date: e.target.value })}
        />
        <button onClick={addNotice}>Post Notice</button>
      </div>

      <div className="board">
        {notices.map((n, idx) => (
          <Draggable
            key={n.id}
            defaultPosition={n.defaultPos}
            onStop={(e, data) => updatePos(data, idx)}
          >
            <div className="notice" style={{ backgroundColor: n.color }}>
              <h3>{n.title}</h3>
              {n.description && <p>{n.description}</p>}
              <small>{n.date}</small>
              <button className="delete-btn" onClick={() => deleteNotice(n.id)}>
                ×
              </button>
            </div>
          </Draggable>
        ))}
      </div>
    </div>
  );
}

export default App;