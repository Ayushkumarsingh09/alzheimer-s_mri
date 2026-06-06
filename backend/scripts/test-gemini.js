import 'dotenv/config';
import fs from 'fs';
import { GoogleGenerativeAI } from '@google/generative-ai';

const imagePath = process.argv[2];
if (!imagePath) {
  console.error('Usage: node scripts/test-gemini.js <image-path>');
  process.exit(1);
}

const buffer = fs.readFileSync(imagePath);
const base64 = buffer.toString('base64');
const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: modelName,
  generationConfig: {
    temperature: 0.2,
    maxOutputTokens: 2048,
    responseMimeType: 'application/json',
  },
});

const prompt = `Return JSON only: {"prediction":"Non Demented","confidence":80,"risk_score":20,"findings":["test"],"summary":"test","recommendations":["test"]}`;

try {
  const result = await model.generateContent([
    prompt,
    { inlineData: { data: base64, mimeType: 'image/jpeg' } },
  ]);

  const response = result.response;
  console.log('Model:', modelName);
  console.log('Candidates:', JSON.stringify(response.candidates, null, 2));
  console.log('Prompt feedback:', JSON.stringify(response.promptFeedback, null, 2));

  try {
    console.log('text():', response.text());
  } catch (e) {
    console.log('text() error:', e.message);
  }
} catch (err) {
  console.error('Error:', err.message);
  console.error(err);
}
