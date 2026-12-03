import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../api/authApi";
import getErrorMessage from "../helper/getErrorMessage";
import { inputClass, labelClass, primaryBtn } from "../helper/ui";
import AuthLayout from "./components/AuthLayout";
import ErrorMessage from "./components/ErrorMessage";

const Login = () => {
  const { token, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (token) return <Navigate to="/readings" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email.trim() || !form.password) {
      return setError("Email and password are required.");
    }

    setLoading(true);
    try {
      const { data } = await loginUser(form);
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
      title="Welcome back"
      subtitle="Log in to see your readings and reports."
      footer={
        <>
          New to Sweety?{" "}
          <Link to="/register" className="font-medium text-teal-700 hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <ErrorMessage message={error} />
        <div>
          <label className={labelClass} htmlFor="email">Email</label>
          <input id="email" type="email" name="email" value={form.email}
            onChange={handleChange} placeholder="you@example.com" className={inputClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="password">Password</label>
          <input id="password" type="password" name="password" value={form.password}
            onChange={handleChange} placeholder="Your password" className={inputClass} />
        </div>
        <button type="submit" disabled={loading} className={`${primaryBtn} w-full`}>
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </AuthLayout>
  );
};

export default Login;