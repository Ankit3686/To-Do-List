import React, { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import Login from "./components/Login"; // 👈 add
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [user, setUser] = useState(null); // 👈 new

  // ✅ Check login on load
  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) setUser(currentUser);
  }, []);

  // ✅ Load todos (user-wise)
  useEffect(() => {
    if (!user) return;

    const users = JSON.parse(localStorage.getItem("users")) || {};
    setTodos(users[user]?.todos || []);
  }, [user]);

  // ✅ Save todos (user-wise)
  useEffect(() => {
    if (!user) return;

    const users = JSON.parse(localStorage.getItem("users")) || {};

    if (!users[user]) {
      users[user] = { todos: [] };
    }

    users[user].todos = todos;
    localStorage.setItem("users", JSON.stringify(users));
  }, [todos, user]);

  // ✅ Add Task
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  // ✅ Delete Task
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // ✅ Toggle Complete
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // ✅ Edit Task
  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  // 🔐 If not logged in → show login
  if (!user) {
    return <Login setUser={setUser} />;
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Task Manager</h1>

      <h3 className="welcome">Welcome, {user}</h3>
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>

      <TodoInput addTodo={addTodo} />

      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleTodo={toggleTodo}
        editTodo={editTodo}
      />
    </div>
  );
}

export default App;