import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBrain, FaPlay } from 'react-icons/fa';
import MRIUploadCard from '../components/MRIUploadCard';
import LoadingSteps from '../components/LoadingSteps';
import MedicalDisclaimer from '../components/MedicalDisclaimer';
import PageSeo from '../components/PageSeo';
import { analyzeMRI } from '../api/client';

function AnalysisPage() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [progress, setProgress] = useState(0);
  const [analysisError, setAnalysisError] = useState(null);

  const handleFileSelect = useCallback((file, error) => {
    setSelectedFile(file);
    setFileError(error);
    setAnalysisError(null);
  }, []);

  useEffect(() => {
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreviewUrl(null);
  }, [selectedFile]);

  // Simulated step progression during analysis
  useEffect(() => {
    if (!isAnalyzing) return;

    const stepTimers = [
      setTimeout(() => { setCurrentStep(2); setProgress(35); }, 800),
      setTimeout(() => { setCurrentStep(3); setProgress(60); }, 2500),
      setTimeout(() => { setCurrentStep(4); setProgress(85); }, 5000),
    ];

    return () => stepTimers.forEach(clearTimeout);
  }, [isAnalyzing]);

  const handleAnalyze = async () => {
    if (!selectedFile || isAnalyzing) return;

    setIsAnalyzing(true);
    setCurrentStep(1);
    setProgress(10);
    setAnalysisError(null);

    try {
      const result = await analyzeMRI(selectedFile, (uploadPercent) => {
        setProgress(Math.min(uploadPercent * 0.3, 30));
      });

      setProgress(100);

      // Persist preview as data URL so it survives route change (blob URLs are revoked on unmount)
      const reader = new FileReader();
      const imageDataUrl = await new Promise((resolve, reject) => {
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(selectedFile);
      });

      sessionStorage.setItem('analysisResult', JSON.stringify(result));
      sessionStorage.setItem('analysisImageUrl', imageDataUrl);

      setTimeout(() => {
        navigate('/results');
      }, 500);
    } catch (err) {
      setIsAnalyzing(false);
      setCurrentStep(1);
      setProgress(0);

      const message =
        err.response?.data?.error ||
        err.message ||
        'Analysis failed. Please try again.';
      setAnalysisError(message);
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <PageSeo pageKey="analyze" />
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
            <FaBrain className="h-6 w-6" />
          </div>
          <h1 className="mb-2 text-3xl font-bold text-gray-900">MRI Analysis</h1>
          <p className="mx-auto max-w-xl text-gray-500">
            Upload a brain MRI image for AI-powered screening. Results are for informational purposes only.
          </p>
        </motion.div>

        {isAnalyzing ? (
          <LoadingSteps currentStep={currentStep} progress={progress} />
        ) : (
          <div className="mx-auto max-w-2xl space-y-6">
            <MRIUploadCard
              onFileSelect={handleFileSelect}
              selectedFile={selectedFile}
              previewUrl={previewUrl}
              error={fileError}
            />

            {analysisError && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {analysisError}
              </motion.div>
            )}

            <motion.button
              whileHover={{ scale: selectedFile ? 1.02 : 1 }}
              whileTap={{ scale: selectedFile ? 0.98 : 1 }}
              onClick={handleAnalyze}
              disabled={!selectedFile || !!fileError}
              className="btn-primary w-full py-4 text-base"
            >
              <FaPlay className="h-4 w-4" />
              Analyze MRI
            </motion.button>

            <MedicalDisclaimer variant="compact" />
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalysisPage;
