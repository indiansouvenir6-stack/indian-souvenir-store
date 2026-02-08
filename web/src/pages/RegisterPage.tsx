import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAppStore } from "../features/store";
import { register } from "../services/authService";

export function RegisterPage() {
  const navigate = useNavigate();
  const setAuth = useAppStore((state) => state.setAuth);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    try {
      const response = await register(name, email, password);
      setAuth(response.user, response.token);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Register failed");
    }
  }

  return (
    <section className="auth-shell">
      <div className="auth-copy">
        <p className="eyebrow">Join Us</p>
        <h1>Create account</h1>
        <p className="muted">Save favorites and place orders in one tap.</p>
      </div>
      <div className="auth-card">
      <form onSubmit={handleSubmit}>
        <label htmlFor="register-name">Name</label>
        <input
          id="register-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor="register-email">Email</label>
        <input
          id="register-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="register-password">Password</label>
        <input
          id="register-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={6}
          required
        />

        {error && <p className="error-text">{error}</p>}

        <button className="btn" type="submit">
          Register
        </button>
      </form>

      <p>
        Already registered? <Link to="/login">Login</Link>
      </p>
      </div>
    </section>
  );
}
