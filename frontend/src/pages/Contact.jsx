import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for reaching out! We will get back to you shortly.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="bg-[var(--bg-primary)] min-h-screen text-[var(--text-primary)]">
            <Navbar />

            {/* Header Area */}
            <section className="bg-[var(--bg-surface)] border-b border-[var(--border-color)] pt-32 pb-16">
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <span className="text-[var(--brand-primary)] tracking-[0.2em] uppercase text-sm font-bold block mb-2">Get in Touch</span>
                    <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight">Contact Us</h1>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-24">
                <div className="flex flex-col lg:flex-row gap-16">

                    {/* Contact Information */}
                    <div className="lg:w-1/3 space-y-10">
                        <div>
                            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Visit Our Showroom</h3>
                            <p className="text-[var(--text-muted)] text-lg mb-2">Laxmi Industrial Estate</p>
                            <p className="text-[var(--text-muted)] text-lg mb-2">Andheri West, Mumbai 400053</p>
                            <p className="text-[var(--text-muted)] text-lg">India</p>
                        </div>

                        <hr className="border-[var(--border-color)]" />

                        <div>
                            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Contact Info</h3>
                            <div className="space-y-4">
                                <p className="flex items-center gap-4 text-[var(--text-muted)] text-lg">
                                    <span className="text-[var(--brand-primary)] font-bold">T:</span> +91 98765 43210
                                </p>
                                <p className="flex items-center gap-4 text-[var(--text-muted)] text-lg">
                                    <span className="text-[var(--brand-primary)] font-bold">E:</span> contact@rajfurniture.in
                                </p>
                            </div>
                        </div>

                        <hr className="border-[var(--border-color)]" />

                        <div>
                            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-6">Opening Hours</h3>
                            <div className="space-y-2 text-[var(--text-muted)] text-lg">
                                <p className="flex justify-between"><span>Mon - Fri:</span> <span>10:00 AM - 8:00 PM</span></p>
                                <p className="flex justify-between"><span>Saturday:</span> <span>10:00 AM - 6:00 PM</span></p>
                                <p className="flex justify-between"><span>Sunday:</span> <span>Closed</span></p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:w-2/3 glass-panel p-8 md:p-12 shadow-xl">
                        <h3 className="text-3xl font-bold text-[var(--text-primary)] mb-8">Send us a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold text-[var(--text-muted)] mb-2 uppercase tracking-wide">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="premium-input w-full"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-[var(--text-muted)] mb-2 uppercase tracking-wide">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="premium-input w-full"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-[var(--text-muted)] mb-2 uppercase tracking-wide">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="premium-input w-full"
                                    placeholder="How can we help you?"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-[var(--text-muted)] mb-2 uppercase tracking-wide">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="premium-input w-full min-h-[150px] rounded-2xl resize-none"
                                    placeholder="Write your message here..."
                                ></textarea>
                            </div>

                            <div className="pt-4">
                                <button type="submit" className="btn-premium w-full text-lg py-4">
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Contact;
