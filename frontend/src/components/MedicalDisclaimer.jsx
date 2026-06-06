import { motion } from 'framer-motion';
import { FaExclamationTriangle } from 'react-icons/fa';
import { MEDICAL_DISCLAIMER } from '../utils/constants';

function MedicalDisclaimer({ variant = 'default' }) {
  if (variant === 'compact') {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <FaExclamationTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p className="text-xs leading-relaxed text-amber-800">{MEDICAL_DISCLAIMER}</p>
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-6 sm:p-8"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100">
          <FaExclamationTriangle className="h-5 w-5 text-amber-600" />
        </div>
        <div>
          <h3 className="mb-2 text-lg font-semibold text-amber-900">Medical Disclaimer</h3>
          <p className="text-sm leading-relaxed text-amber-800">{MEDICAL_DISCLAIMER}</p>
          <ul className="mt-4 space-y-2 text-sm text-amber-700">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              This application does not provide medical diagnoses.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              AI results may contain errors and should be verified by professionals.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
              Do not make treatment decisions based solely on this screening tool.
            </li>
          </ul>
        </div>
      </div>
    </motion.section>
  );
}

export default MedicalDisclaimer;
