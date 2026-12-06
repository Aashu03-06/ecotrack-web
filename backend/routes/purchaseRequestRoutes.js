const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createPurchaseRequest,
  getSellerPurchaseRequests,
  getBuyerPurchaseRequests,
  updatePurchaseRequest,
  getMyConversations,
} = require("../controllers/purchaseRequestController");


// Send Purchase Request
router.post("/", protect, createPurchaseRequest);
// Get Seller's Purchase Requests
router.get("/seller", protect, getSellerPurchaseRequests);

// Get Buyer's Purchase Requests
router.get("/buyer", protect, getBuyerPurchaseRequests);

// Get All Chat Conversations
router.get("/conversations", protect, getMyConversations);

// Update Purchase Request
router.put("/:id", protect, updatePurchaseRequest);


module.exports = router;