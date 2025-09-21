import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const API = "http://localhost:7000/Todos"; // backend base url

  // 🔹 Fetch all todos (GET)
  const fetchTodos = () => {
    axios
      .get(`${API}/Todoget`)
      .then((res) => {
        setTodos(res.data.data);
      })
      .catch((err) => console.error("Error fetching todos:", err.message));
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // 🔹 Add or Update Todo
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description) return;

    if (editingId) {
      // 🔹 Update Todo (PUT)
      axios
        .put(`${API}/Todoupdate?id=${editingId}`, {
          taskname: title,
          description: description,
        })
        .then(() => {
          setTitle("");
          setDescription("");
          setEditingId(null);
          fetchTodos();
        })
        .catch((err) => console.error("Error updating todo:", err.message));
    } else {
      // 🔹 Add Todo (POST)
      axios
        .post(`${API}/Todopost`, {
          taskname: title,
          description: description,
        })
        .then(() => {
          setTitle("");
          setDescription("");
          fetchTodos();
        })
        .catch((err) => console.error("Error adding todo:", err.message));
    }
  };

  // 🔹 Delete Todo
  const handleDelete = (id) => {
    axios
      .delete(`${API}/Tododelete?id=${id}`)
      .then(() => {
        fetchTodos();
      })
      .catch((err) => console.error("Error deleting todo:", err.message));
  };

  // 🔹 Edit Todo (fill form again)
  const handleEdit = (todo) => {
    setTitle(todo.taskname);
    setDescription(todo.description);
    setEditingId(todo._id);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>{editingId ? "Update Todo" : "Add Todo"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Taskname"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />
        <button type="submit">{editingId ? "Update" : "Submit"}</button>
      </form>

      <hr />

      <h2>Todo List</h2>
      {todos.length === 0 ? (
        <p>No todos found</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo._id}>
              <strong>{todo.taskname}</strong> - {todo.description}{" "}
              <button onClick={() => handleEdit(todo)}>Edit</button>{" "}
              <button onClick={() => handleDelete(todo._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
