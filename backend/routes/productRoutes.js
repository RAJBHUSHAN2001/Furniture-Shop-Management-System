const express = require("express");
const router = express.Router();
const multer = require("multer");
const Product = require("../models/Product");
const adminMiddleware = require("../middleware/adminMiddleware");

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create product (Admin only)
router.post("/", adminMiddleware, upload.single("image"), async (req, res) => {
  try {
    const productData = {
      name: req.body.name,
      price: parseFloat(req.body.price),
      category: req.body.category,
      description: req.body.description,
      image: req.file ? `/uploads/${req.file.filename}` : req.body.image,
      stock: parseInt(req.body.stock) || 0
    };

    const product = new Product(productData);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update product (Admin only)
router.put("/:id", adminMiddleware, upload.single("image"), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // If no new image is uploaded, retain the existing image
    const updatedProduct = {
      name: req.body.name || product.name,
      price: req.body.price ? parseFloat(req.body.price) : product.price,
      category: req.body.category || product.category,
      description: req.body.description || product.description,
      image: req.file ? `/uploads/${req.file.filename}` : product.image,
      stock: req.body.stock ? parseInt(req.body.stock) : product.stock,
      updatedAt: Date.now()
    };

    const updated = await Product.findByIdAndUpdate(req.params.id, updatedProduct, {
      new: true,
    });

    res.json({ message: "Product updated successfully", product: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE product (Admin only)
router.delete("/:id", adminMiddleware, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
