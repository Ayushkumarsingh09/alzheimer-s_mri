/**
 * Image validation utilities for MRI upload security.
 */

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
]);

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

/**
 * Validates uploaded MRI image file type and size.
 * @param {Express.Multer.File} file
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'No image file provided. Please upload a brain MRI image.' };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size exceeds the maximum limit of ${MAX_FILE_SIZE_BYTES / (1024 * 1024)} MB.`,
    };
  }

  if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
    return {
      valid: false,
      error: 'Unsupported file format. Allowed formats: JPG, JPEG, PNG, WEBP.',
    };
  }

  const extension = getFileExtension(file.originalname);
  if (!ALLOWED_EXTENSIONS.has(extension)) {
    return {
      valid: false,
      error: 'Unsupported file extension. Allowed: .jpg, .jpeg, .png, .webp.',
    };
  }

  // Basic magic byte validation to prevent disguised malicious files
  if (!hasValidImageSignature(file.buffer, file.mimetype)) {
    return {
      valid: false,
      error: 'Invalid image file. The file content does not match a supported image format.',
    };
  }

  return { valid: true };
}

/**
 * Extracts lowercase file extension from filename.
 */
function getFileExtension(filename) {
  const lastDot = filename.lastIndexOf('.');
  if (lastDot === -1) return '';
  return filename.slice(lastDot).toLowerCase();
}

/**
 * Checks file magic bytes against expected image signatures.
 */
function hasValidImageSignature(buffer, mimetype) {
  if (!buffer || buffer.length < 12) return false;

  const header = buffer.subarray(0, 12);

  if (mimetype === 'image/jpeg' || mimetype === 'image/jpg') {
    return header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
  }

  if (mimetype === 'image/png') {
    return (
      header[0] === 0x89 &&
      header[1] === 0x50 &&
      header[2] === 0x4e &&
      header[3] === 0x47
    );
  }

  if (mimetype === 'image/webp') {
    const riff = header.subarray(0, 4).toString('ascii') === 'RIFF';
    const webp = header.subarray(8, 12).toString('ascii') === 'WEBP';
    return riff && webp;
  }

  return false;
}

export { ALLOWED_MIME_TYPES, MAX_FILE_SIZE_BYTES };
