import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Contexted } from "../../context/context";
import "./navpages.css";

const AuthPage = ({ mode = "login" }) => {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const { loginUser } = useContext(Contexted);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if ((isRegister && !form.name.trim()) || !form.email.trim() || !form.password.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    loginUser({ name: form.name, email: form.email });
    toast.success(isRegister ? "Account created successfully!" : "Signed in successfully!");
    navigate("/");
  };

  return (
    <div className="auth-box">
      <h2>{isRegister ? "Create Account" : "Sign In"}</h2>
      <p className="auth-sub">
        {isRegister ? "Join us to save favorites and track orders." : "Welcome back! Enter your details."}
      </p>

      <form className="nav-form" onSubmit={handleSubmit}>
        {isRegister && (
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        )}
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit">{isRegister ? "Sign Up" : "Sign In"}</button>
      </form>

      <div className="auth-switch">
        {isRegister ? (
          <>Already have an account? <Link to="/login">Sign In</Link></>
        ) : (
          <>Don&apos;t have an account? <Link to="/register">Sign Up</Link></>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
