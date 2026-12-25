
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import API from "../services/api";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/forgot-password", {
        email: email.trim(),
      });

      setMessage(response.data.message);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to send reset link. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card recovery-card">
        <div className="brand-mark">T</div>

        <div className="recovery-icon">
          <Mail size={25} strokeWidth={1.8} />
        </div>

        <p className="eyebrow">ACCOUNT RECOVERY</p>

        <h1>Forgot your password?</h1>

        <p className="auth-subtitle">
          No worries. Enter the email address associated with your
          TaskFlow account and we'll send you a link to reset your password.
        </p>

        {message && (
          <div className="success-message" role="status">
            {message}
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="recovery-form">
          <label htmlFor="email">Email address</label>

          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Sending reset link..." : "Send reset link"}
          </button>
        </form>

        <div className="recovery-security">
          <ShieldCheck size={17} />
          <span>Your account security matters to us.</span>
        </div>

        <Link to="/login" className="recovery-back-link">
          <ArrowLeft size={16} />
          Back to login
        </Link>
      </section>
    </main>
  );
}

export default ForgotPassword;
