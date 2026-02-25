import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const togglePassword = () => setShowPassword(prev => !prev);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const response = await api.post("/login", {
        email: formData.email,
        password: formData.password
      });

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("userId", response.data.userId);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        setMessage({ type: "success", text: "✅ Login successful!" });
        setTimeout(() => navigate("/"), 2000);
      } else {
        setMessage({ type: "error", text: response.data.message });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: error.response?.data?.message || "❌ Login failed. Please try again."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center p-6">
      <div className="max-w-md w-full glass-panel p-10 transform transition-all duration-300 hover:shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-[var(--text-primary)] mb-2 tracking-tight uppercase">Welcome Back</h2>
          <p className="text-[var(--text-muted)] font-medium">Elevate your living spaces once more.</p>
        </div>

        {message && (
          <div className={`p-4 rounded-xl mb-6 text-sm font-semibold flex items-center gap-3 animate-fade-in ${message.type === "success"
              ? "bg-green-100 text-green-700 border border-green-200"
              : "bg-red-100 text-red-700 border border-red-200"
            }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[var(--brand-primary)]">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="name@example.com"
              className="w-full bg-[var(--bg-surface)] border border-[var(--border-color)] px-5 py-4 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] outline-none transition-all duration-200 text-[var(--text-primary)]"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2 relative">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[var(--brand-primary)]">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="••••••••"
              className="w-full bg-[var(--bg-surface)] border border-[var(--border-color)] px-5 py-4 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] outline-none transition-all duration-200 text-[var(--text-primary)]"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              onClick={togglePassword}
              className="absolute right-5 top-11 text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors"
            >
              {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            className="btn-premium w-full py-5 text-sm uppercase tracking-widest font-black flex justify-center items-center gap-3 group"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>Sign In <span className="transform group-hover:translate-x-1 transition-transform">→</span></>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-[var(--border-color)] flex flex-col gap-4 text-center">
          <Link to="/forgot-password" size="sm" className="text-xs font-bold text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors uppercase tracking-widest">
            Forgot password?
          </Link>
          <p className="text-xs font-medium text-[var(--text-muted)]">
            New here? <Link to="/register" className="text-[var(--brand-primary)] font-bold hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
