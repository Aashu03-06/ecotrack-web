
const generateMaterialAdvice = require("../services/gemini.service");

const chatWithAI = async (req, res) => {
  try {
    const {
      materialName,
      category,
      description,
      grade,
      quality,
      condition,
      quantity,
    } = req.body;

    if (!materialName || !materialName.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a material name.",
      });
    }

    const advice = await generateMaterialAdvice({
      materialName,
      category,
      description,
      grade,
      quality,
      condition,
      quantity,
    });

    res.status(200).json({
      success: true,
      reply: advice,
    });

  } catch (error) {
    console.error("AI Assistant Error:", error.message);

    res.status(500).json({
      success: false,
      message: "AI Assistant is temporarily unavailable. Please try again.",
    });
  }
};

module.exports = { chatWithAI };
