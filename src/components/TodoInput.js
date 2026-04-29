import React, { useState, useRef, useEffect } from "react";

function TodoInput({ addTodo }) {
    const [text, setText] = useState("");
    const [error, setError] = useState("");
    const inputRef = useRef(null);

    // Auto focus on load
    useEffect(() => {
        inputRef.current.focus();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!text.trim()) {
            setError("Task cannot be empty");
            return;
        }

        if (text.length < 3) {
            setError("Minimum 3 characters required");
            return;
        }

        addTodo(text);
        setText("");
        setError("");
        inputRef.current.focus();
    };

    const clearInput = () => {
        setText("");
        setError("");
        inputRef.current.focus();
    };

    return (
        <div className="todo-input-container">
            <form onSubmit={handleSubmit} className="input-box">
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Enter your task..."
                    value={text}
                    onChange={(e) => {
                        setText(e.target.value);
                        if (error) setError("");
                    }}
                    maxLength={50}
                />

                {text && (
                    <button
                        type="button"
                        onClick={clearInput}
                        className="clear-btn"
                    >
                        ✕
                    </button>
                )}

                <button type="submit" className="add-btn">
                    Add
                </button>
            </form>

            {/* Character Count */}
            <div className="info-row">
                <span>{text.length}/50</span>
            </div>

            {/* Error Message */}
            {error && <p className="error">{error}</p>}
        </div>
    );
}

export default TodoInput;