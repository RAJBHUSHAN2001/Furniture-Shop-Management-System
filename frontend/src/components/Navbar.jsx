import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaSun,
  FaMoon,
  FaSearch,
  FaRegHeart,
  FaShoppingCart,
  FaRegUser,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaPinterestP,
  FaSignOutAlt
} from "react-icons/fa";
import defaultProfileImg from "../assets/user-placeholder.jpg";
import brandLogo from "../assets/raj_logo.png.png";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme === null ? false : savedTheme === "enabled"; // default light mode
  });

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [profileImg, setProfileImg] = useState(defaultProfileImg);
  const [isScrolled, setIsScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);

    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

    try {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setProfileImg(parsedUser.image || defaultProfileImg);
      }
    } catch (err) {
      console.error("Error parsing user image from localStorage", err);
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("darkMode", newDarkMode ? "enabled" : "disabled");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className="relative w-full z-50 flex flex-col transition-all duration-300">
        {/* Top Banner Bar - Green */}
        <div
          className={`bg-[var(--brand-primary)] text-white text-xs py-2 px-6 flex justify-between items-center transition-all duration-300 ${isScrolled ? 'h-0 opacity-0 overflow-hidden py-0' : 'h-10 opacity-100'}`}
        >
          <div className="flex-1 hidden md:block">
            <span className="font-medium">Support: +91 98765 43210</span>
          </div>
          <div className="flex-1 text-center font-medium">
            Join the Raj Furniture family and GET ₹500 OFF on your first order. <Link to="/register" className="underline hover:text-yellow-400 transition-colors">Register here</Link>
          </div>
          <div className="flex-1 hidden md:flex justify-end gap-6 text-yellow-400">
            <span className="text-white/80 font-bold tracking-[0.2em] text-[10px] uppercase">Premium Indian Craftsmanship</span>
          </div>
        </div>

        {/* Main Navbar */}
        <div
          className={`w-full bg-white dark:bg-slate-900 transition-all duration-300 ${isScrolled
            ? "shadow-md py-3"
            : "border-b border-gray-200 dark:border-gray-800 py-4"
            }`}
        >
          <div className="max-w-[1500px] mx-auto px-10 flex items-center justify-between">

            {/* Brand Logo - Left */}
            <div className="flex items-center gap-4 cursor-pointer group" onClick={() => navigate("/")}>
              <div className="h-11 w-11 flex items-center justify-center overflow-hidden border-2 border-[var(--brand-primary)] rounded-md transition-all duration-500 group-hover:scale-105 shadow-sm bg-white dark:bg-slate-800">
                <img src={brandLogo} alt="Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center h-11">
                <h1 className="text-xl font-black tracking-tighter text-[var(--text-primary)] dark:text-white transition-colors duration-300 group-hover:text-[var(--brand-primary)] uppercase leading-tight">
                  Furniture
                </h1>
                <div className="flex items-center gap-2">
                  <div className="h-px w-5 bg-[var(--brand-primary)] opacity-40"></div>
                  <span className="text-[8px] font-bold tracking-[0.3em] text-[var(--brand-primary)] uppercase opacity-70">Premium Quality</span>
                </div>
              </div>
            </div>

            {/* Navigation Links - Center (Hidden on small screens) */}
            <nav className="hidden lg:flex items-center gap-10">
              {['Home', 'Shop', 'Categories', 'About Us', 'Contact Us'].map((label) => {
                const path = label === 'Home' ? '/' : `/${label.toLowerCase().replace(' ', '')}`;
                return (
                  <Link
                    key={label}
                    to={path}
                    className={`text-[14px] font-bold tracking-wide uppercase transition-all duration-300 ${isActive(path) ? 'text-[var(--brand-primary)]' : 'text-[var(--text-primary)] hover:text-[var(--brand-primary)] opacity-90 hover:opacity-100'}`}
                  >
                    {label}
                  </Link>
                );
              })}
            </nav>

            {/* Icons - Right */}
            <div className="flex items-center gap-6">
              <button
                onClick={toggleDarkMode}
                className="w-8 h-8 flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--brand-primary)] transition-all duration-300 hover:scale-110"
                aria-label="Toggle Theme"
              >
                {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
              </button>

              <button className="w-8 h-8 flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--brand-primary)] transition-all duration-300 hover:scale-110">
                <FaSearch size={18} />
              </button>

              <Link to="/cart" className="w-8 h-8 flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--brand-primary)] transition-all duration-300 hover:scale-110 relative">
                <FaShoppingCart size={18} />
                <span className="absolute -top-1 -right-1 bg-[var(--brand-accent)] text-black text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                  2
                </span>
              </Link>

              {isLoggedIn ? (
                <div className="flex items-center gap-4 border-l border-gray-200 dark:border-gray-800 pl-4 ml-2">
                  <Link to="/profile" className="w-8 h-8 flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--brand-primary)] transition-all">
                    <FaRegUser size={18} />
                  </Link>
                  <button onClick={handleLogout} className="w-8 h-8 flex items-center justify-center text-red-500 hover:text-red-600 transition-all">
                    <FaSignOutAlt size={18} />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="w-8 h-8 flex items-center justify-center text-[var(--text-primary)] hover:text-[var(--brand-primary)] transition-all">
                  <FaRegUser size={18} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
