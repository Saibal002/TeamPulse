
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoLogin } from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("manager@teampulse.demo");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const result = await demoLogin(email);

      sessionStorage.setItem(
        "teampulse_user",
        JSON.stringify(result.user)
      );

      if (result.user.role === "manager") {
        navigate("/manager");
      } else {
        navigate("/employee");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="brand">
          <div className="brand-icon">T</div>
          <h1>TeamPulse</h1>
        </div>

        <p className="subtitle">Your team's performance, in sync.</p>

        <h2>Welcome back</h2>
        <p className="description">
          Sign in to continue to your workspace.
        </p>

        <form onSubmit={handleLogin}>
          <label htmlFor="email">Demo email address</label>

          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Enter your email"
            required
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="demo-info">
          <strong>Demo accounts</strong>
          <p>Manager: manager@teampulse.demo</p>
          <p>Employee: john@teampulse.demo</p>
        </div>
      </section>
    </main>
  );
}

export default Login;
