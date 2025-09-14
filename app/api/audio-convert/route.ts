import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs/promises';
import os from 'os';

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(request: Request) {
  try {
    // Create a temporary directory
    const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'ffmpeg-'));
    
    // Parse form data
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const targetFormat = formData.get('targetFormat') as string;
    const noiseReduction = formData.get('noiseReduction') === 'true';

    if (!file || !targetFormat) {
      return NextResponse.json(
        { error: 'File and target format are required' },
        { status: 400 }
      );
    }

    // Save the uploaded file
    const buffer = Buffer.from(await file.arrayBuffer());
    const inputPath = path.join(tempDir, file.name);
    const outputPath = path.join(tempDir, `output.${targetFormat}`);
    await fs.writeFile(inputPath, buffer);

    // Prepare FFmpeg command
    const ffmpegArgs = ['-i', inputPath];
    
    if (noiseReduction) {
      // Add noise reduction filter
      ffmpegArgs.push(
        '-af',
        'anlmdn=s=7:p=0.002:r=0.001:m=15:b=1:o=2'
      );
    }

    // Add output path
    ffmpegArgs.push(outputPath);

    // Convert using FFmpeg
    const process = spawn('ffmpeg', ffmpegArgs);

    // Wait for the process to complete
    await new Promise((resolve, reject) => {
      process.on('close', (code) => {
        if (code === 0) {
          resolve(code);
        } else {
          reject(new Error(`ffmpeg process exited with code ${code}`));
        }
      });
      process.on('error', reject);
    });

    // Read the converted file
    const convertedFile = await fs.readFile(outputPath);

    // Clean up
    await fs.rm(tempDir, { recursive: true, force: true });

    // Return the converted file
    const headers = new Headers();
    headers.set('Content-Type', 'audio/' + targetFormat);
    headers.set(
      'Content-Disposition',
      `attachment; filename="converted.${targetFormat}"`
    );

    return new NextResponse(new Blob([Buffer.from(convertedFile)]), { headers });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to convert audio file' },
      { status: 500 }
    );
  }
}