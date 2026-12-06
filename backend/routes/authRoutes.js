
const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  googleLogin,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const User = require("../models/User");

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);

// Google Login
router.post("/google", googleLogin);

// Protected Profile API
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "Profile fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
