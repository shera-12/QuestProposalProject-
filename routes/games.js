const express = require('express');
const router = express.Router();
const { getGames, getGameById, getGenres, getPlatforms, getSteamPrice } = require('../controllers/gamesController');

router.get('/', getGames);
router.get('/genres', getGenres);
router.get('/platforms', getPlatforms);
router.get('/steam/:id', getSteamPrice);
router.get('/:id', getGameById);

module.exports = router;