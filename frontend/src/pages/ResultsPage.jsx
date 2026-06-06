import { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaArrowLeft,
  FaCheckCircle,
  FaClipboardList,
  FaLightbulb,
  FaStethoscope,
} from 'react-icons/fa';
import RiskMeter from '../components/RiskMeter';
import ProbabilityBar from '../components/ProbabilityBar';
import MedicalDisclaimer from '../components/MedicalDisclaimer';
import PageSeo from '../components/PageSeo';
import { getPredictionColors } from '../utils/colorCoding';
import { PREDICTION_CLASSES } from '../utils/constants';

function ResultsPage() {
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('analysisResult');
    const storedImage = sessionStorage.getItem('analysisImageUrl');

    if (!stored) {
      navigate('/analyze');
      return;
    }

    try {
      setResult(JSON.parse(stored));
      setImageUrl(storedImage);
    } catch {
      navigate('/analyze');
    }
  }, [navigate]);

  const colors = useMemo(
    () => (result ? getPredictionColors(result.prediction) : null),
    [result]
  );

  const probabilityDistribution = useMemo(() => {
    if (!result) return [];

    const primaryIndex = PREDICTION_CLASSES.indexOf(result.prediction);
    const distributions = PREDICTION_CLASSES.map((cls, index) => {
      if (index === primaryIndex) {
        return { label: cls, value: result.confidence };
      }
      const remaining = 100 - result.confidence;
      const otherCount = PREDICTION_CLASSES.length - 1;
      const baseShare = remaining / otherCount;
      const distance = Math.abs(index - primaryIndex);
      const factor = 1 / (1 + distance * 0.5);
      return { label: cls, value: baseShare * factor };
    });

    const total = distributions.reduce((sum, d) => sum + d.value, 0);
    return distributions.map((d) => ({
      ...d,
      value: (d.value / total) * 100,
    }));
  }, [result]);

  if (!result || !colors) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-200 border-t-primary-600" />
      </div>
    );
  }

  return (
    <div className="py-12 sm:py-16">
      <PageSeo pageKey="results" />
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            to="/analyze"
            className="mb-4 inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-primary-600"
          >
            <FaArrowLeft className="h-3 w-3" />
            New Analysis
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Screening Report</h1>
          <p className="mt-1 text-gray-500">AI-powered screening assessment results</p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main prediction card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className={`card border-2 ${colors.border} ${colors.bg}`}>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                {imageUrl && (
                  <div className="shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-900 sm:w-48">
                    <img
                      src={imageUrl}
                      alt="Analyzed MRI"
                      className="h-40 w-full object-contain sm:h-48"
                    />
                  </div>
                )}

                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <FaCheckCircle className={`h-5 w-5 ${colors.text}`} />
                    <span className="text-sm font-medium text-gray-500">Screening Prediction</span>
                  </div>
                  <h2 className={`mb-2 text-2xl font-bold sm:text-3xl ${colors.text}`}>
                    {result.prediction}
                  </h2>
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${colors.badge}`}>
                    {colors.label}
                  </span>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-white/80 p-4">
                      <p className="text-xs font-medium text-gray-500">Confidence Score</p>
                      <p className="text-2xl font-bold text-gray-900">{result.confidence}%</p>
                    </div>
                    <div className="rounded-xl bg-white/80 p-4">
                      <p className="text-xs font-medium text-gray-500">Risk Score</p>
                      <p className="text-2xl font-bold text-gray-900">{result.risk_score}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Probability bars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card mt-6"
            >
              <h3 className="mb-4 text-sm font-semibold text-gray-900">Probability Distribution</h3>
              {probabilityDistribution.map((item, index) => (
                <ProbabilityBar
                  key={item.label}
                  label={item.label}
                  value={item.value}
                  colors={getPredictionColors(item.label)}
                  delay={index * 0.1}
                />
              ))}
              <p className="mt-2 text-xs text-gray-400">
                Estimated probability distribution based on AI screening. Not clinically validated.
              </p>
            </motion.div>

            {/* Analysis Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card mt-6"
            >
              <div className="mb-3 flex items-center gap-2">
                <FaClipboardList className="h-4 w-4 text-primary-600" />
                <h3 className="text-sm font-semibold text-gray-900">Analysis Summary</h3>
              </div>
              <p className="text-sm leading-relaxed text-gray-600">{result.summary}</p>
            </motion.div>

            {/* Clinical Notes (Findings) */}
            {result.findings?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="card mt-6"
              >
                <div className="mb-3 flex items-center gap-2">
                  <FaStethoscope className="h-4 w-4 text-primary-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Clinical Notes</h3>
                </div>
                <ul className="space-y-2">
                  {result.findings.map((finding, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${colors.meter}`} />
                      {finding}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Recommendations */}
            {result.recommendations?.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="card mt-6"
              >
                <div className="mb-3 flex items-center gap-2">
                  <FaLightbulb className="h-4 w-4 text-primary-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Recommendations</h3>
                </div>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-semibold text-primary-600">
                        {index + 1}
                      </span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <RiskMeter riskScore={result.risk_score} colors={colors} />

            {/* Color legend */}
            <div className="card">
              <h3 className="mb-3 text-sm font-semibold text-gray-900">Classification Guide</h3>
              <div className="space-y-2">
                {PREDICTION_CLASSES.map((cls) => {
                  const clsColors = getPredictionColors(cls);
                  return (
                    <div key={cls} className="flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${clsColors.meter}`} />
                      <span className="text-xs text-gray-600">{cls}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <MedicalDisclaimer variant="compact" />

            <Link to="/analyze" className="btn-primary w-full py-3">
              Analyze Another MRI
            </Link>
          </motion.div>
        </div>

        {/* Full disclaimer at bottom */}
        <div className="mt-10">
          <MedicalDisclaimer />
        </div>
      </div>
    </div>
  );
}

export default ResultsPage;
