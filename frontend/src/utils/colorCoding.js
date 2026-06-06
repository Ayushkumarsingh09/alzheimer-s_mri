/**
 * Color coding utilities for prediction classes.
 */

const PREDICTION_COLORS = {
  'Non Demented': {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    badge: 'bg-emerald-100 text-emerald-800',
    meter: 'bg-emerald-500',
    gradient: 'from-emerald-400 to-emerald-600',
    ring: 'ring-emerald-200',
    label: 'Low Risk',
  },
  'Very Mild Demented': {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-700',
    badge: 'bg-yellow-100 text-yellow-800',
    meter: 'bg-yellow-500',
    gradient: 'from-yellow-400 to-yellow-600',
    ring: 'ring-yellow-200',
    label: 'Mild Concern',
  },
  'Mild Demented': {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
    badge: 'bg-orange-100 text-orange-800',
    meter: 'bg-orange-500',
    gradient: 'from-orange-400 to-orange-600',
    ring: 'ring-orange-200',
    label: 'Moderate Concern',
  },
  'Moderate Demented': {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-700',
    badge: 'bg-red-100 text-red-800',
    meter: 'bg-red-500',
    gradient: 'from-red-400 to-red-600',
    ring: 'ring-red-200',
    label: 'High Concern',
  },
};

const DEFAULT_COLORS = PREDICTION_COLORS['Non Demented'];

/**
 * Returns color theme object for a prediction class.
 */
export function getPredictionColors(prediction) {
  return PREDICTION_COLORS[prediction] || DEFAULT_COLORS;
}

/**
 * Returns risk level label based on risk score.
 */
export function getRiskLabel(riskScore) {
  if (riskScore < 25) return 'Low';
  if (riskScore < 50) return 'Moderate';
  if (riskScore < 75) return 'Elevated';
  return 'High';
}
