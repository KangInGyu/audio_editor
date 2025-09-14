import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs/promises';
import os from 'os';

export async function POST(request: Request) {
  let tempDir: string | null = null;

  try {
    const body = await request.json();
    const { url } = body;

    console.log('YouTube conversion request received:', { url });

    if (!url || typeof url !== 'string') {
      console.log('Invalid URL provided:', url);
      return NextResponse.json({ error: 'YouTube URL is required' }, { status: 400 });
    }

    // Validate YouTube URL
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/)/;
    if (!youtubeRegex.test(url)) {
      console.log('Invalid YouTube URL format:', url);
      return NextResponse.json({ error: 'Invalid YouTube URL format' }, { status: 400 });
    }

    // Create a temporary directory
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'yt-dlp-'));
    console.log('Created temp directory:', tempDir);

    // Use safer filename template to avoid unicode issues
    const outputTemplate = path.join(tempDir, '%(id)s.%(ext)s');

    // Download and convert using yt-dlp with better options
    const ytDlpArgs = [
      '--extract-audio',
      '--audio-format', 'mp3',
      '--audio-quality', '192K',
      '--no-playlist',
      '--max-downloads', '1',
      '--output', outputTemplate,
      '--no-mtime',
      '--embed-metadata',
      '--restrict-filenames', // Restrict filenames to ASCII characters
      url
    ];

    console.log('Running yt-dlp with args:', ytDlpArgs);

    const process = spawn('yt-dlp', ytDlpArgs);

    let stderr = '';

    process.stdout.on('data', (data) => {
      console.log('yt-dlp stdout:', data.toString());
    });

    process.stderr.on('data', (data) => {
      stderr += data.toString();
      console.log('yt-dlp stderr:', data.toString());
    });

    // Wait for the process to complete
    const exitCode = await new Promise<number>((resolve, reject) => {
      process.on('close', (code) => {
        console.log('yt-dlp process finished with code:', code);
        resolve(code || 0);
      });
      process.on('error', (err) => {
        console.error('yt-dlp process error:', err);
        reject(err);
      });
    });

    // Exit code 101 is expected when using --max-downloads, it means successful completion
    if (exitCode !== 0 && exitCode !== 101) {
      console.error('yt-dlp failed with code:', exitCode);
      console.error('stderr:', stderr);

      let errorMessage = 'Failed to convert video';
      if (stderr.includes('Video unavailable')) {
        errorMessage = 'Video unavailable. Please check the URL.';
      } else if (stderr.includes('Private video')) {
        errorMessage = 'Private videos cannot be converted.';
      } else if (stderr.includes('Sign in to confirm')) {
        errorMessage = 'Age-restricted videos cannot be converted.';
      } else if (stderr.includes('No such file or directory')) {
        errorMessage = 'yt-dlp is not installed.';
      }

      throw new Error(errorMessage);
    }

    // Read the directory to find the output file
    const files = await fs.readdir(tempDir);
    console.log('Files in temp directory:', files);

    const mp3Files = files.filter(file => file.endsWith('.mp3'));
    if (mp3Files.length === 0) {
      console.error('No MP3 file found in directory:', files);
      // Check if there are any audio files with different extensions
      const audioFiles = files.filter(file =>
        file.endsWith('.webm') || file.endsWith('.m4a') || file.endsWith('.ogg')
      );
      if (audioFiles.length > 0) {
        console.error('Found audio files but not MP3:', audioFiles);
        throw new Error('Audio file was not converted to MP3.');
      }
      throw new Error('Converted file not found.');
    }

    const outputFile = path.join(tempDir, mp3Files[0]);

    // Check if file exists and has content
    try {
      const fileStats = await fs.stat(outputFile);
      console.log('File stats:', { size: fileStats.size, file: mp3Files[0] });

      if (fileStats.size === 0) {
        throw new Error('Generated MP3 file is empty.');
      }
    } catch (statError) {
      console.error('Error checking file stats:', statError);
      throw new Error('Cannot access converted file.');
    }

    const fileContent = await fs.readFile(outputFile);
    console.log('File read successfully, size:', fileContent.length);

    // Create a safe filename for download
    const videoId = url.match(/(?:v=|\/|embed\/|watch\?v=|youtu\.be\/)([^&\n?#]+)/)?.[1] || 'video';
    const safeFileName = `${videoId}.mp3`;

    // Return the file as a stream
    const headers = new Headers();
    headers.set('Content-Type', 'audio/mpeg');
    headers.set('Content-Disposition', `attachment; filename="${safeFileName}"`);

    return new NextResponse(new Uint8Array(fileContent), { headers });

  } catch (error) {
    console.error('YouTube conversion error:', error);

    let errorMessage = 'Failed to convert video to MP3';
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  } finally {
    // Clean up the temporary directory
    if (tempDir) {
      try {
        await fs.rm(tempDir, { recursive: true, force: true });
        console.log('Cleaned up temp directory:', tempDir);
      } catch (cleanupError) {
        console.error('Failed to cleanup temp directory:', cleanupError);
      }
    }
  }
}