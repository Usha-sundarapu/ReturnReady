
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    purchaseDate: {
      type: Date,
      required: true,
    },
    returnPeriodDays: {
      type: Number,
      default: 0,
      min: 0,
    },
    warrantyMonths: {
      type: Number,
      default: 0,
      min: 0,
    },
    invoiceUrl: {
      type: String,
      default: "",
    },
    warrantyUrl: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
