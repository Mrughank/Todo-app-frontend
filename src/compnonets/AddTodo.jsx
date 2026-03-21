import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const API = "http://localhost:7000/Todos";

  const fetchTodos = () => {
    axios.get(`${API}/Todoget`)
      .then((res) => setTodos(res.data.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    const data = {
      taskname: title,
      description,
      dueDate
    };

    if (editingId) {
      axios.put(`${API}/Todoupdate?id=${editingId}`, data)
        .then(() => {
          resetForm();
          fetchTodos();
        });
    } else {
      axios.post(`${API}/Todopost`, data)
        .then(() => {
          resetForm();
          fetchTodos();
        });
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setEditingId(null);
  };

  const handleDelete = (id) => {
    axios.delete(`${API}/Tododelete?id=${id}`)
      .then(fetchTodos);
  };

  const handleEdit = (todo) => {
    setTitle(todo.taskname);
    setDescription(todo.description);
    setDueDate(todo.dueDate || "");
    setEditingId(todo._id);
  };

  const toggleComplete = (todo) => {
    axios.put(`${API}/Todoupdate?id=${todo._id}`, {
      ...todo,
      completed: !todo.completed
    }).then(fetchTodos);
  };

  // 🔍 Search
  const filteredTodos = todos.filter((t) =>
    t.taskname.toLowerCase().includes(search.toLowerCase())
  );

  // 🎯 Filter
  const finalTodos = filteredTodos.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Todo App</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Taskname"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <br />

        <button type="submit">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <hr />

      {/* SEARCH */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FILTER */}
      <div style={{ marginTop: 10 }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <h2>Todo List</h2>

      {finalTodos.length === 0 ? (
        <p>No todos found</p>
      ) : (
        finalTodos.map((todo) => (
          <li
            key={todo._id}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              marginBottom: "10px"
            }}
          >
            <b>{todo.taskname}</b> - {todo.description}
            <br />
            <small>Due: {todo.dueDate || "N/A"}</small>
            <br />

            <button onClick={() => toggleComplete(todo)}>
              {todo.completed ? "Undo" : "Complete"}
            </button>

            <button onClick={() => handleEdit(todo)}>Edit</button>
            <button onClick={() => handleDelete(todo._id)}>Delete</button>
          </li>
        ))
      )}
    </div>
  );
}

export default App;