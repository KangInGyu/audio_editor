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

    // Determine if this is an image conversion
    const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.bmp', '.webp'];
    const inputIsImage = imageExtensions.some(ext =>
      file.name.toLowerCase().endsWith(ext)
    );
    const outputIsImage = targetFormat === 'jpeg';
    const inputIsPdf = file.name.toLowerCase().endsWith('.pdf');

    let process;

    if (inputIsImage || outputIsImage || (inputIsPdf && outputIsImage)) {
      // Use ImageMagick for image conversions and PDF to image
      const convertArgs = [];

      // For PDF to image conversion
      if (inputIsPdf && targetFormat === 'jpeg') {
        convertArgs.push('-density', '300'); // Set density first for PDFs
        convertArgs.push('-colorspace', 'RGB'); // Ensure RGB colorspace
        convertArgs.push(`${inputPath}[0]`); // Only first page
        convertArgs.push('-background', 'white'); // White background
        convertArgs.push('-alpha', 'remove'); // Remove transparency
        convertArgs.push('-flatten'); // Flatten layers
        convertArgs.push('-quality', '90'); // Quality setting
      } else {
        convertArgs.push(inputPath);
        if (targetFormat === 'jpeg') {
          convertArgs.push('-quality', '90');
        }
      }

      convertArgs.push(outputPath);

      process = spawn('magick', convertArgs);
    } else {
      // Use pandoc for document conversions
      process = spawn('pandoc', [
        '-f', 'auto', // Automatically detect input format
        '-t', targetFormat,
        '-o', outputPath,
        inputPath
      ]);
    }

    // Capture stderr for debugging
    let stderrOutput = '';
    process.stderr?.on('data', (data) => {
      stderrOutput += data.toString();
    });

    // Wait for the process to complete
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        process.kill('SIGKILL');
        reject(new Error('Document conversion timed out after 30 seconds'));
      }, 30000); // 30 second timeout

      process.on('close', (code) => {
        clearTimeout(timeout);
        console.log(`Process closed with code: ${code}`);
        console.log(`Stderr output: ${stderrOutput}`);

        if (code === 0) {
          resolve(code);
        } else {
          const toolName = (inputIsImage || outputIsImage || (inputIsPdf && outputIsImage)) ? 'ImageMagick' : 'pandoc';
          console.error(`${toolName} conversion failed:`, {
            code,
            stderr: stderrOutput,
            inputPath,
            outputPath,
            inputIsPdf,
            outputIsImage,
            targetFormat,
            fileName: file.name
          });
          reject(new Error(`${toolName} process exited with code ${code}. Error: ${stderrOutput}`));
        }
      });

      process.on('error', (error) => {
        clearTimeout(timeout);
        console.error('Process spawn error:', error);
        reject(error);
      });
    });

    // Read the converted file
    const convertedFile = await fs.readFile(outputPath);

    // Clean up
    await fs.rm(tempDir, { recursive: true, force: true });

    // Return the converted file
    const headers = new Headers();

    // Set appropriate content type
    let contentType = 'application/octet-stream';
    if (targetFormat === 'jpeg') {
      contentType = 'image/jpeg';
    } else if (targetFormat === 'pdf') {
      contentType = 'application/pdf';
    } else if (targetFormat === 'docx') {
      contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    } else if (targetFormat === 'html') {
      contentType = 'text/html';
    } else if (targetFormat === 'txt') {
      contentType = 'text/plain';
    }

    headers.set('Content-Type', contentType);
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