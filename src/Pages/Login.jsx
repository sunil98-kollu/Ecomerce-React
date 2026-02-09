import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import "../Components/CommonCSS/Login.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export default function Login() {
  const usernameRef = useRef();
  const passwordRef = useRef();
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const username = usernameRef.current.value;
    const password = passwordRef.current.value;
    if (login(username, password)) {
      navigate("/products");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <TextField
          label="Username"
          type="text"
          name="username"
          inputRef={usernameRef}
          placeholder="Enter Username"
          style={{ marginBottom: "15px", width: "100%" }}
        />
        <TextField
          label="Password"
          type="password"
          name="password"
          inputRef={passwordRef}
          placeholder="Enter Password"
          style={{ marginBottom: "15px", width: "100%" }}
        />
        <Button variant="contained" type="submit" text="Login">
          Login
        </Button>
        <div className="login-link">
          <p>Already have an account?</p>
          <Button onClick={() => navigate("/register")}>
            Register
          </Button>
        </div>
      </form>
    </div>
  );
}
