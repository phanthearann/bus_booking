import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../api/auth";
import "./auth.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      const { token, user } = await login(form);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth">
      <form onSubmit={submit}>
        <h1>Log in to book your bus</h1>
        <label>
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={change}
            required
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={change}
            required
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button>Log in</button>
        <span>
          No account? <Link to="/register">Register</Link>
        </span>
      </form>
    </main>
  );
}
