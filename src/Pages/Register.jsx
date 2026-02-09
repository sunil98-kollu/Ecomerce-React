import { React, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Components/CommonCSS/Register.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

const Register = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [conformPassword, setconformPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validateFirstName = (value) => {
    if (!value.trim()) return "First name is required";
    if (value.length < 2) return "First name must be at least 2 characters";
    return "";
  };

  const validateLastName = (value) => {
    if (!value.trim()) return "Last name is required";
    if (value.length < 2) return "Last name must be at least 2 characters";
    return "";
  };

  const validateEmail = (value) => {
    if (!value.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) return "Invalid email format";
    return "";
  };

  const validatePassword = (value) => {
    if (!value) return "Password is required";
    if (value.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  const validateConfirmPassword = (value) => {
    if (!value) return "Confirm password is required";
    if (value !== password) return "Passwords do not match";
    return "";
  };

  const handleFirstNameChange = (e) => {
    const value = e.target.value;
    setFirstName(value);
    setErrors((prev) => ({ ...prev, firstName: validateFirstName(value) }));
  };

  const handleLastNameChange = (e) => {
    const value = e.target.value;
    setLastName(value);
    setErrors((prev) => ({ ...prev, lastName: validateLastName(value) }));
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setErrors((prev) => ({ ...prev, password: validatePassword(value) }));
  };

  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setconformPassword(value);
    setErrors((prev) => ({ ...prev, conformPassword: validateConfirmPassword(value) }));
  };

  const isFormValid = () => {
    return (
      firstName.trim() &&
      lastName.trim() &&
      email.trim() &&
      password &&
      conformPassword &&
      !errors.firstName &&
      !errors.lastName &&
      !errors.email &&
      !errors.password &&
      !errors.conformPassword
    );
  };

  const handleClickRegister = (e) => {
    e.preventDefault();
    if (isFormValid()) {
      localStorage.setItem(
        "user",
        JSON.stringify({ firstName, lastName, email, password }),
      );
      navigate("/login");
    }
  };
  return (
    <div className="register-container">
      <h2 className="register-title">Register</h2>
      <form onSubmit={handleClickRegister} className="register-form">
        <TextField
          type="text"
          label="FirstName"
          placeholder="Enter FirstName"
          onChange={handleFirstNameChange}
          name="firstName"
          value={firstName}
          error={!!errors.firstName}
          helperText={errors.firstName}
          style={{ marginBottom: "15px", width: "100%" }}
        />
        <TextField
          type="text"
          label="LastName"
          placeholder="Enter LastName"
          onChange={handleLastNameChange}
          name="lastName"
          value={lastName}
          error={!!errors.lastName}
          helperText={errors.lastName}
          style={{ marginBottom: "15px", width: "100%" }}
        />
        <TextField
          type="email"
          label="Email"
          placeholder="Enter Email"
          onChange={handleEmailChange}
          name="email"
          value={email}
          error={!!errors.email}
          helperText={errors.email}
          style={{ marginBottom: "15px", width: "100%" }}
        />
        <TextField
          type="password"
          label="Password"
          placeholder="Enter Password"
          onChange={handlePasswordChange}
          name="password"
          value={password}
          error={!!errors.password}
          helperText={errors.password}
          style={{ marginBottom: "15px", width: "100%" }}
        />
        <TextField
          type="password"
          label="Confirm Password"
          placeholder="Enter Confirm Password"
          onChange={handleConfirmPasswordChange}
          name="conformPassword"
          value={conformPassword}
          error={!!errors.conformPassword}
          helperText={errors.conformPassword}
          style={{ marginBottom: "15px", width: "100%" }}
        />
        <Button variant="contained" type="submit" disabled={!isFormValid()} style={{ marginTop: '10px', width: '100%' }}>
          Register
        </Button>
        <div className="register-link">
          <p>
            Already have an account?{" "}
            <Button onClick={() => navigate("/Login")}>
              Login
            </Button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
