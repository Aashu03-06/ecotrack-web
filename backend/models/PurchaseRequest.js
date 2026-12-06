const mongoose = require("mongoose");

const purchaseRequestSchema = new mongoose.Schema(
  {
    material: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Material",
      required: true,
    },

    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    requestedQuantity: {
      type: Number,
      required: true,
      min: 1,
    },

    offeredPrice: {
      type: Number,
      min: 0,
    },

    message: {
      type: String,
      trim: true,
    },

    counterOfferPrice: {
      type: Number,
      min: 0,
    },

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected", "Countered"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

const PurchaseRequest = mongoose.model(
  "PurchaseRequest",
  purchaseRequestSchema
);

module.exports = PurchaseRequest;