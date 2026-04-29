import React, { useState } from "react";

function Login({ setUser }) {
    const [username, setUsername] = useState("");

    const handleLogin = () => {
        if (!username.trim()) return;

        let users = JSON.parse(localStorage.getItem("users")) || {};

        // 👇 agar user exist nahi karta → create kar do
        if (!users[username]) {
            users[username] = { todos: [] };
            localStorage.setItem("users", JSON.stringify(users));
        }

        localStorage.setItem("currentUser", username);
        setUser(username);
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h2>Welcome 😊</h2>

                <input
                    placeholder="Enter Username..."
                    onChange={(e) => setUsername(e.target.value)}
                />

                <button className="auth-btn" onClick={handleLogin}>
                    Continue
                </button>

                <p>Your tasks will be saved automatically</p>
            </div>
        </div>
    );
}

export default Login;