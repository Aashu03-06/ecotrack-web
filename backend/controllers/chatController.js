
const Message = require("../models/Message");
const PurchaseRequest = require("../models/PurchaseRequest");

const getMessages = async (req, res) => {
  try {
    const { requestId } = req.params;
    const userId = req.user.id;

    const request = await PurchaseRequest.findById(requestId)
      .populate("buyer", "fullName email accountType")
      .populate("seller", "fullName email accountType")
      .populate("material", "materialName category");

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Purchase request not found.",
      });
    }

    const isBuyer = request.buyer._id.toString() === userId;
    const isSeller = request.seller._id.toString() === userId;

    if (!isBuyer && !isSeller) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to access this chat.",
      });
    }

    const messages = await Message.find({
      roomId: requestId,
    })
      .populate("sender", "fullName")
      .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      request,
      messages,
    });

  } catch (error) {
    console.error("Chat Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getMessages };
