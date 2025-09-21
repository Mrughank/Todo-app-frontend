import React, { useState } from "react";
import axios from "axios";

function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:7000/auth/login", form)
      .then((res) => {
        alert("Login Successful ✅");
        localStorage.setItem("token", res.data.token); // save JWT token
        console.log(res.data);
      })
      .catch((err) => {
        alert("Login Failed ❌");
        console.error(err);
      });
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} /><br />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginForm;
