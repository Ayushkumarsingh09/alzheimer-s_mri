/**
 * Google Gemini AI service for MRI screening analysis.
 */

import { GoogleGenerativeAI, SchemaType } from '@google/generative-ai';

const VALID_PREDICTIONS = new Set([
  'Non Demented',
  'Very Mild Demented',
  'Mild Demented',
  'Moderate Demented',
]);

const RESPONSE_SCHEMA = {
  type: SchemaType.OBJECT,
  properties: {
    prediction: {
      type: SchemaType.STRING,
      description: 'One of: Non Demented, Very Mild Demented, Mild Demented, Moderate Demented',
    },
    confidence: {
      type: SchemaType.NUMBER,
      description: 'Confidence score from 0 to 100',
    },
    risk_score: {
      type: SchemaType.NUMBER,
      description: 'Risk score from 0 to 100',
    },
    findings: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
    },
    summary: {
      type: SchemaType.STRING,
    },
    recommendations: {
      type: SchemaType.ARRAY,
      items: { type: SchemaType.STRING },
    },
  },
  required: ['prediction', 'confidence', 'risk_score', 'findings', 'summary', 'recommendations'],
};

const SYSTEM_PROMPT = `You are an Alzheimer's MRI screening assistant.

Analyze the uploaded brain MRI image.

Rules:
- Return confidence between 0 and 100.
- Return risk_score between 0 and 100.
- Be conservative in your assessment.
- Never claim definitive diagnosis — this is a screening tool only.
- Mention uncertainty when appropriate.
- Base findings on observable MRI characteristics (ventricular enlargement, hippocampal atrophy, cortical thinning, white matter changes).
- Provide actionable but non-diagnostic recommendations (e.g., consult neurologist, follow-up imaging).
- prediction must be exactly one of: Non Demented, Very Mild Demented, Mild Demented, Moderate Demented.`;

/**
 * Extracts text from Gemini response, with fallbacks for edge cases.
 */
function extractResponseText(response) {
  const finishReason = response.candidates?.[0]?.finishReason;

  if (finishReason === 'SAFETY') {
    throw createServiceError(
      'AI could not analyze this image due to content safety filters. Please try a different MRI image.',
      502
    );
  }

  try {
    const text = response.text();
    if (text?.trim()) return text.trim();
  } catch {
    // Fall through to manual candidate extraction
  }

  const parts = response.candidates?.[0]?.content?.parts ?? [];
  const combined = parts
    .map((part) => part.text)
    .filter(Boolean)
    .join('')
    .trim();

  if (combined) return combined;

  if (finishReason === 'MAX_TOKENS') {
    throw createServiceError('AI response was truncated. Please try again.', 502);
  }

  throw createServiceError(
    'AI returned an empty response. The image may be unclear or unsupported.',
    502
  );
}

/**
 * Attempts to parse JSON from model output with multiple fallback strategies.
 */
function parseAndValidateResponse(rawText) {
  const attempts = [
    () => JSON.parse(rawText),
    () => {
      let cleaned = rawText.trim();
      if (cleaned.startsWith('```')) {
        cleaned = cleaned.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/i, '').trim();
      }
      return JSON.parse(cleaned);
    },
    () => {
      const match = rawText.match(/\{[\s\S]*\}/);
      if (!match) throw new Error('no json object');
      return JSON.parse(match[0]);
    },
    () => {
      // Repair truncated JSON — close open arrays/objects
      const match = rawText.match(/\{[\s\S]*/);
      if (!match) throw new Error('no json start');
      let fragment = match[0];
      const openBraces = (fragment.match(/\{/g) || []).length;
      const closeBraces = (fragment.match(/\}/g) || []).length;
      const openBrackets = (fragment.match(/\[/g) || []).length;
      const closeBrackets = (fragment.match(/\]/g) || []).length;
      fragment += ']'.repeat(Math.max(0, openBrackets - closeBrackets));
      fragment += '}'.repeat(Math.max(0, openBraces - closeBraces));
      return JSON.parse(fragment);
    },
  ];

  let parsed;
  let lastError;

  for (const attempt of attempts) {
    try {
      parsed = attempt();
      break;
    } catch (err) {
      lastError = err;
    }
  }

  if (!parsed || typeof parsed !== 'object') {
    if (process.env.NODE_ENV !== 'production') {
      console.error('[Gemini] Unparseable response:', rawText.slice(0, 500));
    }
    throw createServiceError('AI returned an invalid response format.', 502);
  }

  const prediction = sanitizePrediction(parsed.prediction);
  const confidence = clampNumber(parsed.confidence, 0, 100, 50);
  const risk_score = clampNumber(parsed.risk_score, 0, 100, 50);

  return {
    prediction,
    confidence: Math.round(confidence * 10) / 10,
    risk_score: Math.round(risk_score * 10) / 10,
    findings: sanitizeStringArray(parsed.findings, 5),
    summary: sanitizeString(parsed.summary, 2000) || 'Screening analysis completed. Consult a healthcare professional for clinical interpretation.',
    recommendations: sanitizeStringArray(parsed.recommendations, 5),
  };
}

