// Fichier : ocass-agent-ia/backend/controllers/productController.js
const Product = require('../models/Product');

const getProductsForAI = async () => {
  try {
    // Récupère tous les produits de la base
    const products = await Product.find({});
    
    // Transforme la liste en une chaîne de caractères lisible par l'IA
    return products.map(p => `- ${p.name}: ${p.price} FCFA (${p.stock} en stock)`).join('\n');
  } catch (error) {
    console.error("Erreur lecture base de données :", error);
    return "Aucun produit disponible pour le moment.";
  }
};

module.exports = { getProductsForAI };