import axios from 'axios'

const API_URL = '/api/games'

export const getGames = async (params = {}) => {
  const res = await axios.get(API_URL, { params })
  return res.data
}

export const getGameById = async (id) => {
  const res = await axios.get(`${API_URL}/${id}`)
  return res.data
}

export const getGenres = async () => {
  const res = await axios.get(`${API_URL}/genres`)
  return res.data
}

export const getPlatforms = async () => {
  const res = await axios.get(`${API_URL}/platforms`)
  return res.data
}