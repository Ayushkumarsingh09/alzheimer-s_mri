/**
 * MRI analysis API routes.
 */

import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { analyzeRateLimiter } from '../middleware/rateLimiter.js';
import { validateImageFile } from '../utils/imageValidator.js';
import { analyzeMRI } from '../services/geminiService.js';

const router = Router();

/**
 * POST /api/analyze
 * Accepts a brain MRI image and returns AI screening results.
 */
router.post(
  '/analyze',
  analyzeRateLimiter,
  upload.single('image'),
  async (req, res, next) => {
    try {
      const validation = validateImageFile(req.file);
      if (!validation.valid) {
        return res.status(400).json({
          success: false,
          error: validation.error,
        });
      }

      const result = await analyzeMRI(req.file.buffer, req.file.mimetype);

      res.json({
        success: true,
        prediction: result.prediction,
        confidence: result.confidence,
        risk_score: result.risk_score,
        findings: result.findings,
        summary: result.summary,
        recommendations: result.recommendations,
      });
    } catch (err) {
      next(err);
    }
  }
);

/**
 * GET /api/health
 * Health check endpoint for deployment monitoring.
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'alzheimer-detection-api',
  });
});

export default router;
