import { useState, useEffect, useContext } from 'react'
import { Link, Navigate } from 'react-router-dom'
import axios from 'axios'
import { AuthContext } from '../context/AuthContext'
import GameCard from '../components/GameCard'

function Favorites() {
  const { user, loading: authLoading } = useContext(AuthContext)
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadFavorites()
    }
  }, [user])

  const loadFavorites = async () => {
    setLoading(true)
    try {
      const res = await axios.get('/api/favorites')
      setFavorites(res.data)
    } catch (err) {
      console.error('Error loading favorites:', err)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="page">
        <div className="container">
          <div className="loading">Loading...</div>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" />
  }

  return (
    <div className="page favorites-page">
      <div className="container">
        <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>My Favorites</h1>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : favorites.length > 0 ? (
          <div className="game-grid">
            {favorites.map(fav => (
              <GameCard
                key={fav.id}
                game={{
                  id: fav.game_id,
                  name: fav.game_name,
                  background_image: fav.game_image,
                  rating: fav.game_rating,
                  released: fav.released,
                  genres: [],
                  platforms: []
                }}
              />
            ))}
          </div>
        ) : (
          <div className="favorites-empty">
            <h2>No favorites yet</h2>
            <p>Start adding games to your collection</p>
            <Link to="/" className="btn btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>
              Discover Games
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Favorites