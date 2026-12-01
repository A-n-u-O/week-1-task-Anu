
import { useState, useEffect } from "react";
import "./App.css";


export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  function addTask(e) {
    e.preventDefault();

    fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        priority,
        due_date: dueDate,
      }),
    })
      .then((res) => res.json())
      .then((task) => {
        setTasks((prev) => [task, ...prev]);
        setTitle("");
        setPriority("medium");
        setDueDate("");
      });
  }

  function toggleDone(t) {
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: t.title,
        priority: t.priority,
        due_date: t.due_date,
        done: !t.done,
      }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks((prev) =>
          prev.map((x) => (x.id === updated.id ? updated : x))
        );
      });
  }

  function saveEdit(t) {
    fetch("/api/tasks/" + t.id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        priority: t.priority,
        due_date: t.due_date,
        done: t.done,
      }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks((prev) =>
          prev.map((x) => (x.id === updated.id ? updated : x))
        );
        setEditingId(null);
      });
  }

  function deleteTask(id) {
    fetch("/api/tasks/" + id, {
      method: "DELETE",
    }).then(() => {
      setTasks((prev) => prev.filter((x) => x.id !== id));
    });
  }

  let shown = tasks;

  if (filter === "active") {
    shown = tasks.filter((t) => !t.done);
  }

  if (filter === "done") {
    shown = tasks.filter((t) => !!t.done);
  }

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <div className="app-container">
      <h1 className="app-title">Task Tracker</h1>

      <form className="task-form" onSubmit={addTask}>
        <input
          className="task-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task"
          aria-label="Task title"
        />

        <select
          className="task-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          aria-label="Task priority"
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>

        <input
          className="task-date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          aria-label="Task due date"
        />

        <button className="btn btn-purple" type="submit">
          Add
        </button>
      </form>

      <div className="filter-section">
        <span>Show:</span>

        <button
          className={`btn btn-gold ${filter === "all" ? "is-selected" : ""}`}
          onClick={() => setFilter("all")}
          aria-pressed={filter === "all"}
        >
          All
        </button>

        <button
          className={`btn btn-purple ${filter === "active" ? "is-selected" : ""}`}
          onClick={() => setFilter("active")}
          aria-pressed={filter === "active"}
        >
          Active
        </button>

        <button
          className={`btn btn-purple ${filter === "done" ? "is-selected" : ""}`}
          onClick={() => setFilter("done")}
          aria-pressed={filter === "done"}
        >
          Done
        </button>

        <span className="remaining-count">{remaining} left</span>
      </div>

      <div className="table-wrapper">
        <table className="task-table">
          <thead>
            <tr>
              <th>Done</th>
              <th>Task</th>
              <th>Priority</th>
              <th>Due</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {shown.map((t) => (
              <tr key={t.id}>
                <td>
                  <input
                    className="task-checkbox"
                    type="checkbox"
                    checked={!!t.done}
                    onChange={() => toggleDone(t)}
                    aria-label={`Mark ${t.title} as done`}
                  />
                </td>

                <td className={t.done ? "task-completed" : ""}>
                  {editingId === t.id ? (
                    <div className="edit-controls">
                      <input
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        aria-label="Edit task title"
                      />
                      <button
                        className="btn btn-purple"
                        onClick={() => saveEdit(t)}
                      >
                        Save
                      </button>
                      <button
                        className="btn btn-neutral"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    t.title
                  )}
                </td>

                <td className={`priority-${t.priority}`}>
                  {t.priority}
                </td>

                <td>{t.due_date}</td>

                <td>
                  <div className="action-buttons">
                    <button
                      className="btn btn-purple"
                      onClick={() => {
                        setEditingId(t.id);
                        setEditTitle(t.title);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-red"
                      onClick={() => deleteTask(t.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
