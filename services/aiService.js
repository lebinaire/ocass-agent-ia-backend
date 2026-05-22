// Fichier : ocass-agent-ia/backend/services/aiService.js
const { ChatGroq } = require("@langchain/groq");

// Initialisation avec le modèle actuel recommandé par Groq
const chatModel = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
  temperature: 0.7,
});

const getAgentResponse = async (userMessage) => {
  try {
    const response = await chatModel.invoke([
      {
        role: "system",
        content: "Tu es un assistant commercial expert pour le marché Ocass à Touba. Réponds en français de manière concise."
      },
      { role: "user", content: userMessage }
    ]);
    
    return response.content;
  } catch (error) {
    console.error("Détail de l'erreur Groq :", error.message);
    return "Erreur technique : Impossible de contacter l'intelligence artificielle.";
  }
};

module.exports = { getAgentResponse };