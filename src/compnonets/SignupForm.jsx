import React, { useState } from "react";
import axios from "axios";

function SignupForm() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:7000/auth/signup", form)
      .then((res) => {
        alert("Signup Successful ✅");
        console.log(res.data);
      })
      .catch((err) => {
        alert("Signup Failed ❌");
        console.error(err);
      });
  };

  return (
    <div>
      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" placeholder="Username" onChange={handleChange} /><br />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} /><br />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} /><br />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default SignupForm;
