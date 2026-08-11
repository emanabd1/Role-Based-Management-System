import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import Field from "../components/Field";
import ErrorMessage from "../components/ui/ErrorMessage";
import { signup } from "../api/authApi";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    division: "",
    year: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (key) => (e) =>
    setForm((current) => ({ ...current, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await signup(form);
      navigate("/login", {
        replace: true,
        state: { message: "Signup successful. Please login." }
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Signup failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-panel signup-panel">
        <div className="auth-card signup-card">
          <Logo />

          <div className="auth-heading">
            <h1>Create account</h1>
            <p>Please enter your details</p>
          </div>

          <form onSubmit={submit} className="auth-form signup-form">
            <Field
              label="Full Name"
              name="fullName"
              value={form.fullName}
              onChange={update("fullName")}
              placeholder="Robert Allen"
            />

            <Field
              label="Email Address"
              name="email"
              type="email"
              value={form.email}
              onChange={update("email")}
              placeholder="robertallen@example.com"
            />

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="password-input">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={update("password")}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <div className="password-input">
                <input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  value={form.confirmPassword}
                  onChange={update("confirmPassword")}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                >
                  {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="two-fields">
              <div className="field">
                <label htmlFor="division">Division</label>
                <select
                  id="division"
                  value={form.division}
                  onChange={update("division")}
                  required
                >
                  <option value="">Select division</option>
                  <option value="Development">Development</option>
                  <option value="Data Science">Data Science</option>
                  <option value="CPD">CPD</option>
                  <option value="Cybersecurity">Cybersecurity</option>
                </select>
              </div>

              <Field
                label="Year"
                name="year"
                value={form.year}
                onChange={update("year")}
                placeholder="2026"
              />
            </div>

            <ErrorMessage message={error} />

            <button className="primary-button" disabled={loading}>
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
