import { motion } from 'framer-motion';
import { FaCheck, FaSpinner } from 'react-icons/fa';
import { LOADING_STEPS } from '../utils/constants';

function LoadingSteps({ currentStep, progress = 0 }) {
  return (
    <div className="card mx-auto max-w-md">
      <div className="mb-6 text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-50"
        >
          <FaSpinner className="h-8 w-8 text-primary-600" />
        </motion.div>
        <h3 className="text-lg font-semibold text-gray-900">Analyzing Your MRI</h3>
        <p className="mt-1 text-sm text-gray-500">Please wait while our AI processes your image</p>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-xs text-gray-500">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-gray-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Step indicators */}
      <div className="space-y-3">
        {LOADING_STEPS.map((step) => {
          const isComplete = currentStep > step.id;
          const isActive = currentStep === step.id;

          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: step.id * 0.1 }}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
                isActive
                  ? 'bg-primary-50 ring-1 ring-primary-200'
                  : isComplete
                    ? 'bg-emerald-50'
                    : 'bg-gray-50'
              }`}
            >
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                  isComplete
                    ? 'bg-emerald-500 text-white'
                    : isActive
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                }`}
              >
                {isComplete ? <FaCheck className="h-3 w-3" /> : step.id}
              </div>
              <span
                className={`text-sm font-medium ${
                  isActive ? 'text-primary-700' : isComplete ? 'text-emerald-700' : 'text-gray-500'
                }`}
              >
                {step.label}
                {isActive && (
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-1"
                  >
                    ...
                  </motion.span>
                )}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default LoadingSteps;
