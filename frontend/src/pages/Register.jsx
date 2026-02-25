import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import user1 from "../assets/user1.jpg";
import user2 from "../assets/user2.jpg";
import user3 from "../assets/user3.jpg";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    password: "",
    confirmPassword: "",
    profileImage: user1
  });
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const validateName = (name) => /^[A-Za-z]{4,}$/.test(name);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    if (!validateName(formData.name)) {
      setMessage({
        type: "error",
        text: "❌ Username must be at least 4 letters, no spaces or symbols.",
      });
      setIsLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: "error", text: "❌ Passwords do not match!" });
      setIsLoading(false);
      return;
    }

    if (!/^\d{10}$/.test(formData.contact)) {
      setMessage({ type: "error", text: "❌ Contact must be 10 digits." });
      setIsLoading(false);
      return;
    }

    try {
      const userData = {
        name: formData.name,
        email: formData.email,
        contact: formData.contact,
        address: formData.address,
        password: formData.password,
        image: formData.profileImage
      };

      const response = await api.post("/register", userData);

      if (response.status === 200) {
        setMessage({ type: "success", text: "✅ Registration successful!" });
        setTimeout(() => navigate("/login"), 2000);
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: error.response?.data?.message || "❌ Registration failed!",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center p-6 py-20">
      <div className="max-w-2xl w-full glass-panel p-10 transform transition-all duration-300 hover:shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black text-[var(--text-primary)] mb-2 tracking-tight uppercase">Join the Family</h2>
          <p className="text-[var(--text-muted)] font-medium">Create an account to start your luxury journey.</p>
        </div>

        {message && (
          <div className={`p-4 rounded-xl mb-6 text-sm font-semibold flex items-center gap-3 animate-fade-in ${message.type === "success"
              ? "bg-green-100 text-green-700 border border-green-200"
              : "bg-red-100 text-red-700 border border-red-200"
            }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2 space-y-3 mb-4">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[var(--brand-primary)]">Choose Profile Image</label>
            <div className="flex gap-4">
              {[user1, user2, user3].map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setFormData(prev => ({ ...prev, profileImage: img }))}
                  className={`relative cursor-pointer transition-all duration-300 transform hover:scale-110 ${formData.profileImage === img ? "scale-110" : "opacity-60 grayscale"
                    }`}
                >
                  <img
                    src={img}
                    alt="avatar"
                    className={`w-16 h-16 rounded-full border-4 object-cover ${formData.profileImage === img ? "border-[var(--brand-primary)] shadow-lg" : "border-transparent"
                      }`}
                  />
                  {formData.profileImage === img && (
                    <div className="absolute -top-1 -right-1 bg-[var(--brand-primary)] text-white text-[8px] p-1 rounded-full shadow-sm">✓</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[var(--brand-primary)]">Username</label>
            <input
              type="text"
              name="name"
              placeholder="Username"
              className="w-full bg-[var(--bg-surface)] border border-[var(--border-color)] px-5 py-3 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] outline-none transition-all duration-200 text-[var(--text-primary)]"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[var(--brand-primary)]">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="email@example.com"
              className="w-full bg-[var(--bg-surface)] border border-[var(--border-color)] px-5 py-3 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] outline-none transition-all duration-200 text-[var(--text-primary)]"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[var(--brand-primary)]">Contact Number</label>
            <input
              type="tel"
              name="contact"
              placeholder="10-digit number"
              className="w-full bg-[var(--bg-surface)] border border-[var(--border-color)] px-5 py-3 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] outline-none transition-all duration-200 text-[var(--text-primary)]"
              value={formData.contact}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[var(--brand-primary)]">Address</label>
            <input
              type="text"
              name="address"
              placeholder="Your full address"
              className="w-full bg-[var(--bg-surface)] border border-[var(--border-color)] px-5 py-3 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] outline-none transition-all duration-200 text-[var(--text-primary)]"
              value={formData.address}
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
              className="w-full bg-[var(--bg-surface)] border border-[var(--border-color)] px-5 py-3 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] outline-none transition-all duration-200 text-[var(--text-primary)]"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-black text-[var(--brand-primary)]">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              className="w-full bg-[var(--bg-surface)] border border-[var(--border-color)] px-5 py-3 rounded-xl focus:ring-2 focus:ring-[var(--brand-primary)] outline-none transition-all duration-200 text-[var(--text-primary)]"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="md:col-span-2 btn-premium w-full py-5 text-sm uppercase tracking-widest font-black flex justify-center items-center gap-3 group mt-4"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>Create Account <span className="transform group-hover:translate-x-1 transition-transform">→</span></>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-[var(--border-color)] text-center">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Already have an account? <Link to="/login" className="text-[var(--brand-primary)] font-bold hover:underline">Sign In here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;