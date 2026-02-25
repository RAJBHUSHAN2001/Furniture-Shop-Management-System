import { useState, useEffect } from "react";
import api, { IMAGE_BASE_URL } from "../api/api";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState({});

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      let data = response.data;

      // If no products from backend, use premium dummy data to avoid "empty" look
      if (!data || data.length === 0) {
        data = [
          {
            _id: "dummy1",
            name: "Marble Top Console Table",
            price: 45000,
            image: "https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=800",
            category: "Living Room",
            description: "A sophisticated console table with natural marble top."
          },
          {
            _id: "dummy2",
            name: "Scandinavian Bed Frame",
            price: 68000,
            image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=800",
            category: "Bedroom",
            description: "Minimalist oak frame with premium linen headboard."
          },
          {
            _id: "dummy3",
            name: "Modern Velvet Armchair",
            price: 32000,
            image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800",
            category: "Lounge",
            description: "Deep emerald velvet for ultimate luxury."
          }
        ];
      }

      const featuredProducts = data.slice(0, 6);
      setProducts(featuredProducts);

      const initialCart = {};
      featuredProducts.forEach((product) => {
        initialCart[product._id] = 1;
      });
      setCart(initialCart);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      alert("User not logged in!");
      return;
    }
    try {
      const response = await api.post(`/cart/${userId}`, {
        productId: product._id,
        quantity: cart[product._id]
      });
      if (response.data.success) {
        alert(`${product.name} added to cart!`);
      } else {
        alert('succesfuly add to cart');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart');
    }
  };

  const handleQuantityChange = (productId, change) => {
    const newCart = { ...cart };
    const newQuantity = (newCart[productId] || 0) + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      newCart[productId] = newQuantity;
      setCart(newCart);
    }
  };

  if (loading) {
    return (
      <section className="bg-[var(--bg-surface)] border-y border-[var(--border-color)] py-24 overflow-hidden relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            <div className="lg:w-1/3 lg:space-y-6 lg:self-start z-10 w-full animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full w-24 mb-2"></div>
              <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg w-3/4 mb-4"></div>
              <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded-lg w-full mb-8"></div>
            </div>
            <div className="lg:w-2/3 flex gap-6 overflow-x-hidden pb-8 pt-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="shrink-0 w-[280px] sm:w-[350px] flex flex-col bg-[var(--bg-primary)] rounded-[2rem] overflow-hidden border border-[var(--border-color)]">
                  <div className="aspect-[4/5] bg-gray-200 dark:bg-gray-800 animate-pulse"></div>
                  <div className="p-6 md:p-8 flex flex-col flex-grow bg-[var(--bg-surface)] space-y-4">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full w-1/3 animate-pulse"></div>
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-lg w-3/4 animate-pulse"></div>
                    <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded-lg w-full animate-pulse mt-4"></div>
                    <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-full w-full animate-pulse mt-auto"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[var(--bg-surface)] border-y border-[var(--border-color)] py-20 lg:py-24 overflow-hidden relative">
      <div className="max-w-[1600px] mx-auto px-10 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Left Text Block */}
          <div className="lg:w-[40%] space-y-10 z-10 w-full text-left">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-px w-10 bg-[var(--brand-primary)]"></div>
                <span className="text-[var(--brand-primary)] tracking-[0.4em] uppercase text-[10px] font-black block">New Collection</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[var(--text-primary)] tracking-tighter leading-none uppercase">
                New<br />Arrivals.
              </h2>
            </div>
            <p className="text-[var(--text-muted)] text-base leading-relaxed max-w-sm font-medium opacity-90">
              Experience the pinnacle of Indian design. Our newest pieces blend traditional artistry with modern sophistication.
            </p>
            <div className="flex gap-6 pt-6">
              <button className="btn-premium !px-12 !py-5 shadow-2xl hover:scale-105 transition-all" onClick={() => navigate('/products')}>
                Explore Collection
              </button>
            </div>
          </div>

          {/* Right Horizontal Slider */}
          <div className="lg:w-[60%] flex gap-12 overflow-x-auto pb-16 snap-x snap-mandatory pt-8 hide-scrollbar scroll-smooth" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <style>{`
              .hide-scrollbar::-webkit-scrollbar {
                display: none;
              }
              .hide-scrollbar {
                -ms-overflow-style: none;  /* IE and Edge */
                scrollbar-width: none;  /* Firefox */
              }
            `}</style>
            <div className="flex gap-10 lg:gap-14 hide-scrollbar flex-nowrap w-max pr-12">
              {products.map((product) => (
                <div key={product._id} className="snap-start shrink-0 w-[280px] sm:w-[350px] group flex flex-col bg-[var(--bg-primary)] rounded-[2rem] overflow-hidden border border-[var(--border-color)] hover:border-[var(--brand-primary)] transition-all duration-500 hover:shadow-xl">
                  {/* Image Container */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-surface)]">
                    <img
                      src={`${IMAGE_BASE_URL}${product.image}`}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110 opacity-95 group-hover:opacity-100"
                      onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800"; }}
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
                    <div className="absolute top-5 right-5 bg-white/90 dark:bg-black/90 backdrop-blur-sm text-[var(--text-primary)] tracking-widest uppercase px-4 py-2 text-[10px] font-bold rounded-full shadow-sm">
                      New
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-6 md:p-8 flex flex-col flex-grow bg-[var(--bg-surface)]">
                    <div className="mb-4">
                      <p className="text-[var(--text-muted)] text-[11px] tracking-[0.2em] uppercase font-bold mb-2">{product.category || "Designer Collection"}</p>
                      <h3 className="text-xl font-bold text-[var(--text-primary)] mb-1 truncate group-hover:text-[var(--brand-primary)] transition-colors">{product.name}</h3>
                      <p className="text-[var(--brand-primary)] font-bold tracking-wide text-lg">
                        {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(product.price)}
                      </p>
                    </div>

                    <p className="text-[var(--text-muted)] text-sm mb-8 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mt-auto space-y-4">
                      <div className="flex items-center justify-between border border-[var(--border-color)] p-1 bg-[var(--bg-primary)] rounded-full px-2 shadow-sm">
                        <button
                          className="w-10 h-10 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors disabled:opacity-30 font-bold text-lg"
                          onClick={() => handleQuantityChange(product._id, -1)}
                          disabled={cart[product._id] === 1}
                        >
                          -
                        </button>
                        <span className="text-[var(--text-primary)] font-bold text-base w-8 text-center">{cart[product._id]}</span>
                        <button
                          className="w-10 h-10 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--brand-primary)] transition-colors disabled:opacity-30 font-bold text-lg"
                          onClick={() => handleQuantityChange(product._id, 1)}
                          disabled={cart[product._id] === 10}
                        >
                          +
                        </button>
                      </div>

                      <button
                        className="w-full btn-premium py-3.5 text-sm uppercase tracking-wider shadow-md hover:shadow-lg"
                        onClick={() => handleAddToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Buttons */}
          <div className="flex lg:hidden flex-col sm:flex-row gap-4 mt-4 w-full px-2">
            <button className="btn-premium w-full text-sm py-4">Shop All New</button>
            <button className="btn-outline-premium w-full border-[var(--border-color)] text-[var(--text-primary)] text-sm py-4">View Catalogs</button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Categories;
