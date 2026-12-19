
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const Document = require("../models/Document");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

const uploadDir = path.join(__dirname, "../uploads/documents");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + Math.round(Math.random() * 1e9) +
      path.extname(file.originalname).toLowerCase();

    cb(null, uniqueName);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, JPG and PNG files are allowed"));
    }
  },
});

// Upload document
router.post("/", authMiddleware, upload.single("document"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please select a document" });
    }

    const { productId, documentType } = req.body;

    const product = await Product.findOne({
      _id: productId,
      userId: req.userId,
    });

    if (!product) {
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ message: "Purchase not found" });
    }

    const savedDocument = await Document.create({
      userId: req.userId,
      productId: product._id,
      productName: product.productName,
      documentType,
      originalName: req.file.originalname,
      fileName: req.file.filename,
      filePath: req.file.path,
    });

    res.status(201).json(savedDocument);
  } catch (error) {
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({ message: "Document upload failed" });
  }
});

// Get documents belonging to logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const documents = await Document.find({
      userId: req.userId,
    }).sort({ createdAt: -1 });

    res.json(documents);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch documents" });
  }
});

// View or download document
router.get("/:id/download", authMiddleware, async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!document || !fs.existsSync(document.filePath)) {
      return res.status(404).json({ message: "Document not found" });
    }

    res.download(document.filePath, document.originalName);
  } catch (error) {
    res.status(500).json({ message: "Failed to download document" });
  }
});

// Return JSON for upload errors
router.use((err, req, res, next) => {
  res.status(400).json({ message: err.message || "Document upload error" });
});

module.exports = router;
