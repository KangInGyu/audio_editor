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

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Create temporary directory
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'youtube-audio-'));
    const outputPath = path.join(tempDir, 'audio.wav');

    // Check if yt-dlp exists first
    const ytDlpPath = '/opt/homebrew/bin/yt-dlp';

    // Use yt-dlp to extract audio only with timeout
    const ytDlpProcess = spawn(ytDlpPath, [
      '--extract-audio',
      '--audio-format', 'mp3', // Use mp3 instead of wav for faster extraction
      '--audio-quality', '5',  // Good quality but faster
      '--output', outputPath.replace('.wav', '.%(ext)s'),
      '--socket-timeout', '20',  // 20 second timeout per connection
      '--fragment-retries', '2',  // Retry 2 times
      '--no-playlist',   // Don't download playlists
      '--no-check-certificates', // Skip certificate verification
      '--prefer-ffmpeg', // Use ffmpeg for audio extraction
      '--max-filesize', '30M', // Limit file size to 30MB
      '--abort-on-error', // Stop on first error
      '--no-warnings', // Reduce output noise
      url
    ], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env, PATH: '/opt/homebrew/bin:' + process.env.PATH }
    });

    // Capture stderr and stdout for debugging
    let stderrOutput = '';
    let stdoutOutput = '';

    ytDlpProcess.stderr?.on('data', (data) => {
      stderrOutput += data.toString();
      console.log('yt-dlp stderr:', data.toString());
    });

    ytDlpProcess.stdout?.on('data', (data) => {
      stdoutOutput += data.toString();
      console.log('yt-dlp stdout:', data.toString());
    });

    // Wait for yt-dlp to complete with timeout
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        console.log('yt-dlp process timeout, killing...');
        ytDlpProcess.kill('SIGTERM');
        setTimeout(() => {
          ytDlpProcess.kill('SIGKILL');
        }, 1000);
        reject(new Error('YouTube audio extraction timed out after 45 seconds'));
      }, 45000); // 45 second timeout

      ytDlpProcess.on('close', (code) => {
        clearTimeout(timeout);
        console.log(`yt-dlp process closed with code: ${code}`);
        console.log(`yt-dlp stderr: ${stderrOutput}`);
        console.log(`yt-dlp stdout: ${stdoutOutput}`);

        if (code === 0) {
          resolve(code);
        } else {
          console.error('yt-dlp failed:', {
            code,
            stderr: stderrOutput,
            stdout: stdoutOutput,
            url,
            outputPath
          });
          reject(new Error(`yt-dlp process exited with code ${code}. Error: ${stderrOutput}`));
        }
      });

      ytDlpProcess.on('error', (error) => {
        clearTimeout(timeout);
        console.error('yt-dlp process spawn error:', error);
        reject(error);
      });
    });

    // Check if the output file exists
    let audioFile: Buffer;
    let actualFormat = 'wav';
    try {
      audioFile = await fs.readFile(outputPath);
    } catch (error) {
      // If wav doesn't exist, try other common audio formats in priority order
      const possibleFiles = [
        { path: outputPath.replace('.wav', '.mp3'), format: 'mp3' },
        { path: outputPath.replace('.wav', '.m4a'), format: 'm4a' },
        { path: outputPath.replace('.wav', '.webm'), format: 'webm' },
        { path: outputPath.replace('.wav', '.ogg'), format: 'ogg' }
      ];

      let found = false;
      for (const fileInfo of possibleFiles) {
        try {
          audioFile = await fs.readFile(fileInfo.path);
          actualFormat = fileInfo.format;
          found = true;
          console.log(`Found audio file in format: ${actualFormat} at ${fileInfo.path}`);
          break;
        } catch (e) {
          // Continue to next file
        }
      }

      if (!found) {
        throw new Error('Audio file not found after extraction');
      }
    }

    // Return the audio file
    const headers = new Headers();
    const contentTypes = {
      'wav': 'audio/wav',
      'mp3': 'audio/mpeg',
      'm4a': 'audio/mp4',
      'webm': 'audio/webm',
      'ogg': 'audio/ogg'
    };

    headers.set('Content-Type', contentTypes[actualFormat as keyof typeof contentTypes] || 'audio/wav');
    headers.set('Content-Disposition', `attachment; filename="youtube_audio.${actualFormat}"`);

    return new NextResponse(new Blob([audioFile]), { headers });

  } catch (error) {
    console.error('YouTube audio extraction error:', error);
    return NextResponse.json(
      { error: 'Failed to extract audio from YouTube video' },
      { status: 500 }
    );
  } finally {
    // Clean up temporary directory
    if (tempDir) {
      try {
        await fs.rm(tempDir, { recursive: true, force: true });
      } catch (cleanupError) {
        console.warn('Failed to cleanup temp directory:', cleanupError);
      }
    }
  }
}