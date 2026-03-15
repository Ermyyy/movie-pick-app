import Image from 'next/image'
import Link from 'next/link'
import type { Movie } from '@/types/movie'

type MovieCardProps = {
  movie: Movie
  isFavorite: boolean
  onToggleFavorite: () => void
}

export function MovieCard({
  movie,
  isFavorite,
  onToggleFavorite,
}: MovieCardProps) {
  const posterUrl =
    movie.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://via.placeholder.com/300x450?text=No+Image'

  return (
    <div className="movieCardShell">
      <Link href={`/movie/${movie.imdbID}`} className="movieCard">
        <div className="moviePosterWrap">
          <Image
            className="moviePoster"
            width={300}
            height={450}
            src={posterUrl}
            alt={movie.Title}
          />
          <div className="movieOverlay" />
        </div>

        <div className="movieContent">
          <h3 className="movieTitle">{movie.Title}</h3>
          <p className="movieMeta">
            {movie.Year} · {movie.Type}
          </p>
        </div>
      </Link>

      <button
        type="button"
        className={`favoriteButton ${isFavorite ? 'favoriteButton--active' : ''}`}
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          onToggleFavorite()
        }}
        aria-label="Toggle favorite"
      >
        ♥
      </button>
    </div>
  )
}