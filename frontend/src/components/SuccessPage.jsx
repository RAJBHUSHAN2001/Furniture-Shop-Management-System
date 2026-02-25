import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { FaCheckCircle, FaCalendarAlt } from "react-icons/fa";

const SuccessPage = () => {
  const navigate = useNavigate();

  // Calculate Delivery Date (Next Day)
  const today = new Date();
  const deliveryDate = new Date(today);
  deliveryDate.setDate(today.getDate() + 1);

  const formattedDate = deliveryDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleGoHome = () => {
    navigate("/");
  };

  return (
    <div className="bg-premium-black min-h-screen text-premium-text flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-6 py-16 w-full mt-[100px] flex items-center justify-center">
        <div className="w-full max-w-2xl text-center glass-panel p-12 relative overflow-hidden">

          {/* Subtle Background Accent */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-premium-black via-premium-gold to-premium-black"></div>

          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400">
              <FaCheckCircle size={40} />
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Order Confirmed</h2>
          <p className="text-premium-muted text-lg mb-12">
            Thank you for elevating your space with Furniture Hub. Your order has been securely processed.
          </p>

          <div className="inline-block border border-premium-gray bg-premium-dark/50 p-6 md:p-8 mb-12 text-left">
            <div className="flex items-center gap-4 text-premium-gold mb-2">
              <FaCalendarAlt size={20} />
              <span className="uppercase tracking-widest text-xs font-bold">Estimated Delivery</span>
            </div>
            <h3 className="text-xl md:text-2xl font-serif text-white mt-2">
              {formattedDate}
            </h3>
          </div>

          <div>
            <button onClick={handleGoHome} className="btn-premium py-4 px-12 text-lg">
              Return to Collections
            </button>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SuccessPage;
