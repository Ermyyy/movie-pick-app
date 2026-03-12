export type Movie = {
  imdbID: string
  Title: string
  Year: string
  Poster: string
  Type: string
}

export type MoviesResponse = {
  Search?: Movie[]
  Response: 'True' | 'False'
  Error?: string
}