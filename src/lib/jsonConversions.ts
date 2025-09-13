import { parseStringPromise, Builder } from 'xml2js';
import yaml from 'yaml';

export async function jsonToXml(jsonData: string): Promise<string> {
  try {
    const obj = JSON.parse(jsonData);
    const builder = new Builder();
    return builder.buildObject(obj);
  } catch {
    throw new Error('Invalid JSON data');
  }
}

export async function xmlToJson(xmlData: string): Promise<string> {
  try {
    const result = await parseStringPromise(xmlData);
    return JSON.stringify(result, null, 2);
  } catch {
    throw new Error('Invalid XML data');
  }
}

export function jsonToYaml(jsonData: string): string {
  try {
    const obj = JSON.parse(jsonData);
    return yaml.stringify(obj);
  } catch {
    throw new Error('Invalid JSON data');
  }
}

export function yamlToJson(yamlData: string): string {
  try {
    const obj = yaml.parse(yamlData);
    return JSON.stringify(obj, null, 2);
  } catch {
    throw new Error('Invalid YAML data');
  }
}