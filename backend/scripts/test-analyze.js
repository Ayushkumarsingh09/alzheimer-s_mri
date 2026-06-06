import 'dotenv/config';
import fs from 'fs';
import { analyzeMRI } from '../services/geminiService.js';

const imagePath = process.argv[2];
const buffer = fs.readFileSync(imagePath);

try {
  const result = await analyzeMRI(buffer, 'image/png');
  console.log('SUCCESS:', JSON.stringify(result, null, 2));
} catch (err) {
  console.error('FAILED:', err.message);
}
