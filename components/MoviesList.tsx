import { MovieCard } from './MovieCard'
import type { Movie } from '@/types/movie'

type MoviesListProps = {
  movies: Movie[]
  favorites: Movie[]
  onToggleFavorite: (movie: Movie) => void
}

export function MoviesList({
  movies,
  favorites,
  onToggleFavorite,
}: MoviesListProps) {
  return (
    <section className="moviesGrid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          isFavorite={favorites.some(
            (likedMovie) => likedMovie.imdbID === movie.imdbID
          )}
          onToggleFavorite={() => onToggleFavorite(movie)}
        />
      ))}
    </section>
  )
}