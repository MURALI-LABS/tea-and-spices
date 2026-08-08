import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle, FiLogIn } from "react-icons/fi";
import { PiLeafFill } from "react-icons/pi";
import api, { TOKEN_KEY, ROLE_KEY } from "../services/api";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // Real backend login — the JWT is what authorizes the admin API calls.
      const res = await api.post("/auth/login", { email, password });
      const { token, user } = res.data;

      localStorage.setItem(TOKEN_KEY, token);
      localStorage.setItem(ROLE_KEY, user.role);
      localStorage.removeItem("admin"); // clear any legacy fake-session flag

      navigate(user.role === "admin" ? "/admin" : "/");
    } catch {
      setError("Invalid credentials. Try admin@leafy.com / admin123.");
    }
  };

  const inputClass =
    "w-full rounded-2xl border border-leaf-100 bg-white py-3.5 pl-11 pr-11 text-gray-800 shadow-soft outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-leaf-400 focus:ring-4 focus:ring-leaf-100";

  return (
    <section className="bg-wash relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-20">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-leaf-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-16 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass relative w-full max-w-md rounded-[2rem] p-9 shadow-lift md:p-11"
      >
        <div className="mb-8 text-center">
          <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-leaf-600 to-leaf-900 text-3xl text-gold-400 shadow-lg">
            <PiLeafFill />
          </span>
          <h1 className="font-display text-4xl font-semibold text-leaf-900">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Sign in to continue to Leafy.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="login-email" className="mb-2 block text-sm font-semibold text-gray-700">
              Email
            </label>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400" />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClass}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xl text-gray-400 transition hover:text-gray-600"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
              role="alert"
            >
              <FiAlertCircle className="shrink-0" /> {error}
            </motion.p>
          )}

          <button
            type="submit"
            className="btn-shine flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-leaf-600 to-leaf-800 py-4 text-lg font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            <FiLogIn /> Sign In
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link to="/register" className="font-bold text-leaf-700 transition hover:text-leaf-600">
            Register
          </Link>
        </p>

        <p className="mt-6 rounded-2xl bg-cream-100 px-4 py-3 text-center text-xs text-gray-500">
          Admin demo: <strong>admin@leafy.com</strong> / <strong>admin123</strong>
        </p>
      </motion.div>
    </section>
  );
};

export default Login;
