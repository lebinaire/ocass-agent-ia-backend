// Fichier : ocass-agent-ia/backend/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { getAgentResponse } = require('./services/aiService');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connecté à MongoDB avec succès'))
  .catch((err) => console.error('❌ Erreur de connexion MongoDB :', err));

// Route de base
app.get('/', (req, res) => {
  res.send('Ocass Agent IA Backend est opérationnel !');
});

// Route de test pour l'IA
app.post('/test-ai', async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Le message est requis" });
  }
  
  const reponse = await getAgentResponse(message);
  res.json({ reponse });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur le port ${PORT}`);
});