function sanitizePrediction(value) {
  if (typeof value !== 'string') return 'Non Demented';
  const trimmed = value.trim();

  for (const valid of VALID_PREDICTIONS) {
    if (trimmed.toLowerCase() === valid.toLowerCase()) {
      return valid;
    }
  }

  if (trimmed.toLowerCase().includes('moderate')) return 'Moderate Demented';
  if (trimmed.toLowerCase().includes('very mild')) return 'Very Mild Demented';
  if (trimmed.toLowerCase().includes('mild')) return 'Mild Demented';
  if (trimmed.toLowerCase().includes('non')) return 'Non Demented';

  return 'Non Demented';
}

function clampNumber(value, min, max, fallback) {
  const num = Number(value);
  if (Number.isNaN(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

function sanitizeString(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function sanitizeStringArray(value, maxItems) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim().slice(0, 500))
    .slice(0, maxItems);
}

function createServiceError(message, statusCode = 500) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function normalizeMimeType(mimeType) {
  if (mimeType === 'image/jpg' || mimeType === 'image/jpeg') return 'image/jpeg';
  return mimeType;
}

/**
 * Analyzes an MRI image using Google Gemini.
 */
export async function analyzeMRI(imageBuffer, mimeType) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw createServiceError('Gemini API key is not configured.', 503);
  }

  const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const timeoutMs = parseInt(process.env.GEMINI_TIMEOUT_MS, 10) || 90000;

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      temperature: 0.2,
      topP: 0.8,
      maxOutputTokens: 4096,
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA,
    },
  });

  const base64Data = imageBuffer.toString('base64');
  const normalizedMime = normalizeMimeType(mimeType);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const result = await model.generateContent(
      [
        SYSTEM_PROMPT,
        {
          inlineData: {
            data: base64Data,
            mimeType: normalizedMime,
          },
        },
      ],
      { signal: controller.signal }
    );

    clearTimeout(timeoutId);

    const rawText = extractResponseText(result.response);

    if (process.env.NODE_ENV !== 'production') {
      console.log('[Gemini] Response length:', rawText.length);
    }

    return parseAndValidateResponse(rawText);
  } catch (err) {
    clearTimeout(timeoutId);

    if (err.name === 'AbortError') {
      throw createServiceError('AI analysis timed out. Please try again.', 504);
    }

    if (err.statusCode) throw err;

    const message = err.message || 'Unknown Gemini API error';

    if (message.includes('API key') || message.includes('API_KEY_INVALID')) {
      throw createServiceError('Invalid or missing Gemini API key.', 503);
    }

    if (message.includes('quota') || message.includes('429')) {
      throw createServiceError('AI service rate limit reached. Please try again later.', 429);
    }

    if (message.includes('not found') || message.includes('404')) {
      throw createServiceError(
        `Model "${modelName}" is unavailable. Check GEMINI_MODEL in .env.`,
        503
      );
    }

    throw createServiceError(`AI analysis failed: ${message}`, 502);
  }
}
