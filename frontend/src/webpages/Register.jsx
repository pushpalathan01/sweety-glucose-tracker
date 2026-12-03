import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { registerUser, loginUser } from "../api/authApi";
import getErrorMessage from "../helper/getErrorMessage";
import { inputClass, labelClass, primaryBtn } from "../helper/ui";
import AuthLayout from "./components/AuthLayout";
import ErrorMessage from "./components/ErrorMessage";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Register = () => {
  const { token, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (token) return <Navigate to="/readings" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      return setError("Name, email and password are required.");
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      return setError("Please enter a valid email address.");
    }
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters.");
    }

    setLoading(true);
    try {
      await registerUser(form);
      // log in straight after registering
      const { data } = await loginUser({ email: form.email, password: form.password });
      login(data.token, data.user);
      navigate("/readings");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start tracking your blood glucose in a minute."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-teal-700 hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <ErrorMessage message={error} />
        <div>
          <label className={labelClass} htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange}
            placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="email">Email</label>
          <input id="email" type="email" name="email" value={form.email}
            onChange={handleChange} placeholder="you@example.com" className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="password">Password</label>
          <input id="password" type="password" name="password" value={form.password}
            onChange={handleChange} placeholder="At least 6 characters" className={inputClass} />
        </div>
        <button type="submit" disabled={loading} className={`${primaryBtn} w-full`}>
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Register;