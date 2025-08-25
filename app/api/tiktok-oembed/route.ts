import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const url = searchParams.get('url')
    
    if (!url) {
      return NextResponse.json({ error: 'URL parameter is required' }, { status: 400 })
    }

    // TikTok oEmbed APIを呼び出し
    const oembedUrl = `https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`
    
    const response = await fetch(oembedUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SnapFig/1.0; +https://snapfig.com)',
      },
    })

    if (!response.ok) {
      throw new Error(`TikTok oEmbed API returned ${response.status}`)
    }

    const data = await response.json()
    
    // レスポンスヘッダーを設定してCORSエラーを防ぐ
    return NextResponse.json(data, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    })

  } catch (error) {
    console.error('Error fetching TikTok oEmbed data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch TikTok data' },
      { status: 500 }
    )
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}