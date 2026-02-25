import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";

const Home = () => {
  return (
    <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)]">
      <Navbar />
      <Hero />
      <Categories />

      {/* Featured Categories Layout */}
      <section className="max-w-[1600px] mx-auto px-10 py-32">
        <div className="section-header">
          <span className="text-[var(--brand-primary)] tracking-[0.4em] uppercase text-xs font-black block mb-4">Discovery</span>
          <h2 className="section-title">Curated Collections.</h2>
          <div className="premium-divider"></div>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-xl font-medium leading-relaxed mt-8">
            Discover our handpicked selection of premium furniture designed to elevate your living spaces with uncompromising luxury and comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div id="sofa" className="h-96 glass-panel flex items-end p-6 group cursor-pointer relative overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800')", backgroundSize: "cover", backgroundPosition: "center" }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80 z-10 transition-opacity group-hover:opacity-60"></div>
            <div className="relative z-20 transform transition-transform duration-500 group-hover:-translate-y-2">
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Luxury Sofas</h3>
              <p className="text-[var(--brand-accent)] uppercase tracking-widest text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">View Collection →</p>
            </div>
          </div>

          <div id="bed" className="h-96 glass-panel flex items-end p-6 group cursor-pointer relative overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=800')", backgroundSize: "cover", backgroundPosition: "center" }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80 z-10 transition-opacity group-hover:opacity-60"></div>
            <div className="relative z-20 transform transition-transform duration-500 group-hover:-translate-y-2">
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Master Beds</h3>
              <p className="text-[var(--brand-accent)] uppercase tracking-widest text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">View Collection →</p>
            </div>
          </div>

          <div id="table" className="h-96 glass-panel flex items-end p-6 group cursor-pointer relative overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=800')", backgroundSize: "cover", backgroundPosition: "center" }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80 z-10 transition-opacity group-hover:opacity-60"></div>
            <div className="relative z-20 transform transition-transform duration-500 group-hover:-translate-y-2">
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Dining Tables</h3>
              <p className="text-[var(--brand-accent)] uppercase tracking-widest text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">View Collection →</p>
            </div>
          </div>

          <div id="chair" className="h-96 glass-panel flex items-end p-6 group cursor-pointer relative overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800')", backgroundSize: "cover", backgroundPosition: "center" }}>
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-80 z-10 transition-opacity group-hover:opacity-60"></div>
            <div className="relative z-20 transform transition-transform duration-500 group-hover:-translate-y-2">
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">Accent Chairs</h3>
              <p className="text-[var(--brand-accent)] uppercase tracking-widest text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-semibold">View Collection →</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default Home;
