const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

// ✅ Config
const connectDB = require("./config/db");

// ✅ Route Imports
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/orderRoutes");
const adminRoutes = require("./routes/adminRoutes");
const profileRoutes = require("./routes/profileRoutes");

// ✅ App Initialization
const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Middlewares
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Database Connection
connectDB();

// ✅ Routes
app.use("/api", authRoutes); // Exposes /api/register, /api/login, /api/users, etc.
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

// For backwards compatibility if any frontend routes point to /admin instead of /api/admin
app.use("/admin", adminRoutes);

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
