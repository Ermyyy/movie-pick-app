import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get('id')

  if (!id) {
    return NextResponse.json(
      { message: 'Movie id is required' },
      { status: 400 }
    )
  }

  try {
    const url = `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${id}`
    const response = await fetch(url, { cache: 'no-store' })
    const data = await response.json()

    return NextResponse.json(data)
  } catch {
    return NextResponse.json(
      { message: 'Failed to fetch movie' },
      { status: 500 }
    )
  }
}