const Favorite = require('../models/Favorite');

const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user_id: req.user.id }).sort({ added_at: -1 });
    res.json(favorites);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const addFavorite = async (req, res) => {
  try {
    const { game_id, game_name, game_image, game_rating, released } = req.body;

    if (!game_id || !game_name) {
      return res.status(400).json({ message: 'Game information required' });
    }

    const existing = await Favorite.findOne({ user_id: req.user.id, game_id });
    if (existing) {
      return res.status(400).json({ message: 'Game already in favorites' });
    }

    const favorite = await Favorite.create({
      user_id: req.user.id,
      game_id,
      game_name,
      game_image,
      game_rating,
      released
    });

    res.status(201).json({ message: 'Added to favorites' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const removeFavorite = async (req, res) => {
  try {
    const { game_id } = req.params;

    const result = await Favorite.findOneAndDelete({ user_id: req.user.id, game_id: parseInt(game_id) });

    if (!result) {
      return res.status(404).json({ message: 'Favorite not found' });
    }

    res.json({ message: 'Removed from favorites' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const checkFavorite = async (req, res) => {
  try {
    const { game_id } = req.params;

    const favorite = await Favorite.findOne({ user_id: req.user.id, game_id: parseInt(game_id) });

    res.json({ isFavorite: !!favorite });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getFavorites, addFavorite, removeFavorite, checkFavorite };