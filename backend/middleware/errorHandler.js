/**
 * Centralized error handling middleware.
 */

import multer from 'multer';

/**
 * 404 handler for undefined routes.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

/**
 * Global error handler — maps known errors to appropriate HTTP responses.
 */
export function errorHandler(err, req, res, next) {
  console.error('[Error]', err.message || err);

  // Multer file size / count errors
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        error: 'File size exceeds the maximum limit of 10 MB.',
      });
    }
    if (err.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).json({
        success: false,
        error: 'Unexpected file field. Use "image" as the field name.',
      });
    }
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }

  // Custom upload filter errors
  if (err.message?.includes('Unsupported file format')) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }

  // Gemini / analysis errors with statusCode
  if (err.statusCode) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message,
    });
  }

  // Default server error
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'production'
      ? 'An unexpected error occurred. Please try again later.'
      : err.message || 'Internal server error',
  });
}
