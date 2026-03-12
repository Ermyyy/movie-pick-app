import { MovieCard } from './MovieCard'
import type { Movie } from '@/types/movie'

type MoviesListProps = {
  movies: Movie[]
}

export function MoviesList({ movies }: MoviesListProps) {
  return (
    <section className="moviesGrid">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </section>
  )
}