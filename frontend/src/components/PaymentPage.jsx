import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { FaMoneyBillAlt, FaCreditCard, FaLock, FaCheckCircle, FaQrcode } from "react-icons/fa";

const PaymentPage = () => {
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [paymentDone, setPaymentDone] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");
  const userDetails = JSON.parse(localStorage.getItem("userDetails"));

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handlePayment = async () => {
    if (!userId) {
      alert("User is not logged in. Please login again.");
      navigate("/login");
      return;
    }

    if (!userDetails) {
      alert("User details are missing. Please go back and enter your delivery details.");
      navigate("/user-details");
      return;
    }

    if (paymentMethod === "Online" && !paymentDone) {
      alert("Please confirm the payment by clicking 'Payment Done' after scanning.");
      return;
    }

    try {
      const response = await api.post(`/orders/${userId}`, {
        paymentMethod,
        userDetails,
      });

      alert(`✅ Order placed successfully with ${paymentMethod}!`);
      navigate("/success");

      localStorage.removeItem("userDetails");
      // localStorage.removeItem("cart"); 
    } catch (error) {
      console.error("Error placing order:", error.response?.data || error.message);
      alert("❌ Failed to place order. Please try again.");
    }
  };

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-6 py-16 w-full mt-[100px] flex items-center justify-center">
        <div className="w-full max-w-2xl">

          <div className="text-center mb-12">
            <div className="flex justify-center items-center gap-2 text-[var(--brand-primary)] mb-4">
              <FaLock size={14} />
              <span className="tracking-[0.2em] uppercase text-xs font-bold">Secure Encrypted Checkout</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-[var(--text-primary)]">Payment Method</h2>
            <div className="h-px w-24 bg-[var(--brand-primary)] mx-auto mt-6 opacity-50"></div>
          </div>

          <div className="glass-panel p-8 md:p-12">
            <div className="space-y-4 mb-8">

              <label className={`block border ${paymentMethod === "COD" ? "border-[var(--brand-primary)] bg-[var(--brand-light)]/50" : "border-[var(--border-color)] bg-transparent"} p-8 cursor-pointer transition-all hover:border-[var(--brand-primary)]/50 relative overflow-hidden group rounded-2xl shadow-sm`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={paymentMethod === "COD"}
                  onChange={() => setPaymentMethod("COD")}
                  className="sr-only"
                />
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 flex items-center justify-center rounded-full ${paymentMethod === "COD" ? "bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]" : "bg-[var(--bg-primary)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"} transition-colors shadow-inner font-bold`}>
                    <FaMoneyBillAlt size={24} />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${paymentMethod === "COD" ? "text-[var(--brand-primary)]" : "text-[var(--text-primary)]"}`}>Cash on Delivery</h3>
                    <p className="text-[var(--text-muted)] text-sm mt-1">Pay with cash or card terminal upon delivery</p>
                  </div>
                </div>
                {paymentMethod === "COD" && (
                  <div className="absolute top-8 right-8 text-[var(--brand-primary)]">
                    <FaCheckCircle size={22} />
                  </div>
                )}
              </label>

              <label className={`block border ${paymentMethod === "Online" ? "border-[var(--brand-primary)] bg-[var(--brand-light)]/50" : "border-[var(--border-color)] bg-transparent"} p-8 cursor-pointer transition-all hover:border-[var(--brand-primary)]/50 relative overflow-hidden group rounded-2xl shadow-sm`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="Online"
                  checked={paymentMethod === "Online"}
                  onChange={() => {
                    setPaymentMethod("Online");
                    setPaymentDone(false);
                  }}
                  className="sr-only"
                />
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 flex items-center justify-center rounded-full ${paymentMethod === "Online" ? "bg-[var(--brand-primary)]/10 text-[var(--brand-primary)]" : "bg-[var(--bg-primary)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"} transition-colors shadow-inner font-bold`}>
                    <FaCreditCard size={24} />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold ${paymentMethod === "Online" ? "text-[var(--brand-primary)]" : "text-[var(--text-primary)]"}`}>UPI / Net Banking</h3>
                    <p className="text-[var(--text-muted)] text-sm mt-1">Instant secure transfer via UPI apps</p>
                  </div>
                </div>
                {paymentMethod === "Online" && (
                  <div className="absolute top-8 right-8 text-[var(--brand-primary)]">
                    <FaCheckCircle size={22} />
                  </div>
                )}
              </label>

            </div>

            {paymentMethod === "Online" && (
              <div className="p-10 border border-[var(--border-color)] bg-[var(--bg-surface)] text-center mb-10 rounded-3xl shadow-lg">
                <div className="flex justify-center items-center gap-2 text-[var(--text-primary)] font-bold text-xl mb-6">
                  <FaQrcode className="text-[var(--brand-primary)]" />
                  <h3>Scan to Pay</h3>
                </div>

                {isMobile ? (
                  <a
                    href="upi://pay?pa=user@upi&pn=UserName&mc=0000&tid=123456&tr=456789&tn=Payment"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-[#007bff] text-white px-8 py-4 rounded-md font-semibold tracking-wider hover:bg-[#0056b3] transition-colors shadow-lg"
                  >
                    Pay via UPI App
                  </a>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="p-4 bg-white rounded-sm mb-4">
                      <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=user@upi&pn=UserName"
                        alt="QR Code"
                        className="w-40 h-40"
                      />
                    </div>
                    <p className="text-premium-muted text-sm max-w-xs leading-relaxed">Scan this QR code with your mobile UPI app to securely complete the transaction.</p>
                  </div>
                )}

                <button
                  className={`mt-8 px-8 py-3 text-sm font-bold tracking-widest uppercase transition-colors border ${paymentDone ? 'bg-emerald-600/20 text-emerald-600 border-emerald-500/50' : 'bg-transparent text-[var(--brand-primary)] border-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white'} rounded-full`}
                  onClick={() => setPaymentDone(true)}
                >
                  {paymentDone ? "✓ Payment Verified" : "Confirm UPI Payment Sent"}
                </button>
              </div>
            )}

            <div className="pt-8 mt-8 border-t border-[var(--border-color)] flex justify-end">
              <button
                onClick={handlePayment}
                className="btn-premium w-full md:w-auto text-lg py-4 px-12"
              >
                {paymentMethod === "Online" && !paymentDone ? "Awaiting Payment" : "Finalize Order"}
              </button>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PaymentPage;
