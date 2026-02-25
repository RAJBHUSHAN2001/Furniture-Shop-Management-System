import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useLoadScript, Autocomplete } from "@react-google-maps/api";
import Navbar from "./Navbar";
import Footer from "./Footer";

const libraries = ["places"];

const UserDetailsPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    house: "",
    street: "",
    area: "",
    city: "",
    pincode: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const autocompleteRef = useRef(null);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyAqyJ4AK1JDLaMCn7qi0R3hhRl-PSccA0c", // replace this
    libraries,
  });

  const handlePlaceSelect = () => {
    const place = autocompleteRef.current.getPlace();
    const addressComponents = place.address_components;

    const getComp = (type) =>
      addressComponents?.find((comp) => comp.types.includes(type))?.long_name || "";

    setFormData((prev) => ({
      ...prev,
      street: getComp("route"),
      area: getComp("sublocality_level_1"),
      city: getComp("locality"),
      pincode: getComp("postal_code"),
    }));
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!/^\d{10}$/.test(formData.contact)) newErrors.contact = "Enter a valid 10-digit number";
    if (!formData.house || !formData.street || !formData.city) newErrors.address = "Complete address required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      localStorage.setItem("userDetails", JSON.stringify(formData));
      navigate("/payment");
    }
  };

  if (!isLoaded) {
    return (
      <div className="flex justify-center items-center py-32 bg-premium-black min-h-screen border-t border-premium-gray">
        <div className="w-16 h-16 border-4 border-premium-gray border-t-premium-gold rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-premium-black min-h-screen text-premium-text flex flex-col">
      <Navbar />

      <main className="flex-grow max-w-7xl mx-auto px-6 py-16 w-full mt-[100px] flex items-center justify-center">
        <div className="w-full max-w-2xl">
          <div className="text-center mb-12">
            <span className="text-premium-gold tracking-[0.2em] uppercase text-sm font-bold mb-2 block">Secure Checkout</span>
            <h2 className="text-3xl md:text-4xl font-serif text-white">Delivery Details</h2>
            <div className="h-px w-24 bg-premium-gold mx-auto mt-6 opacity-50"></div>
          </div>

          <div className="glass-panel p-8 md:p-12">
            <form className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-premium-muted text-xs font-semibold uppercase tracking-wider mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`premium-input ${errors.name ? 'border-red-500' : ''}`}
                    placeholder="Enter your full name"
                  />
                  {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name}</span>}
                </div>

                <div>
                  <label className="block text-premium-muted text-xs font-semibold uppercase tracking-wider mb-2">Contact Number</label>
                  <input
                    type="text"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    className={`premium-input ${errors.contact ? 'border-red-500' : ''}`}
                    placeholder="10-digit mobile number"
                  />
                  {errors.contact && <span className="text-red-500 text-xs mt-1 block">{errors.contact}</span>}
                </div>
              </div>

              <div>
                <label className="block text-premium-muted text-xs font-semibold uppercase tracking-wider mb-2">House / Flat No.</label>
                <input
                  type="text"
                  name="house"
                  value={formData.house}
                  onChange={handleChange}
                  className="premium-input"
                  placeholder="Apartment, suite, unit, building, floor, etc."
                />
              </div>

              <div>
                <label className="block text-premium-muted text-xs font-semibold uppercase tracking-wider mb-2">Street Address</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  className="premium-input"
                  placeholder="Street name and number"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-premium-muted text-xs font-semibold uppercase tracking-wider mb-2">Area / Landmark</label>
                  <input
                    type="text"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    className="premium-input"
                  />
                </div>

                <div>
                  <label className="block text-premium-muted text-xs font-semibold uppercase tracking-wider mb-2">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="premium-input"
                  />
                </div>

                <div>
                  <label className="block text-premium-muted text-xs font-semibold uppercase tracking-wider mb-2">Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="premium-input"
                  />
                </div>
              </div>

              {errors.address && <div className="p-3 bg-red-500/10 border border-red-500/50 text-red-500 text-sm">{errors.address}</div>}

              <div className="pt-6 mt-6 border-t border-premium-gray flex justify-end">
                <button type="button" onClick={handleNext} className="btn-premium w-full md:w-auto">
                  Continue to Payment
                </button>
              </div>

            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UserDetailsPage;
