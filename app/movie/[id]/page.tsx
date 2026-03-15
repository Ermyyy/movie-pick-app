import Link from "next/link"

type Props = {
  params: Promise<{
    id: string
  }>
}

async function getMovie(id: string) {
  const url = `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${id}&plot=full`

  const response = await fetch(url, {
    cache: 'no-store',
  })

  const text = await response.text()

  let data

  try {
    data = JSON.parse(text)
  } catch {
    console.error('OMDb raw response:', text)
    throw new Error('OMDb returned invalid JSON')
  }

  if (!response.ok || data.Response === 'False') {
    throw new Error(data.Error || 'Failed to fetch movie')
  }

  return data
}
export default async function Page({ params }: Props) {
  const { id } = await params
  const movie = await getMovie(id)

  const poster =
    movie.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://via.placeholder.com/400x600?text=No+Image'

  return (
    <main className="moviePage">
      <div className="moviePageContainer">
        <section className="movieDetailsCard">
          <div className="moviePosterWrapper">
            <img className="movieDetailsPoster" src={poster} alt={movie.Title} />
          </div>

          <div className="movieDetailsContent">
            <p className="movieBadge">{movie.Type}</p>

            <h1 className="movieDetailsTitle">{movie.Title}</h1>

            <div className="movieMetaRow">
              <span className="movieMetaChip">{movie.Year}</span>
              <span className="movieMetaChip">{movie.Runtime}</span>
              <span className="movieMetaChip">⭐ {movie.imdbRating}</span>
            </div>

            <p className="movieGenre">{movie.Genre}</p>

            <p className="moviePlot">{movie.Plot}</p>

            <div className="movieInfoList">
              <div className="movieInfoItem">
                <span className="movieInfoLabel">Director</span>
                <span className="movieInfoValue">{movie.Director}</span>
              </div>

              <div className="movieInfoItem">
                <span className="movieInfoLabel">Actors</span>
                <span className="movieInfoValue">{movie.Actors}</span>
              </div>

              <div className="movieInfoItem">
                <span className="movieInfoLabel">Country</span>
                <span className="movieInfoValue">{movie.Country}</span>
              </div>

              <div className="movieInfoItem">
                <span className="movieInfoLabel">Released</span>
                <span className="movieInfoValue">{movie.Released}</span>
              </div>
            </div>

            <Link href="/" className="movieBackButton">
              ← Back to search
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}