import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('query')

  if (!query) {
    return NextResponse.json({ Search: [] })
  }

  try {
    const url = `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${query}`

    const response = await fetch(url)
    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch movies' }, { status: 500 })
  }
}