
const generateMaterialAdvice = async ({
    materialName,
    category,
    description,
    grade,
    quality,
    condition,
    quantity,
  }) => {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("Gemini API key is missing.");
    }
  
    const { GoogleGenAI } = await import("@google/genai");
  
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  
    const prompt = `
  You are EcoTrack's AI Material Reuse Assistant.
  
  Analyze the following industrial leftover material:
  
  Material: ${materialName || "Not specified"}
  Category: ${category || "Not specified"}
  Description: ${description || "Not specified"}
  Grade: ${grade || "Not specified"}
  Quality: ${quality || "Not specified"}
  Condition: ${condition || "Not specified"}
  Quantity: ${quantity || "Not specified"}
  
  Provide a useful and practical analysis with these headings:
  
  1. Material Overview
  2. Potential Reuse Applications
  3. Suitable Industries
  4. Products That Can Be Made
  5. Environmental Benefits
  6. Storage and Safety Considerations
  
  Suggest realistic cross-industry reuse opportunities.
  Do not invent certifications or guarantee material suitability.
  Mention when laboratory testing or expert verification is needed.
  Use simple, professional English.
  `;
  
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });
  
    return response.text;
  };
  
  module.exports = generateMaterialAdvice;
  