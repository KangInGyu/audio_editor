import { NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs/promises';
import os from 'os';
import { writeFile } from 'fs/promises';

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(request: Request) {
  try {
    // Create a temporary directory
    const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'pandoc-'));
    
    // Parse form data
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const targetFormat = formData.get('targetFormat') as string;
    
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
    await writeFile(inputPath, buffer);

    // Convert using pandoc
    const process = spawn('pandoc', [
      '-f', 'auto', // Automatically detect input format
      '-t', targetFormat,
      '-o', outputPath,
      inputPath
    ]);

    // Wait for the process to complete
    await new Promise((resolve, reject) => {
      process.on('close', (code) => {
        if (code === 0) {
          resolve(code);
        } else {
          reject(new Error(`pandoc process exited with code ${code}`));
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
    headers.set('Content-Type', 'application/octet-stream');
    headers.set(
      'Content-Disposition',
      `attachment; filename="converted.${targetFormat}"`
    );

    return new NextResponse(new Blob([Buffer.from(convertedFile)]), { headers });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to convert document' },
      { status: 500 }
    );
  }
}