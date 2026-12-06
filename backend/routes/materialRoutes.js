
const express = require("express");
const multer = require("multer");

const router = express.Router();

const {
  createMaterial,
  getMaterials,
  getMaterialById,
} = require("../controllers/materialController");

const protect = require("../middleware/authMiddleware");

// Multer Configuration
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024,
  },
});

// Get All Materials
router.get("/", getMaterials);
router.get("/:id", getMaterialById);

// Create Material Listing
router.post(
  "/",
  protect,
  upload.fields([
    { name: "images", maxCount: 10 },
    { name: "videos", maxCount: 5 },
  ]),
  createMaterial
);

module.exports = router;
