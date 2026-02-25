import React, { useState, useEffect } from "react";
import api, { IMAGE_BASE_URL } from "../api/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaTrash } from "react-icons/fa";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/cart/${userId}`);
      const items = response.data.cart.items || [];

      const updatedCart = items.map((item) => ({
        ...item,
        image: item.productId.image,
        name: item.productId.name,
        price: item.productId.price,
      }));

      setCartItems(updatedCart);
    } catch (error) {
      console.error("Error fetching cart:", error);
      setCartItems([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromCart = async (productId) => {
    try {
      await api.delete(`/cart/${userId}/${productId}`);
      fetchCart();
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const handleProceedToCheckout = () => {
    navigate("/user-details");
  };

  const orderTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  if (loading) {
    return (
      <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] flex flex-col">
        <Navbar />
        <main className="flex-grow max-w-7xl mx-auto px-6 py-16 w-full mt-[100px]">
          <div className="text-center mb-16">
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full w-32 mx-auto mb-4 animate-pulse"></div>
            <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg w-64 mx-auto animate-pulse"></div>
            <div className="h-px w-24 bg-gray-200 dark:bg-gray-700 mx-auto mt-8 opacity-50"></div>
          </div>
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-2/3 glass-panel p-8">
              <div className="space-y-8">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex gap-6 items-center border-b border-[var(--border-color)] pb-8">
                    <div className="w-24 h-24 bg-gray-200 dark:bg-gray-800 rounded animate-pulse shrink-0"></div>
                    <div className="flex-grow space-y-4">
                      <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded-full w-1/2 animate-pulse"></div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full w-1/4 animate-pulse"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/3">
              <div className="glass-panel p-8">
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-lg w-1/2 mb-6 animate-pulse"></div>
                <div className="space-y-4 mb-6 pb-6">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full w-full animate-pulse"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full w-3/4 animate-pulse"></div>
                </div>
                <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-full w-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-[1500px] mx-auto px-10 py-24 w-full mt-[100px]">
        <div className="text-center mb-16">
          <span className="text-[var(--brand-primary)] tracking-[0.2em] uppercase text-sm font-bold mb-2 block">Your Selection</span>
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--text-primary)]">Shopping Cart</h2>
          <div className="h-px w-24 bg-[var(--brand-primary)] mx-auto mt-8 opacity-50"></div>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 glass-panel">
            <p className="text-[var(--text-muted)] text-lg tracking-widest uppercase mb-8">Your curated collection is currently empty.</p>
            <button className="btn-outline-premium" onClick={() => navigate('/products')}>
              Explore Collections
            </button>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Cart Items List */}
            <div className="lg:w-2/3 glass-panel p-8">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-[var(--border-color)] text-[var(--text-muted)] text-xs uppercase tracking-widest font-semibold mb-6">
                <div className="col-span-6">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Total</div>
              </div>

              <div className="space-y-8">
                {cartItems.map((item) => (
                  <div key={item.productId._id} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center border-b border-[var(--border-color)] pb-8 last:border-0 last:pb-0">

                    <div className="col-span-1 md:col-span-6 flex gap-6 items-center">
                      <div className="w-24 h-24 bg-[var(--bg-surface)] flex-shrink-0 relative overflow-hidden group">
                        <img
                          src={`${IMAGE_BASE_URL}${item.image}`}
                          alt={item.name}
                          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                          onError={(e) => { e.target.src = "/placeholder.png"; }}
                        />
                        <button
                          onClick={() => handleRemoveFromCart(item.productId._id)}
                          className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[var(--text-muted)] hover:text-red-400"
                          title="Remove Item"
                        >
                          <FaTrash />
                        </button>
                      </div>
                      <div>
                        <h3 className="text-lg font-serif text-[var(--text-primary)] mb-1">{item.name}</h3>
                        <button
                          onClick={() => handleRemoveFromCart(item.productId._id)}
                          className="text-[var(--text-muted)] text-xs uppercase tracking-wider hover:text-[var(--brand-primary)] md:hidden mt-2"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="col-span-1 md:col-span-2 text-[var(--text-muted)] md:text-center text-sm">
                      <span className="md:hidden inline-block w-24 uppercase tracking-widest text-xs">Price:</span>
                      {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.price)}
                    </div>

                    <div className="col-span-1 md:col-span-2 md:text-center text-[var(--text-primary)] font-serif text-lg">
                      <span className="md:hidden inline-block w-24 text-[var(--text-muted)] uppercase tracking-widest text-xs font-sans">Qty:</span>
                      {item.quantity}
                    </div>

                    <div className="col-span-1 md:col-span-2 text-[var(--brand-primary)] font-semibold md:text-right text-lg">
                      <span className="md:hidden inline-block w-24 text-[var(--text-muted)] uppercase tracking-widest text-xs font-sans">Total:</span>
                      {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.price * item.quantity)}
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary Checkout Panel */}
            <div className="lg:w-1/3">
              <div className="glass-panel p-8 relative">
                <h3 className="text-2xl font-serif text-[var(--text-primary)] mb-6 border-b border-[var(--border-color)] pb-4">Order Summary</h3>

                <div className="space-y-4 text-sm mb-6 pb-6 border-b border-[var(--border-color)]">
                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Subtotal</span>
                    <span className="text-[var(--text-primary)]">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(orderTotal)}</span>
                  </div>
                  <div className="flex justify-between text-[var(--text-muted)]">
                    <span>Complimentary White-Glove Delivery</span>
                    <span className="text-[var(--brand-primary)]">Free</span>
                  </div>
                </div>

                <div className="flex justify-between items-end mb-8">
                  <span className="text-[var(--text-muted)] uppercase tracking-widest text-xs">Estimated Total</span>
                  <span className="text-3xl font-serif text-[var(--brand-primary)]">
                    {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(orderTotal)}
                  </span>
                </div>

                <button
                  className="w-full btn-premium py-4"
                  onClick={handleProceedToCheckout}
                >
                  Proceed to Secure Checkout
                </button>
              </div>
            </div>

          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
