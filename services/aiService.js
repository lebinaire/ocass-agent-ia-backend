// Fichier : ocass-agent-ia/backend/services/aiService.js
const { ChatGroq } = require("@langchain/groq");
const { getProductsForAI } = require('../controllers/productController');

const chatModel = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
  temperature: 0.7,
});

const getAgentResponse = async (userMessage) => {
  try {
    // 1. On va chercher les produits réels
    const productList = await getProductsForAI();
    
    // 2. On injecte ces données dans le contexte système
    const response = await chatModel.invoke([
      {
        role: "system",
        content: `Tu es un assistant commercial pour le marché Ocass. Voici le stock actuel :\n${productList}\nRéponds en français, sois poli et propose uniquement des produits disponibles.`
      },
      { role: "user", content: userMessage }
    ]);
    
    return response.content;
  } catch (error) {
    console.error("Erreur IA :", error.message);
    return "Désolé, je rencontre un problème technique.";
  }
};

module.exports = { getAgentResponse };