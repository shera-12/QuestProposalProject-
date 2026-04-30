require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

const authRoutes = require('./routes/auth');
const gamesRoutes = require('./routes/games');
const favoritesRoutes = require('./routes/favorites');
const steamRoutes = require('./routes/steam');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/games', gamesRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/steam', steamRoutes);

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'QuestLog API is running',
    apis: {
      games: '/api/games',
      auth: '/api/auth',
      favorites: '/api/favorites',
      steam: '/api/steam'
    }
  });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});