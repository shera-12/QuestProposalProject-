const axios = require('axios');

const STEAM_API_BASE = 'http://api.steampowered.com';

const getSteamClient = () => {
  const apiKey = process.env.STEAM_API_KEY;
  if (!apiKey || apiKey === 'your_steam_api_key_here') {
    return null;
  }
  return {
    baseURL: STEAM_API_BASE,
    params: { key: apiKey }
  };
};

const getPlayerSummaries = async (req, res) => {
  try {
    const { steamids } = req.params;
    const client = getSteamClient();
    
    if (!client) {
      return res.status(400).json({ 
        success: false,
        message: 'Steam API key not configured. Add STEAM_API_KEY to .env file.' 
      });
    }

    const response = await axios.get('/ISteamUser/GetPlayerSummaries/v0002/', {
      ...client,
      params: { ...client.params, steamids }
    });

    res.json({
      success: true,
      data: response.data.response
    });
  } catch (err) {
    console.error('Steam API error:', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch Steam data' });
  }
};

const getOwnedGames = async (req, res) => {
  try {
    const { steamid } = req.params;
    const client = getSteamClient();

    if (!client) {
      return res.status(400).json({ 
        success: false,
        message: 'Steam API key not configured' 
      });
    }

    const response = await axios.get('/IPlayerService/GetOwnedGames/v0001/', {
      ...client,
      params: { ...client.params, steamid, include_appinfo: 1 }
    });

    res.json({
      success: true,
      data: response.data.response
    });
  } catch (err) {
    console.error('Steam API error:', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch owned games' });
  }
};

const getFriendList = async (req, res) => {
  try {
    const { steamid, relationship } = req.params;
    const client = getSteamClient();

    if (!client) {
      return res.status(400).json({ 
        success: false,
        message: 'Steam API key not configured' 
      });
    }

    const response = await axios.get('/ISteamUser/GetFriendList/v0001/', {
      ...client,
      params: { ...client.params, steamid, relationship: relationship || 'all' }
    });

    res.json({
      success: true,
      data: response.data.friendslist
    });
  } catch (err) {
    console.error('Steam API error:', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch friend list' });
  }
};

const getPlayerAchievements = async (req, res) => {
  try {
    const { appid, steamid } = req.params;
    const client = getSteamClient();

    if (!client) {
      return res.status(400).json({ 
        success: false,
        message: 'Steam API key not configured' 
      });
    }

    const response = await axios.get('/ISteamUserStats/GetPlayerAchievements/v0001/', {
      ...client,
      params: { ...client.params, appid, steamid }
    });

    res.json({
      success: true,
      data: response.data.playerstats
    });
  } catch (err) {
    console.error('Steam API error:', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch achievements' });
  }
};

const getSteamStoreGame = async (req, res) => {
  try {
    const { appid } = req.params;
    const response = await axios.get(`https://store.steampowered.com/api/appdetails?appids=${appid}`);

    res.json({
      success: true,
      data: response.data[appid].data
    });
  } catch (err) {
    console.error('Steam Store API error:', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch Steam store data' });
  }
};

const getGameSchema = async (req, res) => {
  try {
    const { appid } = req.params;
    const client = getSteamClient();

    if (!client) {
      return res.status(400).json({ 
        success: false,
        message: 'Steam API key not configured' 
      });
    }

    const response = await axios.get('/ISteamUserStats/GetSchemaForGame/v0002/', {
      ...client,
      params: { ...client.params, appid }
    });

    res.json({
      success: true,
      data: response.data.game
    });
  } catch (err) {
    console.error('Steam API error:', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch game schema' });
  }
};

module.exports = {
  getPlayerSummaries,
  getOwnedGames,
  getFriendList,
  getPlayerAchievements,
  getSteamStoreGame,
  getGameSchema
};