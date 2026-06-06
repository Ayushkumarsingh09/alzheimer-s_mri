/**
 * Axios API client for backend communication.
 */

import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 90000,
  headers: {
    Accept: 'application/json',
  },
});

/**
 * Uploads an MRI image for AI analysis.
 * @param {File} imageFile
 * @param {function} onUploadProgress - Optional progress callback (0-100)
 * @returns {Promise<object>} Analysis result
 */
export async function analyzeMRI(imageFile, onUploadProgress) {
  const formData = new FormData();
  formData.append('image', imageFile);

  const response = await apiClient.post('/api/analyze', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (progressEvent) => {
      if (onUploadProgress && progressEvent.total) {
        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onUploadProgress(percent);
      }
    },
  });

  return response.data;
}

/**
 * Health check for backend availability.
 */
export async function checkHealth() {
  const response = await apiClient.get('/api/health');
  return response.data;
}

export default apiClient;
