import { Link } from 'react-router-dom';
import { FaBrain, FaEnvelope } from 'react-icons/fa';
import {
  MEDICAL_DISCLAIMER,
  LEGAL_LINKS,
  TRUST_LINKS,
  CONTACT_EMAIL,
  SUPPORT_EMAIL,
  SITE_DOMAIN,
} from '../utils/constants';

function Footer() {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/analyze', label: 'Analyze MRI' },
    { to: '/about', label: 'About Us' },
    { to: '/faq', label: 'FAQs' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <footer className="border-t border-gray-100 bg-surface-50">
      <div className="section-container py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
                <FaBrain className="h-4 w-4" />
              </div>
              <span className="font-semibold text-gray-900">Alzheimer Detection</span>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-gray-500">
              AI-powered MRI screening assistant for educational and research purposes on{' '}
              {SITE_DOMAIN}. Not a medical diagnosis.
            </p>
            <div className="space-y-1">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2 text-sm text-primary-600 hover:underline"
              >
                <FaEnvelope className="h-3.5 w-3.5" />
                {CONTACT_EMAIL}
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 hover:underline"
              >
                <FaEnvelope className="h-3.5 w-3.5" />
                {SUPPORT_EMAIL}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-900">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-primary-600">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & E-E-A-T */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-900">About</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              {TRUST_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-primary-600">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-3 text-sm font-semibold text-gray-900">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              {LEGAL_LINKS.filter((l) => !TRUST_LINKS.some((t) => t.to === l.to)).map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-primary-600">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="mt-8 rounded-xl border border-amber-100 bg-amber-50/50 p-4">
          <p className="text-xs leading-relaxed text-amber-800">{MEDICAL_DISCLAIMER}</p>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-6 sm:flex-row">
          <p className="text-xs text-gray-400">
            &copy; {currentYear} Alzheimer Detection ({SITE_DOMAIN}). All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-gray-400">
            <Link to="/privacy" className="hover:text-primary-600">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-primary-600">
              Terms
            </Link>
            <Link to="/disclaimer" className="hover:text-primary-600">
              Disclaimer
            </Link>
            <Link to="/cookies" className="hover:text-primary-600">
              Cookies
            </Link>
            <Link to="/contact" className="hover:text-primary-600">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
