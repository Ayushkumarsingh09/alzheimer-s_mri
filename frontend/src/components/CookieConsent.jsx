import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCookieBite, FaTimes } from 'react-icons/fa';
import {
  CONSENT_KEY,
  initConsentMode,
  setStoredConsent,
  getStoredConsent,
  loadAdSenseIfConsented,
} from '../utils/consent';

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    initConsentMode();

    const consent = getStoredConsent();
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1000);
      return () => clearTimeout(timer);
    }

    if (consent === 'accepted') {
      loadAdSenseIfConsented();
    }
  }, []);

  const accept = () => {
    setStoredConsent('accepted');
    setVisible(false);
    loadAdSenseIfConsented();
  };

  const decline = () => {
    setStoredConsent('declined');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          role="dialog"
          aria-label="Cookie consent"
          className="fixed bottom-0 left-0 right-0 z-[100] border-t border-gray-200 bg-white p-4 shadow-lg sm:p-6"
        >
          <div className="section-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <FaCookieBite className="mt-1 h-5 w-5 shrink-0 text-primary-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Cookie & Privacy Preferences</p>
                <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                  We use essential cookies for site functionality. With your consent, we may use
                  analytics and advertising cookies (Google AdSense) to support our free service.
                  Google Consent Mode v2 is enabled — no ad cookies are set until you accept.{' '}
                  <Link to="/cookies" className="text-primary-600 hover:underline">
                    Cookie Policy
                  </Link>{' '}
                  ·{' '}
                  <Link to="/privacy" className="text-primary-600 hover:underline">
                    Privacy Policy
                  </Link>
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={decline}
                className="rounded-full border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 sm:text-sm"
              >
                Decline Non-Essential
              </button>
              <button onClick={accept} className="btn-primary px-4 py-2 text-xs sm:text-sm">
                Accept All
              </button>
              <button
                onClick={decline}
                className="ml-1 text-gray-400 hover:text-gray-600 sm:hidden"
                aria-label="Close"
              >
                <FaTimes className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CookieConsent;
