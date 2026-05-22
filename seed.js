// Fichier : ocass-agent-ia/backend/seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Notre catalogue de test pour le marché Ocass
const produitsOcass = [
  { name: 'Samsung Galaxy S23 Ultra', price: 650000, stock: 5, category: 'Téléphone' },
  { name: 'iPhone 14 Pro Max', price: 750000, stock: 3, category: 'Téléphone' },
  { name: 'Xiaomi Redmi Note 12', price: 125000, stock: 15, category: 'Téléphone' },
  { name: 'Tecno Spark 10', price: 85000, stock: 20, category: 'Téléphone' },
  { name: 'AirPods Pro 2', price: 150000, stock: 8, category: 'Accessoire' }
];

const seedDB = async () => {
  try {
    // Connexion à la base de données
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connecté à MongoDB pour l\'injection des données');

    // Optionnel : on vide la collection avant d'insérer pour éviter les doublons lors des tests
    await Product.deleteMany({});
    console.log('🧹 Ancien stock effacé');

    // Insertion des nouveaux produits
    await Product.insertMany(produitsOcass);
    console.log('📦 Nouveau stock ajouté avec succès !');

    // Fermeture de la connexion
    mongoose.connection.close();
    console.log('🔌 Déconnecté de MongoDB');
  } catch (error) {
    console.error('❌ Erreur lors de l\'injection :', error);
  }
};

// Lancement de la fonction
seedDB();