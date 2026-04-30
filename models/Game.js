const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  gameId: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  background_image: String,
  rating: Number,
  released: String,
  genres: [{ name: String }],
  platforms: [{
    platform: { name: String }
  }],
  description: String,
  requirements: {
    minimum: String,
    recommended: String
  },
  trailer: String,
  screenshots: [String],
  metacritic: Number,
  developer: String,
  publisher: [String]
});

module.exports = mongoose.model('Game', gameSchema);