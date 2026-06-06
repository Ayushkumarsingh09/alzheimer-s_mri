import { motion } from 'framer-motion';
import { getRiskLabel } from '../utils/colorCoding';

function RiskMeter({ riskScore, colors }) {
  const riskLabel = getRiskLabel(riskScore);

  return (
    <div className="card">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">Risk Meter</h3>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colors.badge}`}>
          {riskLabel} Risk
        </span>
      </div>

      <div className="relative mx-auto mb-2 h-4 w-full overflow-hidden rounded-full bg-gray-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${riskScore}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${colors.gradient}`}
        />
      </div>

      <div className="flex justify-between text-xs text-gray-400">
        <span>0</span>
        <span className="font-semibold text-gray-700">{riskScore}%</span>
        <span>100</span>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-gray-500">
        Risk score indicates the estimated level of concern based on AI screening. This is not a clinical risk assessment.
      </p>
    </div>
  );
}

export default RiskMeter;
