import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { url } = body;

    console.log('YouTube conversion request received:', { url });

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'YouTube URL is required' }, { status: 400 });
    }

    // Validate YouTube URL
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)/;
    if (!youtubeRegex.test(url)) {
      return NextResponse.json({ error: 'Invalid YouTube URL format' }, { status: 400 });
    }

    // Return an error explaining Vercel limitations
    const errorMessage = `
YouTube to MP3 conversion is currently unavailable on Vercel hosting due to platform limitations.

Alternative solutions:
1. Use a desktop application like yt-dlp
2. Use browser extensions for YouTube downloading
3. Deploy on a different platform that supports binary executables

We apologize for the inconvenience. Other file conversion features are still available.
    `.trim();

    return NextResponse.json(
      { error: errorMessage },
      { status: 503 } // Service Unavailable
    );

  } catch (error) {
    console.error('YouTube conversion error:', error);
    return NextResponse.json(
      { error: 'Service temporarily unavailable' },
      { status: 500 }
    );
  }
}