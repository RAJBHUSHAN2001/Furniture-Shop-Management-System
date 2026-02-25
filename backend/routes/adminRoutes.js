const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const adminMiddleware = require("../middleware/adminMiddleware");

router.use(adminMiddleware);

// removed duplicate admin login from here to avoid unverified route leakage

// ✅ Admin Stats
router.get("/stats", async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const successfulOrders = await Order.countDocuments({ status: "Delivered" });
    const pendingOrders = await Order.countDocuments({ status: "Pending" });
    const failedOrders = await Order.countDocuments({ status: "Canceled" });

    res.json({ totalOrders, successfulOrders, pendingOrders, failedOrders });
  } catch (error) {
    console.error("Admin Stats Error:", error);
    res.status(500).json({ message: "❌ Failed to fetch stats" });
  }
});

// ✅ Get All Orders for Admin
router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find().populate("userId", "name email contact address").sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ success: false, message: "❌ Error fetching orders" });
  }
});

// ✅ Update Order Status
router.put("/orders/update", async (req, res) => {
  try {
    const { orderId, status } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, message: "❌ Order not found" });

    order.status = status;
    await order.save();

    res.status(200).json({ success: true, message: "✅ Order status updated" });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ success: false, message: "❌ Error updating order" });
  }
});

module.exports = router;
