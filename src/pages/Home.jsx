import { useState, useEffect, useCallback } from 'react'
import { getGames, getGenres, getPlatforms } from '../services/api'
import GameCard from '../components/GameCard'
import SkeletonCard from '../components/SkeletonCard'

function Home() {
  const [games, setGames] = useState([])
  const [genres, setGenres] = useState([])
  const [platforms, setPlatforms] = useState([])
  const [loading, setLoading] = useState(true)
  const [initialLoad, setInitialLoad] = useState(true)
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('')
  const [platform, setPlatform] = useState('')
  const [page, setPage] = useState(1)

  useEffect(() => {
    loadFilters()
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      loadGames()
    }, 300)
    return () => clearTimeout(timer)
  }, [search, genre, platform, page])

  const loadFilters = async () => {
    try {
      const [genresRes, platformsRes] = await Promise.all([getGenres(), getPlatforms()])
      setGenres(genresRes.results || [])
      setPlatforms(platformsRes.results || [])
    } catch (err) {
      console.error('Error loading filters:', err)
    }
  }

  const loadGames = async () => {
    setLoading(true)
    try {
      const params = { page, page_size: 12 }
      if (search) params.search = search
      if (genre) params.genre = genre
      if (platform) params.platform = platform

      const res = await getGames(params)
      setGames(res.results || [])
    } catch (err) {
      console.error('Error loading games:', err)
      setGames([])
    } finally {
      setLoading(false)
      setInitialLoad(false)
    }
  }

  const handleSearchChange = (e) => {
    setSearch(e.target.value)
    setPage(1)
  }

  const handleGenreChange = (e) => {
    setGenre(e.target.value)
    setPage(1)
  }

  const handlePlatformChange = (e) => {
    setPlatform(e.target.value)
    setPage(1)
  }

  return (
    <div className="page">
      <div className="container">
        <h1 style={{ fontSize: '32px', marginBottom: '24px' }}>Discover Games</h1>

        <div className="search-bar">
          <div className="search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="input search-input"
              placeholder="Search games..."
              value={search}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        <div className="filters">
          <select className="filter-select" value={genre} onChange={handleGenreChange}>
            <option value="">All Genres</option>
            {genres.map(g => (
              <option key={g.id} value={g.name}>{g.name}</option>
            ))}
          </select>

          <select className="filter-select" value={platform} onChange={handlePlatformChange}>
            <option value="">All Platforms</option>
            {platforms.map(p => (
              <option key={p.id} value={p.name}>{p.name}</option>
            ))}
          </select>
        </div>

        {initialLoad || loading ? (
          <div className="game-grid">
            {[...Array(12)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : games.length > 0 ? (
          <>
            <div className="game-grid">
              {games.map(game => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '40px' }}>
              <button
                className="btn btn-outline"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </button>
              <span style={{ padding: '10px 20px', display: 'flex', alignItems: 'center' }}>Page {page}</span>
              <button
                className="btn btn-outline"
                onClick={() => setPage(p => p + 1)}
                disabled={games.length < 12}
              >
                Next
              </button>
            </div>
          </>
        ) : (
          <div className="favorites-empty">
            <h2>No games found</h2>
            <p>Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Home