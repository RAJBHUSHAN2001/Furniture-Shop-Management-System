import React, { useState, useEffect } from "react";
import api, { IMAGE_BASE_URL } from "../api/api";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { v4 as uuidv4 } from "uuid";

const CustomerProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState({});

  useEffect(() => {
    const storedUserId = localStorage.getItem("userId");
    if (!storedUserId) {
      const newUserId = uuidv4().replace(/-/g, "").slice(0, 24);
      localStorage.setItem("userId", newUserId);
    }
    fetchProducts();
    loadCart();
  }, []);

  const userId = localStorage.getItem("userId");

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get("/products");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
      // Set empty array on error to prevent crashes
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const loadCart = async () => {
    try {
      const response = await api.get(`/cart/${userId}`);
      setCart(response.data.cart || {});
    } catch (error) {
      console.error("Error loading cart:", error);
    }
  };

  const saveCart = async (cartData) => {
    localStorage.setItem("cart", JSON.stringify(cartData));
    try {
      await api.post(`/cart/${userId}`, { cart: cartData });
    } catch (error) {
      console.error("Error saving cart:", error);
    }
  };

  const handleAddToCart = async (product) => {
    try {
      const response = await api.post(`/cart/${userId}`, {
        productId: product._id,
        quantity: cart[product._id] || 1,
      });

      if (response.data.success) {
        alert(`${product.name} added to cart!`);
      } else {
        alert("Product added to cart.");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Error adding product to cart.");
    }
  };

  const handleQuantityChange = (productId, change) => {
    setCart((prevCart) => {
      const newQuantity = (prevCart[productId] || 0) + change;
      if (newQuantity >= 1 && newQuantity <= 10) {
        const updatedCart = { ...prevCart, [productId]: newQuantity };
        saveCart(updatedCart);
        return updatedCart;
      }
      return prevCart;
    });
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  if (loading) {
    return (
      <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] flex flex-col">
        <Navbar />
        <div className="border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-6 py-4 relative z-40 shadow-sm">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="h-7 bg-gray-200 dark:bg-gray-700 rounded-lg w-48 animate-pulse"></div>
            <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-lg w-64 animate-pulse"></div>
          </div>
        </div>
        <main className="flex-grow max-w-7xl mx-auto px-6 py-16 w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="group flex flex-col glass-panel overflow-hidden border-[var(--border-color)] relative">
                <div className="aspect-[4/5] bg-gray-200 dark:bg-gray-800 animate-pulse"></div>
                <div className="p-6 flex flex-col flex-grow text-center bg-[var(--bg-surface)]">
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full w-1/3 mx-auto mb-4 animate-pulse"></div>
                  <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded-full w-3/4 mx-auto mb-4 animate-pulse"></div>
                  <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded-full w-1/2 mx-auto mb-6 animate-pulse"></div>
                  <div className="mt-auto space-y-4 px-2">
                    <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-full w-3/4 mx-auto animate-pulse"></div>
                    <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded-full w-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)] flex flex-col">
      <Navbar />

      {/* Category Filter Banner */}
      <div className="border-b border-[var(--border-color)] bg-[var(--bg-surface)] px-6 py-4 relative z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <h2 className="text-xl font-bold tracking-tight uppercase text-[var(--text-primary)]">Our Collection</h2>
          <div className="flex items-center gap-4">
            <span className="text-[var(--text-muted)] text-sm tracking-widest uppercase font-semibold">Filter:</span>
            <select
              className="bg-[var(--bg-primary)] border border-[var(--border-color)] text-[var(--text-primary)] px-4 py-2 focus:outline-none focus:border-[var(--brand-primary)] cursor-pointer transition-colors rounded-lg font-medium"
              onChange={handleCategoryChange}
              value={selectedCategory}
            >
              <option value="All">All Masterpieces</option>
              {[...new Set(products.map((product) => product.category))].map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Products Grid */}
      <main className="flex-grow max-w-[1600px] mx-auto px-10 py-24 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-12 gap-y-16">
          {filteredProducts.map((product) => (
            <div key={product._id} className="group flex flex-col glass-panel overflow-hidden border-[var(--border-color)] hover:border-[var(--brand-primary)] transition-all duration-300">
              <Link to={`/product/${product._id}`} className="block relative aspect-[4/5] overflow-hidden bg-[var(--bg-surface)] max-h-[400px]">
                <img
                  src={`${IMAGE_BASE_URL}${product.image}`}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800"; }}
                />
              </Link>

              <div className="p-6 flex flex-col flex-grow text-center bg-[var(--bg-surface)]">
                <p className="text-[var(--text-muted)] text-xs tracking-[0.2em] uppercase mb-2 font-semibold">{product.category}</p>
                <Link to={`/product/${product._id}`}>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] hover:text-[var(--brand-primary)] transition-colors mb-2">{product.name}</h3>
                </Link>
                <p className="text-[var(--brand-primary)] font-bold tracking-wide mb-6">
                  {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)}
                </p>

                <div className="mt-auto space-y-4 px-2">
                  <div className="flex items-center justify-between border border-[var(--border-color)] p-1 bg-[var(--bg-primary)] rounded-full hover:border-[var(--brand-primary)] transition-colors mx-auto w-3/4">
                    <button
                      className="w-8 h-8 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors disabled:opacity-50 font-bold"
                      onClick={() => handleQuantityChange(product._id, -1)}
                      disabled={cart[product._id] === 1 || !cart[product._id]}
                    >
                      -
                    </button>
                    <span className="text-[var(--text-primary)] font-bold">{cart[product._id] || 1}</span>
                    <button
                      className="w-8 h-8 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors disabled:opacity-50 font-bold"
                      onClick={() => handleQuantityChange(product._id, 1)}
                      disabled={cart[product._id] === 10}
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="w-full btn-outline-premium text-xs tracking-widest uppercase font-bold"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-[var(--text-muted)] text-lg tracking-widest uppercase font-semibold">No collections found in this category.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default CustomerProducts;
