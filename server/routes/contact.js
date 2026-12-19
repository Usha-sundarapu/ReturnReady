const express = require("express");
const Contact = require("../models/Contact");
const authMiddleware = require("../middleware/auth");
const adminMiddleware = require("../middleware/admin");

const router = express.Router();
// Public Contact Us form submission
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        message: "Please fill in all fields.",
      });
    }

    await Contact.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      message: "Your message has been submitted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to submit your message.",
    });
  }
});

// Admin-only: View submitted contact messages
router.get("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const messages = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch contact messages.",
    });
  }
});

module.exports = router;
router.get("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch contact messages",
    });
  }
});