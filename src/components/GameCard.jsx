import { Link } from 'react-router-dom'
import { useContext, useState, useEffect } from 'react'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios'

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1542751371-adc38496a9d5?w=800'

function GameCard({ game }) {
  const { user } = useContext(AuthContext)
  const [isFavorite, setIsFavorite] = useState(false)
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    if (user) {
      checkFavorite()
    }
  }, [user, game.id])

  const checkFavorite = async () => {
    try {
      const res = await axios.get(`/api/favorites/${game.id}`)
      setIsFavorite(res.data.isFavorite)
    } catch (err) {
      setIsFavorite(false)
    }
  }

  const toggleFavorite = async (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      return
    }

    try {
      if (isFavorite) {
        await axios.delete(`/api/favorites/${game.id}`)
        setIsFavorite(false)
      } else {
        await axios.post('/api/favorites', {
          game_id: game.id,
          game_name: game.name,
          game_image: game.background_image,
          game_rating: game.rating,
          released: game.released
        })
        setIsFavorite(true)
      }
    } catch (err) {
      console.error('Favorite error:', err)
    }
  }

  const handleImageError = (e) => {
    setImageError(true)
    e.target.src = DEFAULT_IMAGE
  }

  const displayImage = imageError ? DEFAULT_IMAGE : game.background_image || DEFAULT_IMAGE

  return (
    <Link to={`/game/${game.id}`} className="card">
      <div style={{ position: 'relative' }}>
        <img
          src={displayImage}
          alt={game.name}
          className="game-card-image"
          onError={handleImageError}
        />
        {game.trailer && (
          <div className="trailer-indicator" title="Has trailer">
            ▶
          </div>
        )}
        {user && (
          <button
            className={`favorite-btn ${isFavorite ? 'active' : 'inactive'}`}
            onClick={toggleFavorite}
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              background: 'rgba(0,0,0,0.7)',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {isFavorite ? '♥' : '♡'}
          </button>
        )}
      </div>
      <div className="game-card-content">
        <h3 className="game-title">{game.name}</h3>
        <div className="game-info">
          <span className="game-rating">★ {game.rating?.toFixed(1) || 'N/A'}</span>
          <span className="game-year">{game.released?.split('-')[0] || 'TBA'}</span>
        </div>
        <div className="genre-tags">
          {game.genres?.slice(0, 3).map((genre, idx) => (
            <span key={idx} className="genre-tag">{genre.name}</span>
          ))}
        </div>
      </div>
    </Link>
  )
}

export default GameCard