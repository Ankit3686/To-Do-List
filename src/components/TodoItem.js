import React, { useState, useRef, useEffect } from "react";

function TodoItem({ todo, deleteTodo, toggleTodo, editTodo }) {
    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(todo.text);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing) inputRef.current.focus();
    }, [isEditing]);

    const handleEdit = () => {
        if (!newText.trim()) return;
        editTodo(todo.id, newText);
        setIsEditing(false);
    };

    const handleDelete = () => {
        const confirmDelete = window.confirm("Delete this task?");
        if (confirmDelete) deleteTodo(todo.id);
    };

    return (
        <div className={`task ${todo.completed ? "completed" : ""}`}>

            {/* LEFT SIDE */}
            <div className="task-left">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                />

                {isEditing ? (
                    <input
                        ref={inputRef}
                        value={newText}
                        onChange={(e) => setNewText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleEdit();
                        }}
                    />
                ) : (
                    <span onDoubleClick={() => setIsEditing(true)}>
                        {todo.text}
                    </span>
                )}
            </div>

            {/* ACTIONS */}
            <div className="actions">
                {isEditing ? (
                    <button className="save-btn" onClick={handleEdit}>
                        Save
                    </button>
                ) : (
                    <button
                        className="edit-btn"
                        onClick={() => setIsEditing(true)}
                    >
                        Edit
                    </button>
                )}

                <button className="delete-btn" onClick={handleDelete}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TodoItem;