import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCloudUploadAlt, FaImage, FaTimes } from 'react-icons/fa';
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from '../utils/constants';

function MRIUploadCard({ onFileSelect, selectedFile, previewUrl, error }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const validateFile = useCallback((file) => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return 'Unsupported format. Please upload JPG, JPEG, PNG, or WEBP.';
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return `File too large. Maximum size is ${MAX_FILE_SIZE_MB} MB.`;
    }
    return null;
  }, []);

  const handleFile = useCallback(
    (file) => {
      if (!file) return;
      const validationError = validateFile(file);
      if (validationError) {
        onFileSelect(null, validationError);
        return;
      }
      onFileSelect(file, null);
    },
    [onFileSelect, validateFile]
  );

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleInputChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const clearFile = () => {
    onFileSelect(null, null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="card">
      <h2 className="mb-1 text-xl font-semibold text-gray-900">Upload Brain MRI</h2>
      <p className="mb-6 text-sm text-gray-500">
        Drag and drop your MRI image or click to browse. Supported: JPG, PNG, WEBP (max {MAX_FILE_SIZE_MB} MB).
      </p>

      <AnimatePresence mode="wait">
        {!previewUrl ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-10 text-center transition-all ${
              isDragging
                ? 'border-primary-400 bg-primary-50'
                : 'border-gray-200 bg-surface-50 hover:border-primary-300 hover:bg-primary-50/50'
            }`}
          >
            <FaCloudUploadAlt
              className={`mx-auto mb-4 h-12 w-12 ${isDragging ? 'text-primary-500' : 'text-gray-300'}`}
            />
            <p className="mb-1 text-sm font-medium text-gray-700">
              {isDragging ? 'Drop your MRI image here' : 'Drag & drop your MRI image'}
            </p>
            <p className="mb-4 text-xs text-gray-400">or click to select a file</p>
            <button
              type="button"
              className="btn-primary text-xs"
              onClick={(e) => {
                e.stopPropagation();
                fileInputRef.current?.click();
              }}
            >
              <FaImage className="h-3.5 w-3.5" />
              Choose File
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              onChange={handleInputChange}
              className="hidden"
            />
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-900"
          >
            <img
              src={previewUrl}
              alt="MRI preview"
              className="mx-auto max-h-80 w-full object-contain"
            />
            <button
              type="button"
              onClick={clearFile}
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
              aria-label="Remove image"
            >
              <FaTimes className="h-3.5 w-3.5" />
            </button>
            {selectedFile && (
              <div className="border-t border-gray-700 bg-gray-800 px-4 py-3">
                <p className="truncate text-sm text-gray-300">{selectedFile.name}</p>
                <p className="text-xs text-gray-500">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}

export default MRIUploadCard;
