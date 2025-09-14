import fs from 'fs/promises';
import pdf from 'pdf-parse';

export async function extractTextFromPdf(filePath: string): Promise<string> {
  try {
    const dataBuffer = await fs.readFile(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
  } catch (err: any) {
    console.error('PDF parsing error:', err.message);
    return '';
  }
}