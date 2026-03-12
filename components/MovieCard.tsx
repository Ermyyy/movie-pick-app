import Link from "next/link"

type MovieCardProps = {
  movie: {
    imdbID: string
    Title: string
    Year: string
    Poster: string
    Type: string
  }
}

export function MovieCard({ movie }: MovieCardProps) {
  const posterUrl =
    movie.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://via.placeholder.com/300x450?text=No+Image'

  return (
    <Link href={`/movie/${movie.imdbID}`} className="movieCard">
      <img className="moviePoster" src={posterUrl} alt={movie.Title} />
      <div className="movieContent">
        <h3 className="movieTitle">{movie.Title}</h3>
        <p className="movieMeta">
          {movie.Year} · {movie.Type}
        </p>
      </div>
    </Link>
  )
}