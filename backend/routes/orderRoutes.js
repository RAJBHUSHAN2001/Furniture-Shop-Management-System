const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

// ======================================
// 🟩 CUSTOMER ROUTES (Requires Auth)
// ======================================

// GET Orders for a specific User
router.get("/:userId", authMiddleware, async (req, res) => {
  const { userId } = req.params;

  // Protect so users can only view their own orders
  if (req.user.role !== "admin" && req.user.id !== userId) {
    return res.status(403).json({ message: "Forbidden: Cannot view other users' orders." });
  }

  try {
    const orders = await Order.find({ userId })
      .populate("items.productId", "name price")
      .sort({ createdAt: -1 });

    if (!orders || orders.length === 0) {
      return res.status(404).json({ message: "No orders found", orders: [] });
    }

    res.status(200).json({ orders });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Failed to fetch orders", orders: [] });
  }
});

// POST Place Order
router.post('/:userId', authMiddleware, async (req, res) => {
  const { userId } = req.params;
  const { paymentMethod } = req.body;

  if (req.user.role !== "admin" && req.user.id !== userId) {
    return res.status(403).json({ message: "Forbidden: Cannot place order for another user." });
  }

  try {
    const cart = await Cart.findOne({ userId }).populate('items.productId');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty or invalid' });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const orderItems = cart.items.map(item => ({
      productId: item.productId._id,
      name: item.productId.name,
      price: item.productId.price,
      quantity: item.quantity,
      subtotal: item.productId.price * item.quantity,
    }));

    const totalAmount = orderItems.reduce((acc, item) => acc + item.subtotal, 0);

    const newOrder = new Order({
      userId,
      userDetails: {
        name: user.name,
        contact: user.contact,
        address: user.address,
      },
      items: orderItems,
      totalAmount,
      paymentMethod,
      status: 'Pending',
    });

    await newOrder.save();
    await Cart.findOneAndDelete({ userId });

    res.status(201).json({ message: 'Order placed successfully', order: newOrder });

  } catch (error) {
    console.error('Error placing order:', error);
    res.status(500).json({ message: 'Failed to place order', error });
  }
});

// PUT Cancel Order
router.put("/cancel/:orderId", authMiddleware, async (req, res) => {
  const { orderId } = req.params;

  try {
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Protect so users can only cancel their own orders
    if (req.user.role !== "admin" && String(order.userId) !== req.user.id) {
      return res.status(403).json({ message: "Forbidden: Cannot cancel someone else's order" });
    }

    if (order.status === "Cancelled") {
      return res.status(400).json({ message: "Order is already cancelled" });
    }

    if (order.status === "Completed" || order.status === "Delivered") {
      return res.status(400).json({ message: "Cannot cancel a completed/delivered order" });
    }

    order.status = "Cancelled";
    await order.save();

    res.status(200).json({ message: "Order cancelled successfully", order });
  } catch (error) {
    console.error("Error cancelling order:", error);
    res.status(500).json({ message: "Failed to cancel order" });
  }
});


// ======================================
// 🟥 ADMIN ROUTES (Requires Admin)
// ======================================

// GET All Orders
router.get('/', adminMiddleware, async (req, res) => {
  try {
    const orders = await Order.find().populate("userId", "name email contact address").sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error('Error fetching all orders:', error);
    res.status(500).json({ message: 'Failed to fetch all orders' });
  }
});

// GET Order Count
router.get('/count', adminMiddleware, async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    res.json({ count: totalOrders });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET Revenue
router.get('/revenue', adminMiddleware, async (req, res) => {
  try {
    const totalRevenue = await Order.aggregate([
      { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } }
    ]);
    res.json({ revenue: totalRevenue[0]?.totalRevenue || 0 });
  } catch (error) {
    console.error('Error fetching revenue:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT Update order status
router.put("/:id", adminMiddleware, async (req, res) => {
  const { status } = req.body;

  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: "Error updating order" });
  }
});

// DELETE order
router.delete("/:id", adminMiddleware, async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.json({ message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting order" });
  }
});

module.exports = router;
