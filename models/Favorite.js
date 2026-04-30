const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  game_id: { type: Number, required: true },
  game_name: String,
  game_image: String,
  game_rating: Number,
  released: String,
  added_at: { type: Date, default: Date.now }
});

favoriteSchema.index({ user_id: 1, game_id: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);