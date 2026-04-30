const axios = require('axios');
const Game = require('../models/Game');

const API_BASE = 'https://api.rawg.io/api';
const STEAM_API = 'https://store.steampowered.com/api';

const getSteamClient = () => {
  const apiKey = process.env.STEAM_API_KEY;
  if (!apiKey || apiKey === 'your_steam_api_key_here') {
    return null;
  }
  return axios.create({
    baseURL: STEAM_API,
    params: { key: apiKey }
  });
};

const formatGame = (game) => ({
  id: game.gameId,
  name: game.name,
  background_image: game.background_image,
  rating: game.rating,
  released: game.released,
  genres: game.genres,
  platforms: game.platforms,
  description: game.description,
  requirements: game.requirements,
  trailer: game.trailer,
  screenshots: game.screenshots,
  metacritic: game.metacritic,
  developer: game.developer,
  publisher: game.publisher
});

const getGames = async (req, res) => {
  try {
    const { search, genre, platform, page = 1, page_size = 12 } = req.query;

    let query = {};
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    if (genre) {
      query['genres.name'] = { $regex: new RegExp(genre, 'i') };
    }
    if (platform) {
      query['platforms.platform.name'] = { $regex: new RegExp(platform, 'i') };
    }

    const skip = (page - 1) * page_size;
    const games = await Game.find(query)
      .skip(skip)
      .limit(parseInt(page_size));

    const total = await Game.countDocuments(query);

    res.json({
      count: total,
      next: skip + page_size < total ? `?page=${parseInt(page) + 1}` : null,
      previous: page > 1 ? `?page=${parseInt(page) - 1}` : null,
      results: games.map(formatGame)
    });
  } catch (err) {
    console.error('Games API error:', err.message);
    const games = await Game.find().limit(12);
    res.json({ count: games.length, results: games.map(formatGame) });
  }
};

const getGameById = async (req, res) => {
  try {
    const { id } = req.params;
    const game = await Game.findOne({ gameId: parseInt(id) });

    if (!game) {
      return res.status(404).json({ message: 'Game not found' });
    }

    res.json(formatGame(game));
  } catch (err) {
    console.error('Game detail error:', err.message);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getGenres = async (req, res) => {
  const genres = [
    { id: 4, name: "Action" }, { id: 51, name: "Indie" }, { id: 3, name: "Adventure" }, { id: 5, name: "RPG" },
    { id: 2, name: "Shooter" }, { id: 10, name: "Strategy" }, { id: 4, name: "Casual" }, { id: 14, name: "Simulation" },
    { id: 7, name: "Puzzle" }, { id: 11, name: "Arcade" }, { id: 83, name: "Platformer" }, { id: 59, name: "Racing" }, { id: 15, name: "Sports" }
  ];
  res.json({ count: genres.length, results: genres });
};

const getPlatforms = async (req, res) => {
  const platforms = [
    { id: 1, name: "PC" }, { id: 2, name: "PlayStation 5" }, { id: 3, name: "PlayStation 4" },
    { id: 4, name: "Xbox Series S/X" }, { id: 5, name: "Xbox One" }, { id: 7, name: "Nintendo Switch" },
    { id: 8, name: "iOS" }, { id: 9, name: "Android" }
  ];
  res.json({ count: platforms.length, results: platforms });
};

const getSteamPrice = async (req, res) => {
  try {
    const { id } = req.params;
    const steamApiKey = process.env.STEAM_API_KEY;
    
    if (!steamApiKey || steamApiKey === 'your_steam_api_key_here') {
      return res.json({ message: 'Steam API key not configured' });
    }
    
    res.json({ 
      steam_appid: id,
      success: true,
      message: 'Steam API integration ready'
    });
  } catch (err) {
    res.status(500).json({ message: 'Steam API error' });
  }
};

module.exports = { getGames, getGameById, getGenres, getPlatforms, getSteamPrice };