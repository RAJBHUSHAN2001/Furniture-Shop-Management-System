import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
    return (
        <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)]">
            <Navbar />

            {/* Hero Section */}
            <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=2000"
                        alt="About Us Hero"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight animate-fade-in-up">Our Story</h1>
                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
                        Crafting timeless furniture pieces that transform houses into beautiful living spaces.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-6">A Legacy of Craftsmanship</h2>
                        <p className="text-[var(--text-muted)] text-lg leading-relaxed mb-6">
                            Founded in 2010, Furniture was born out of a passion for exceptional design and meticulous craftsmanship. We believe that furniture is more than just functional objects; they are the backdrop to your life's most precious moments.
                        </p>
                        <p className="text-[var(--text-muted)] text-lg leading-relaxed mb-8">
                            Every piece in our collection is carefully curated to blend modern aesthetics with enduring comfort, ensuring that our creations not only look stunning but withstand the test of time.
                        </p>
                        <div className="flex gap-4">
                            <div className="bg-[var(--bg-surface)] p-6 rounded-2xl border border-[var(--border-color)] text-center flex-1">
                                <h3 className="text-3xl font-bold text-[var(--brand-primary)] mb-2">10+</h3>
                                <p className="text-sm text-[var(--text-muted)] uppercase tracking-wider font-semibold">Years Experience</p>
                            </div>
                            <div className="bg-[var(--bg-surface)] p-6 rounded-2xl border border-[var(--border-color)] text-center flex-1">
                                <h3 className="text-3xl font-bold text-[var(--brand-primary)] mb-2">5k+</h3>
                                <p className="text-sm text-[var(--text-muted)] uppercase tracking-wider font-semibold">Happy Clients</p>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2 w-full h-[500px] rounded-[2rem] overflow-hidden shadow-2xl">
                        <img
                            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000"
                            alt="Craftsmanship"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="bg-[var(--bg-surface)] border-y border-[var(--border-color)] py-24">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-[var(--brand-primary)] tracking-[0.2em] uppercase text-sm font-bold block mb-2">Core Principles</span>
                        <h2 className="text-3xl md:text-5xl font-bold text-[var(--text-primary)]">Why Choose Us</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="glass-panel p-10 text-center hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 mx-auto bg-[var(--brand-light)] rounded-full flex items-center justify-center mb-6">
                                <h3 className="text-2xl font-bold text-[var(--brand-primary)]">🌿</h3>
                            </div>
                            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">Sustainable Materials</h3>
                            <p className="text-[var(--text-muted)]">We source our wood from responsibly managed forests and use eco-friendly finishes.</p>
                        </div>

                        <div className="glass-panel p-10 text-center hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 mx-auto bg-[var(--brand-light)] rounded-full flex items-center justify-center mb-6">
                                <h3 className="text-2xl font-bold text-[var(--brand-primary)]">✨</h3>
                            </div>
                            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">Premium Quality</h3>
                            <p className="text-[var(--text-muted)]">Uncompromising attention to detail and rigorous quality control for every item.</p>
                        </div>

                        <div className="glass-panel p-10 text-center hover:-translate-y-2 transition-transform duration-300">
                            <div className="w-16 h-16 mx-auto bg-[var(--brand-light)] rounded-full flex items-center justify-center mb-6">
                                <h3 className="text-2xl font-bold text-[var(--brand-primary)]">🚚</h3>
                            </div>
                            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4">White Glove Delivery</h3>
                            <p className="text-[var(--text-muted)]">Professional delivery and assembly service right inside your room of choice.</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default About;
