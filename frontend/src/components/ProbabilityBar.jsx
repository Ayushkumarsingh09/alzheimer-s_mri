import { motion } from 'framer-motion';

function ProbabilityBar({ label, value, colors, delay = 0 }) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className="mb-4 last:mb-0">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm text-gray-700">{label}</span>
        <span className="text-sm font-semibold text-gray-900">{clampedValue.toFixed(1)}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clampedValue}%` }}
          transition={{ duration: 0.8, delay, ease: 'easeOut' }}
          className={`h-full rounded-full ${colors.meter}`}
        />
      </div>
    </div>
  );
}

export default ProbabilityBar;
