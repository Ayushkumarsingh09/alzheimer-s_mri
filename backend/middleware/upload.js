/**
 * Multer configuration for in-memory MRI image uploads.
 */

import multer from 'multer';
import { MAX_FILE_SIZE_BYTES } from '../utils/imageValidator.js';

const storage = multer.memoryStorage();

/**
 * Rejects files before they reach memory if MIME type is not allowed.
 */
function fileFilter(req, file, cb) {
  const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Unsupported file format. Allowed: JPG, JPEG, PNG, WEBP.'), false);
  }
}

export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: 1,
  },
});
