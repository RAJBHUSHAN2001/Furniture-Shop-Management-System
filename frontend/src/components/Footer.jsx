import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[var(--bg-surface)] text-[var(--text-primary)] border-t border-[var(--border-color)] pt-24 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* Brand Section */}
          <div className="lg:col-span-4 pr-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-[var(--brand-primary)] flex items-center justify-center text-white font-bold text-xl shadow-sm">
                F
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">Raj Furniture</h1>
            </div>
            <p className="text-[var(--text-muted)] text-[15px] leading-relaxed mb-8">
              Experience the finest Indian craftsmanship. Raj Furniture brings you luxury, comfort, and style tailored for modern homes across India.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--bg-primary)] flex items-center justify-center text-[var(--text-primary)] hover:text-white hover:bg-[var(--brand-primary)] transition-all duration-300 shadow-sm">
                <FaFacebookF size={14} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--bg-primary)] flex items-center justify-center text-[var(--text-primary)] hover:text-white hover:bg-[var(--brand-primary)] transition-all duration-300 shadow-sm">
                <FaTwitter size={14} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--bg-primary)] flex items-center justify-center text-[var(--text-primary)] hover:text-white hover:bg-[var(--brand-primary)] transition-all duration-300 shadow-sm">
                <FaInstagram size={14} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[var(--bg-primary)] flex items-center justify-center text-[var(--text-primary)] hover:text-white hover:bg-[var(--brand-primary)] transition-all duration-300 shadow-sm">
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-5">
            <h3 className="font-bold text-lg mb-8 tracking-tight uppercase text-[var(--brand-primary)] text-[11px] tracking-[0.3em]">Categories</h3>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 text-[15px] font-medium">Living Room</Link></li>
              <li><Link to="/products" className="text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 text-[15px] font-medium">Bed Room</Link></li>
              <li><Link to="/products" className="text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 text-[15px] font-medium">Office Space</Link></li>
              <li><Link to="/products" className="text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 text-[15px] font-medium">Dining & Kitchen</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-lg mb-8 tracking-tight uppercase text-[var(--brand-primary)] text-[11px] tracking-[0.3em]">Support</h3>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 text-[15px] font-medium">Contact Us</Link></li>
              <li><Link to="/faq" className="text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 text-[15px] font-medium">FAQ</Link></li>
              <li><Link to="/shipping" className="text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 text-[15px] font-medium">Shipping & Returns</Link></li>
              <li><Link to="/warranty" className="text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors duration-200 text-[15px] font-medium">Warranty Info</Link></li>
            </ul>
          </div>

          {/* Newsletter / Contact Info */}
          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="font-bold text-lg mb-8 tracking-tight uppercase text-[var(--brand-primary)] text-[11px] tracking-[0.3em]">Stay Updated</h3>
            <p className="text-[var(--text-muted)] text-[15px] mb-4">
              Subscribe to our newsletter and get 15% off your first order.
            </p>
            <div className="flex gap-2 mb-8">
              <input
                type="email"
                placeholder="Your email address..."
                className="premium-input flex-1"
              />
              <button className="btn-premium whitespace-nowrap !px-6">Subscribe</button>
            </div>

            <ul className="space-y-4 text-[15px] text-[var(--text-muted)]">
              <li className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-[var(--brand-primary)] mt-1" />
                <span className="leading-relaxed font-medium">Laxmi Industrial Estate, Andheri West, Mumbai, Maharashtra 400053</span>
              </li>
              <li className="flex items-center gap-4">
                <FaPhoneAlt className="text-[var(--brand-primary)]" />
                <span className="font-medium">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4">
                <FaEnvelope className="text-[var(--brand-primary)]" />
                <span className="font-medium">contact@rajfurniture.in</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--border-color)] pt-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--text-muted)] text-[14px] font-medium">
            &copy; {new Date().getFullYear()} Raj Furniture. All rights reserved.
          </p>
          <div className="flex gap-8 text-[14px] text-[var(--text-muted)] font-medium">
            <Link to="#" className="hover:text-[var(--brand-primary)] transition-colors duration-200">Privacy Policy</Link>
            <Link to="#" className="hover:text-[var(--brand-primary)] transition-colors duration-200">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
