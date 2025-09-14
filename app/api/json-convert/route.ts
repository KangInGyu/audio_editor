import { NextResponse } from 'next/server';
import { jsonToXml, jsonToYaml, xmlToJson, yamlToJson } from '@/lib/jsonConversions';

export async function POST(request: Request) {
  try {
    const { inputData, inputFormat, targetFormat } = await request.json();

    if (!inputData || !inputFormat || !targetFormat) {
      return NextResponse.json(
        { error: 'Input data, input format, and target format are required' },
        { status: 400 }
      );
    }

    let convertedData: string;

    if (inputFormat === 'json' && targetFormat === 'xml') {
      convertedData = await jsonToXml(inputData);
    } else if (inputFormat === 'json' && targetFormat === 'yaml') {
      convertedData = jsonToYaml(inputData);
    } else if (inputFormat === 'xml' && targetFormat === 'json') {
      convertedData = await xmlToJson(inputData);
    } else if (inputFormat === 'yaml' && targetFormat === 'json') {
      convertedData = yamlToJson(inputData);
    } else {
      return NextResponse.json(
        { error: 'Unsupported conversion format' },
        { status: 400 }
      );
    }

    return NextResponse.json({ convertedData });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to convert data' },
      { status: 500 }
    );
  }
}