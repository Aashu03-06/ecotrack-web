
const PurchaseRequest = require("../models/PurchaseRequest");
const Material = require("../models/Material");
const Message = require("../models/Message");

// Create Purchase Request
const createPurchaseRequest = async (req, res) => {
  try {
    const { materialId, requestedQuantity, offeredPrice, message } = req.body;

    if (!materialId || !requestedQuantity) {
      return res.status(400).json({
        success: false,
        message: "Material and requested quantity are required",
      });
    }

    const material = await Material.findById(materialId);

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material not found",
      });
    }

    if (material.status !== "Available") {
      return res.status(400).json({
        success: false,
        message: "This material is not available",
      });
    }

    if (material.seller.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: "You cannot purchase your own material",
      });
    }

    if (Number(requestedQuantity) > material.quantity) {
      return res.status(400).json({
        success: false,
        message: "Requested quantity exceeds available quantity",
      });
    }

    const purchaseRequest = await PurchaseRequest.create({
      material: materialId,
      buyer: req.user.id,
      seller: material.seller,
      requestedQuantity,
      offeredPrice,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Purchase request sent successfully!",
      purchaseRequest,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get Purchase Requests Received by Seller
const getSellerPurchaseRequests = async (req, res) => {
    try {
      const requests = await PurchaseRequest.find({
        seller: req.user.id,
      })
        .populate("material", "materialName category price")
        .populate("buyer", "fullName email accountType")
        .sort({ createdAt: -1 });
  
      res.status(200).json({
        success: true,
        count: requests.length,
        requests,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

// Get Purchase Requests Sent by Buyer
const getBuyerPurchaseRequests = async (req, res) => {
  try {
    const requests = await PurchaseRequest.find({
      buyer: req.user.id,
    })
      .populate("material", "materialName category price location")
      .populate("seller", "fullName email accountType")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      requests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

  // Update Purchase Request Status
const updatePurchaseRequest = async (req, res) => {
    try {
      const { status, counterOfferPrice } = req.body;
  
      const purchaseRequest = await PurchaseRequest.findById(req.params.id);
  
      if (!purchaseRequest) {
        return res.status(404).json({
          success: false,
          message: "Purchase request not found",
        });
      }
  
      if (purchaseRequest.seller.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: "You are not authorized to update this request",
        });
      }
  
      if (!["Accepted", "Rejected", "Countered"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid request status",
        });
      }
  
      if (status === "Countered") {
        if (counterOfferPrice === undefined || Number(counterOfferPrice) < 0) {
          return res.status(400).json({
            success: false,
            message: "Valid counter offer price is required",
          });
        }
  
        purchaseRequest.counterOfferPrice = Number(counterOfferPrice);
      }
  
      purchaseRequest.status = status;
  
      await purchaseRequest.save();
  
      res.status(200).json({
        success: true,
        message: `Purchase request ${status.toLowerCase()} successfully!`,
        purchaseRequest,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };

  // Get All Chat Conversations for Logged-in User
const getMyConversations = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find all chat rooms in which the user has sent or received messages
    const roomIds = await Message.distinct("roomId", {
      $or: [
        { sender: userId },
        { receiver: userId },
      ],
    });

    if (!roomIds.length) {
      return res.status(200).json({
        success: true,
        count: 0,
        conversations: [],
      });
    }

    // Fetch related purchase requests
    const requests = await PurchaseRequest.find({
      _id: { $in: roomIds },
      $or: [
        { buyer: userId },
        { seller: userId },
      ],
    })
      .populate("buyer", "fullName email accountType")
      .populate("seller", "fullName email accountType")
      .populate("material", "materialName category")
      .lean();

    // Fetch messages, newest first
    const allMessages = await Message.find({
      roomId: { $in: roomIds },
    })
      .sort({ createdAt: -1 })
      .lean();

    // Keep only the latest message for each conversation
    const latestMessages = {};

    allMessages.forEach((msg) => {
      if (!latestMessages[msg.roomId]) {
        latestMessages[msg.roomId] = msg;
      }
    });

    const conversations = requests
      .map((request) => {
        const isBuyer =
          String(request.buyer?._id) === String(userId);

        const otherUser = isBuyer
          ? request.seller
          : request.buyer;

        const lastMessage = latestMessages[String(request._id)];

        return {
          requestId: String(request._id),
          otherUser,
          material: request.material,
          lastMessage: lastMessage
            ? lastMessage.message
            : "",
          lastMessageTime: lastMessage
            ? lastMessage.createdAt
            : request.updatedAt,
          status: request.status,
        };
      })
      .sort(
        (a, b) =>
          new Date(b.lastMessageTime) - new Date(a.lastMessageTime)
      );

    res.status(200).json({
      success: true,
      count: conversations.length,
      conversations,
    });
  } catch (error) {
    console.error("Get Conversations Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createPurchaseRequest,
  getSellerPurchaseRequests,
  getBuyerPurchaseRequests,
  updatePurchaseRequest,
  getMyConversations,
};