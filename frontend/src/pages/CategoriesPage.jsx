import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

const CategoriesPage = () => {
    const navigate = useNavigate();

    const categories = [
        {
            id: "sofa",
            title: "Luxury Sofas",
            image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=800",
            description: "Handcrafted comfort for your living room."
        },
        {
            id: "bed",
            title: "Master Beds",
            image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=800",
            description: "Rest and rejuvenate in style."
        },
        {
            id: "table",
            title: "Dining Tables",
            image: "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&q=80&w=800",
            description: "Perfect settings for memorable meals."
        },
        {
            id: "chair",
            title: "Accent Chairs",
            image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&q=80&w=800",
            description: "Bold statements for any corner."
        }
    ];

    return (
        <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)]">
            <Navbar />

            <main className="max-w-[1600px] mx-auto px-10 py-32 mt-[100px]">
                <div className="text-center mb-20">
                    <span className="text-[var(--brand-primary)] tracking-[0.3em] uppercase text-sm font-bold block mb-4">Discovery</span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">Furniture Categories</h1>
                    <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-xl leading-relaxed">
                        Explore our curated collections of premium furniture, each piece crafted to bring luxury and elegance to your home.
                    </p>
                    <div className="h-1.5 w-32 bg-[var(--brand-primary)] mx-auto mt-12 rounded-full shadow-sm"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            onClick={() => navigate('/products')}
                            className="group relative h-[500px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl transition-all duration-700 hover:scale-[1.02]"
                        >
                            <img
                                src={cat.image}
                                alt={cat.title}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>

                            <div className="absolute bottom-0 left-0 p-12 w-full transform transition-transform duration-500 group-hover:-translate-y-4">
                                <h3 className="text-4xl font-bold text-white mb-4 tracking-tight">{cat.title}</h3>
                                <p className="text-white/80 text-lg mb-8 max-w-md opacity-0 group-hover:opacity-100 transition-opacity duration-500">{cat.description}</p>
                                <span className="inline-flex items-center text-[var(--brand-accent)] font-bold tracking-widest uppercase text-sm border-b-2 border-[var(--brand-accent)] pb-1 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                    Explore Collection
                                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CategoriesPage;
