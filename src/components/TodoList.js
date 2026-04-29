import React, { useState } from "react";
import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo, toggleTodo, editTodo }) {
    const [filter, setFilter] = useState("all");

    const filteredTodos = todos.filter((todo) => {
        if (filter === "completed") return todo.completed;
        if (filter === "pending") return !todo.completed;
        return true;
    });

    return (
        <div className="todo-list-container">

            {/* 🔥 Filters */}
            <div className="filters">
                <button onClick={() => setFilter("all")}>All</button>
                <button onClick={() => setFilter("completed")}>Completed</button>
                <button onClick={() => setFilter("pending")}>Pending</button>
            </div>

            {/* 🔥 Empty State */}
            {filteredTodos.length === 0 ? (
                <p className="empty">No tasks found 😴</p>
            ) : (
                filteredTodos.map((todo) => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        deleteTodo={deleteTodo}
                        toggleTodo={toggleTodo}
                        editTodo={editTodo}
                    />
                ))
            )}
        </div>
    );
}

export default TodoList;