
const Material = require("../models/Material");
const uploadToImageKit = require("../services/imagekit.service");

// Create Material Listing
const createMaterial = async (req, res) => {
  try {
    const {
      materialName,
      category,
      description,
      grade,
      quality,
      condition,
      quantity,
      price,
      location,
    } = req.body;

    // Upload images to ImageKit
    const images = await Promise.all(
      (req.files?.images || []).map((file) =>
        uploadToImageKit(file)
      )
    );

    // Upload videos to ImageKit
    const videos = await Promise.all(
      (req.files?.videos || []).map((file) =>
        uploadToImageKit(file)
      )
    );

    // Save material in MongoDB
    const material = await Material.create({
      materialName,
      category,
      description,
      grade,
      quality,
      condition,
      quantity,
      price,
      location,
      images,
      videos,
      seller: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Material listed successfully!",
      material,
    });

  } catch (error) {
    console.error("Material Creation Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Materials
const getMaterials = async (req, res) => {
  try {
    const materials = await Material.find()
      .populate("seller", "fullName accountType")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: materials.length,
      materials,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Material By ID
const getMaterialById = async (req, res) => {
  try {
    const material = await Material.findById(req.params.id)
      .populate("seller", "fullName email accountType");

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material not found",
      });
    }

    res.status(200).json({
      success: true,
      material,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createMaterial,
  getMaterials,
  getMaterialById,
};