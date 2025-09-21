import React, { useEffect, useState } from "react";
import axios from "axios";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:7000/Todos/Todoget") // 🔹 Backend GET API
      .then((res) => {
        console.log("✅ API Response:", res.data);
        setTodos(res.data.data); // API માંથી મળેલા todos state માં મુકો
        setLoading(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching todos:", err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h2>Todo List</h2>
      {todos.length === 0 ? (
        <p>No todos found</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo._id}>
              <strong>{todo.taskname}</strong> - {todo.description}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TodoList;
