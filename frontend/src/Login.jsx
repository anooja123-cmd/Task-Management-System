import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

function Login() {

    const [Email, setEmail] = useState("");
    const [Password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = () => {

        if (
            Email === "test123@gmail.com"
            &&
            Password === "Test@123"
        ) {

            alert("Login Success");

            navigate("/dashboard");
        }

        else {

            alert("Invalid Email or Password");
        }
    };

    return (

        <div>

            <h1>Login</h1>

            <input
                type="email"
                placeholder="Enter email"
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br />
            <br />

            <input
                type="password"
                placeholder="Enter password"
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br />
            <br />

            <button onClick={handleLogin}>
                Login
            </button>

        </div>
    );
}

export default Login;