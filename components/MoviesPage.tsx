'use client'

import { useState } from 'react'
import { MoviesList } from './MoviesList'
import { SearchInput } from './SearchInput'
import { Movie } from '@/types/movie'

export function MoviesPage() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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
      console.log('OMDb data:', data)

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

  return (
    <main className="page">
      <div className="container">
        <header className="hero">
          <p className="heroSubtitle">Movie Finder</p>
          <h1 className="heroTitle">Find your next movie</h1>
          <p className="heroText">
            Search through a clean movie catalog interface and practice frontend basics.
          </p>
        </header>

        <SearchInput
          value={query}
          onChange={setQuery}
          onSearch={searchMovies}
        />

        {loading && <p>Загрузка...</p>}
        {!loading && error && <p>{error}</p>}

        {!loading && !error && movies.length > 0 && (
          <MoviesList movies={movies} />
        )}

        {!loading && !error && query && movies.length === 0 && (
          <p>Ничего не найдено</p>
        )}
      </div>
    </main>
  )
}