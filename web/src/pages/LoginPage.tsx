import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAppStore } from "../features/store";
import { login } from "../services/authService";

export function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAppStore((state) => state.setAuth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    try {
      const response = await login(email, password);
      setAuth(response.user, response.token);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  }

  return (
    <section className="auth-shell">
      <div className="auth-copy">
        <p className="eyebrow">Welcome Back</p>
        <h1>Login</h1>
        <p className="muted">Access your cart, wishlist and faster checkout.</p>
      </div>
      <div className="auth-card">
      <form onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="login-password">Password</label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p className="error-text">{error}</p>}

        <button className="btn" type="submit">
          Login
        </button>
      </form>

      <p>
        No account yet? <Link to="/register">Register</Link>
      </p>
      </div>
    </section>
  );
}
