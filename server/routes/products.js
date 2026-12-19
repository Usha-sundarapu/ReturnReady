
const express = require("express");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// Get all products for logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const products = await Product.find({ userId: req.userId }).sort({
      createdAt: -1,
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

// Add a product
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      productName,
      category,
      price,
      purchaseDate,
      returnPeriodDays,
      warrantyMonths,
      invoiceUrl,
      warrantyUrl,
    } = req.body;

    if (
      !productName ||
      !category ||
      price === undefined ||
      !purchaseDate
    ) {
      return res.status(400).json({
        message: "Product name, category, price and purchase date are required",
      });
    }

    const product = await Product.create({
      userId: req.userId,
      productName,
      category,
      price,
      purchaseDate,
      returnPeriodDays,
      warrantyMonths,
      invoiceUrl,
      warrantyUrl,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: "Failed to add product" });
  }
});

// Update a product
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: "Failed to update product" });
  }
});

// Delete a product
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Failed to delete product" });
  }
});

module.exports = router;
