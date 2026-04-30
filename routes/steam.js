const express = require('express');
const router = express.Router();
const {
  getPlayerSummaries,
  getOwnedGames,
  getFriendList,
  getPlayerAchievements,
  getSteamStoreGame,
  getGameSchema
} = require('../controllers/steamController');

router.get('/player/:steamids', getPlayerSummaries);
router.get('/games/:steamid', getOwnedGames);
router.get('/friends/:steamid', getFriendList);
router.get('/achievements/:appid/:steamid', getPlayerAchievements);
router.get('/store/:appid', getSteamStoreGame);
router.get('/schema/:appid', getGameSchema);

module.exports = router;