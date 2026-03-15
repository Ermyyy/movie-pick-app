'use client'

import { useEffect, useMemo, useState } from 'react'
import { MoviesList } from './MoviesList'
import { SearchInput } from './SearchInput'
import { Movie } from '@/types/movie'

export function MoviesPage() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [favorites, setFavorites] = useState<Movie[]>([])
  const [favoritesLoaded, setFavoritesLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('favorite-movies')

      if (saved) {
        const parsed: Movie[] = JSON.parse(saved)

        const uniqueFavorites = parsed.filter(
          (movie, index, self) =>
            index === self.findIndex((item) => item.imdbID === movie.imdbID)
        )

        setFavorites(uniqueFavorites)
      }
    } catch {
      setFavorites([])
    } finally {
      setFavoritesLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!favoritesLoaded) return
    localStorage.setItem('favorite-movies', JSON.stringify(favorites))
  }, [favorites, favoritesLoaded])

  useEffect(() => {
    function syncFavorites() {
      try {
        const saved = localStorage.getItem('favorite-movies')

        if (saved) {
          const parsed: Movie[] = JSON.parse(saved)

          const uniqueFavorites = parsed.filter(
            (movie, index, self) =>
              index === self.findIndex((item) => item.imdbID === movie.imdbID)
          )

          setFavorites(uniqueFavorites)
        } else {
          setFavorites([])
        }
      } catch {
        setFavorites([])
      }
    }

    window.addEventListener('focus', syncFavorites)
    window.addEventListener('pageshow', syncFavorites)

    return () => {
      window.removeEventListener('focus', syncFavorites)
      window.removeEventListener('pageshow', syncFavorites)
    }
  }, [])

  async function searchMovies() {
    if (!query.trim()) {
      setMovies([])
      setError('')
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        `/api/movies?query=${encodeURIComponent(query)}`
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch movies')
      }

      setMovies(data.Search || [])

      if (data.Response === 'False') {
        setError(data.Error || 'Nothing found')
      }
    } catch {
      setError('Не удалось загрузить фильмы')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  function toggleLike(movie: Movie) {
    setFavorites((prev) => {
      const isAlreadyLiked = prev.some(
        (likedMovie) => likedMovie.imdbID === movie.imdbID
      )

      if (isAlreadyLiked) {
        return prev.filter(
          (likedMovie) => likedMovie.imdbID !== movie.imdbID
        )
      }

      return [movie, ...prev]
    })
  }

  const favoriteCount = useMemo(() => favorites.length, [favorites])

  return (
    <main className="page">
      <div className="container">
        <header className="hero">
          <p className="heroSubtitle">MoviePicker</p>
          <h1 className="heroTitle">Find your next movie</h1>
          <p className="heroText">
            Search anything movies, save favorites and explore movies.
          </p>

          <div className="heroStats">
            <div className="heroStatCard">
              <span className="heroStatLabel">Favorites</span>
              <span className="heroStatValue">{favoriteCount}</span>
            </div>

            <div className="heroStatCard">
              <span className="heroStatLabel">Last query</span>
              <span className="heroStatValue heroStatValue--small">
                {query || '—'}
              </span>
            </div>
          </div>
        </header>

        <SearchInput
          value={query}
          onChange={setQuery}
          onSearch={searchMovies}
        />

        {favorites.length > 0 && (
          <section className="likedSection">
            <div className="sectionHeader">
              <h2 className="sectionTitle">Liked movies</h2>
              <p className="sectionText">
                Your saved movies always stay here.
              </p>
            </div>

            <MoviesList
              movies={favorites}
              favorites={favorites}
              onToggleFavorite={toggleLike}
            />
          </section>
        )}

        {loading && (
          <div className="searchScene">
            <div className="scanner">
              <div className="scannerRing scannerRing--one" />
              <div className="scannerRing scannerRing--two" />
              <div className="scannerRing scannerRing--three" />
              <div className="scannerCore">
                <div className="scannerDot scannerDot--one" />
                <div className="scannerDot scannerDot--two" />
                <div className="scannerDot scannerDot--three" />
              </div>
            </div>

            <p className="searchSceneTitle">Searching through the archive...</p>
            <p className="searchSceneText">
              Looking for titles, posters and hidden gems.
            </p>
          </div>
        )}

        {!loading && error && <p>{error}</p>}

        {!loading && !error && movies.length > 0 && (
          <section className="resultsSection">
            <div className="sectionHeader">
              <h2 className="sectionTitle">Search results</h2>
              <p className="sectionText">
                Found {movies.length} movies for “{query}”
              </p>
            </div>

            <MoviesList
              movies={movies}
              favorites={favorites}
              onToggleFavorite={toggleLike}
            />
          </section>
        )}

        {!loading && !error && query && movies.length === 0 && (
          <p>Ничего не найдено</p>
        )}
      </div>
    </main>
  )
}