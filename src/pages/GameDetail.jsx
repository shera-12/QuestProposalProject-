import { useState, useEffect, useContext } from 'react'
import { useParams } from 'react-router-dom'
import { getGameById } from '../services/api'
import { AuthContext } from '../context/AuthContext'
import axios from 'axios'

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1542751371-adc38496a9d5?w=800'

function GameDetail() {
  const { id } = useParams()
  const { user } = useContext(AuthContext)
  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)
  const [error, setError] = useState(null)
  const [showTrailer, setShowTrailer] = useState(false)

  useEffect(() => {
    setLoading(true)
    setError(null)
    loadGame()
  }, [id])

  const loadGame = async () => {
    setLoading(true)
    try {
      const res = await getGameById(id)
      setGame(res)
    } catch (err) {
      console.error('Error loading game:', err)
      setError('Failed to load game details')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!user || !game) return
    checkFavorite()
  }, [user, game])

  const checkFavorite = async () => {
    try {
      const res = await axios.get(`/api/favorites/${id}`)
      setIsFavorite(res.data.isFavorite)
    } catch (err) {
      setIsFavorite(false)
    }
  }

  const toggleFavorite = async () => {
    if (!user) return

    try {
      if (isFavorite) {
        await axios.delete(`/api/favorites/${id}`)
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
    e.target.src = DEFAULT_IMAGE
  }

  const handleTrailerClick = () => {
    setShowTrailer(!showTrailer)
  }

  if (loading) {
    return (
      <div className="page">
        <div className="container">
          <div className="game-detail-skeleton">
            <div className="skeleton" style={{ width: '400px', height: '280px', borderRadius: '12px' }}></div>
            <div style={{ flex: 1 }}>
              <div className="skeleton" style={{ height: '40px', width: '60%', marginBottom: '16px' }}></div>
              <div className="skeleton" style={{ height: '24px', width: '30%', marginBottom: '24px' }}></div>
              <div className="skeleton" style={{ height: '20px', width: '80%' }}></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !game) {
    return (
      <div className="page">
        <div className="container">
          <div className="favorites-empty">
            <h2>Game not found</h2>
            <p>{error || 'The game you are looking for does not exist.'}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page game-detail-page">
      <div className="container">
        <div className="game-detail-header">
          <div className="image-wrapper">
            <img
              src={game.background_image || DEFAULT_IMAGE}
              alt={game.name}
              className="game-detail-image"
              onError={handleImageError}
            />
            {game.trailer && (
              <button 
                className="trailer-btn"
                onClick={handleTrailerClick}
              >
                ▶ {showTrailer ? 'Hide Trailer' : 'Watch Trailer'}
              </button>
            )}
          </div>
          <div className="game-detail-info">
            <h1 className="game-detail-title">{game.name}</h1>
            <div className="game-detail-meta">
              <span className="game-detail-rating">★ {game.rating?.toFixed(1) || 'N/A'}</span>
              <span>{game.released}</span>
              {game.metacritic && <span className="metacritic-score">Metacritic: {game.metacritic}</span>}
            </div>
            <div className="game-detail-genres">
              {game.genres?.map((genre, idx) => (
                <span key={idx} className="game-detail-genre">{genre.name}</span>
              ))}
            </div>
            <div className="game-detail-platforms">
              {game.platforms?.map((p, idx) => (
                <span key={idx} className="platform-badge">{p.platform?.name || p.name}</span>
              ))}
            </div>
            {game.developer && (
              <div className="game-info-row">
                <strong>Developer:</strong> {game.developer}
              </div>
            )}
            {game.publisher && (
              <div className="game-info-row">
                <strong>Publisher:</strong> {Array.isArray(game.publisher) ? game.publisher.join(', ') : game.publisher}
              </div>
            )}
            {user && (
              <button
                onClick={toggleFavorite}
                className={`btn ${isFavorite ? 'btn-danger' : 'btn-primary'}`}
                style={{ marginTop: '24px' }}
              >
                {isFavorite ? '♥ Remove from Favorites' : '♡ Add to Favorites'}
              </button>
            )}
          </div>
        </div>

        {showTrailer && game.trailer && (
          <div className="trailer-section">
            <iframe
              src={game.trailer + '?autoplay=1'}
              title={`${game.name} Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        )}

        {game.screenshots && game.screenshots.length > 0 && (
          <div className="game-section">
            <h2 className="section-title">Screenshots</h2>
            <div className="screenshots-grid">
              {game.screenshots.map((shot, idx) => (
                <img 
                  key={idx} 
                  src={shot} 
                  alt={`Screenshot ${idx + 1}`} 
                  className="screenshot-img"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              ))}
            </div>
          </div>
        )}

        {game.description && (
          <div className="game-section">
            <h2 className="section-title">Synopsis</h2>
            <p className="game-description">{game.description}</p>
          </div>
        )}

        {game.requirements && (
          <div className="game-section">
            <h2 className="section-title">System Requirements</h2>
            <div className="requirements-box">
              <div className="requirement-item">
                <span className="requirement-label">Minimum:</span>
                <span className="requirement-text">{game.requirements.minimum || game.requirements}</span>
              </div>
              {game.requirements.recommended && (
                <div className="requirement-item">
                  <span className="requirement-label">Recommended:</span>
                  <span className="requirement-text">{game.requirements.recommended}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default GameDetail