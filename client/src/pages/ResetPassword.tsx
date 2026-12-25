
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { api } from "../services/api";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") ?? "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const validToken = /^[a-fA-F0-9]{64}$/.test(token);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (submitting || success || !validToken) return;

    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8 || password.length > 72) {
      setError("Password must be between 8 and 72 characters.");
      return;
    }

    setSubmitting(true);

    try {
      await api("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({
          token,
          password,
        }),
      });

      setPassword("");
      setConfirmPassword("");
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to reset your password."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>TaskFlow-AI</h1>
        <h2>Reset Password</h2>

        {!validToken ? (
          <>
            <p className="auth-message" role="alert">
              Invalid password-reset link.
            </p>
            <p className="auth-switch">
              <Link to="/forgot-password">
                Request a new link
              </Link>
            </p>
          </>
        ) : success ? (
          <>
            <p className="auth-message" role="status">
              Your password has been reset successfully.
            </p>
            <p className="auth-switch">
              <Link to="/login">Go to Login</Link>
            </p>
          </>
        ) : (
          <>
            <p className="auth-message">
              Enter and confirm your new password.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="dashboard-field">
                <label htmlFor="new-password">
                  New Password
                </label>

                <input
                  id="new-password"
                  type="password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  minLength={8}
                  maxLength={72}
                  required
                  disabled={submitting}
                />
              </div>

              <div className="dashboard-field">
                <label htmlFor="confirm-password">
                  Confirm New Password
                </label>

                <input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  minLength={8}
                  maxLength={72}
                  required
                  disabled={submitting}
                />
              </div>

              {error && (
                <p className="dashboard-error" role="alert">
                  {error}
                </p>
              )}

              <button
                className="auth-button"
                type="submit"
                disabled={submitting}
              >
                {submitting
                  ? "Resetting Password..."
                  : "Reset Password"}
              </button>
            </form>

            <p className="auth-switch">
              <Link to="/login">Back to Login</Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default ResetPassword;
