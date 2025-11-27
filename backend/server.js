const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
// Pour charger les variables d'environnement
const app = express();
const port = 5000;
// Middleware
app.use(cors());
app.use(express.json());
// Pour parser le corps des requêtes en JSON
// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI, {
useNewUrlParser: true, useUnifiedTopology: true })
.then(() => console.log('MongoDB connecté'))
.catch((err) => console.error('Erreur de connexion à MongoDB:',
err));
// Définir un modèle pour les tâches
const taskSchema = new mongoose.Schema({
title: { type: String, required: true },
completed: { type: Boolean, default: false },
});
const Task = mongoose.model('Task', taskSchema);
// Route pour récupérer toutes les tâches
app.get('/api/tasks', async (req, res) => {
try { const tasks = await Task.find();
res.json(tasks);
} catch (error) {
res.status(500).json({
message: 'Erreur lors de la récupération des tâches' });
} });
// Démarrer le serveur
app.listen(port, () => {
console.log(`Server running at http://localhost:${port}`);
});