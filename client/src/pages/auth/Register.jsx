import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../../api/auth";
import "./auth.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      await register(form);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="auth">
      <form onSubmit={submit}>
        <h1>Create your account</h1>
        <label>
          Name
          <input name="name" value={form.name} onChange={change} required />
        </label>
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
          Phone
          <input name="phone" type="tel" value={form.phone} onChange={change} />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            minLength="6"
            value={form.password}
            onChange={change}
            required
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button>Register</button>
        <span>
          Have an account? <Link to="/login">Log in</Link>
        </span>
      </form>
    </main>
  );
}
