
const Material = require("../models/Material");
const PurchaseRequest = require("../models/PurchaseRequest");

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const [
      totalListings,
      availableMaterials,
      receivedRequests,
      myOrders,
      acceptedAsSeller,
      acceptedAsBuyer,
      recentMaterials,
      recentRequests,
    ] = await Promise.all([
      Material.countDocuments({ seller: userId }),

      Material.countDocuments({
        seller: userId,
        status: "Available",
      }),

      PurchaseRequest.countDocuments({ seller: userId }),

      PurchaseRequest.countDocuments({ buyer: userId }),

      PurchaseRequest.countDocuments({
        seller: userId,
        status: "Accepted",
      }),

      PurchaseRequest.countDocuments({
        buyer: userId,
        status: "Accepted",
      }),

      Material.find({ seller: userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .select("materialName category status createdAt"),

      PurchaseRequest.find({
        $or: [{ seller: userId }, { buyer: userId }],
      })
        .populate("material", "materialName")
        .populate("buyer", "fullName")
        .populate("seller", "fullName")
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    const recentActivity = [
      ...recentMaterials.map((item) => ({
        type: "listing",
        title: `Listed ${item.materialName}`,
        status: item.status,
        createdAt: item.createdAt,
      })),

      ...recentRequests.map((request) => ({
        type: "request",
        title: `${request.buyer?._id?.toString() === userId
          ? "You sent"
          : "You received"} a request for ${
          request.material?.materialName || "a material"
        }`,
        status: request.status,
        createdAt: request.createdAt,
      })),
    ]
      .sort(
        (a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
      )
      .slice(0, 7);

    res.status(200).json({
      success: true,
      stats: {
        totalListings,
        availableMaterials,
        receivedRequests,
        myOrders,
        acceptedDeals: acceptedAsSeller + acceptedAsBuyer,
      },
      recentActivity,
    });
  } catch (error) {
    console.error("Dashboard Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getDashboardStats };
