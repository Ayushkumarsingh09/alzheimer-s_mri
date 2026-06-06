import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBrain } from 'react-icons/fa';
import { MEDICAL_DISCLAIMER_SHORT } from '../utils/constants';

function Navbar() {
  const location = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/analyze', label: 'Analyze' },
    { to: '/about', label: 'About' },
    { to: '/research', label: 'Research' },
    { to: '/faq', label: 'FAQ' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
      <div className="section-container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
            <FaBrain className="h-5 w-5" />
          </div>
          <div>
            <span className="text-sm font-semibold text-gray-900">Alzheimer Detection</span>
            <p className="hidden text-xs text-gray-400 sm:block">AI MRI Screening</p>
          </div>
        </Link>

        <nav className="flex items-center gap-0.5 overflow-x-auto sm:gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
                location.pathname === link.to
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/analyze" className="btn-primary ml-1 hidden px-5 py-2 text-xs sm:inline-flex">
            Upload MRI
          </Link>
        </nav>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="border-t border-amber-100 bg-amber-50 px-4 py-1.5 text-center text-xs text-amber-800"
      >
        {MEDICAL_DISCLAIMER_SHORT}
      </motion.div>
    </header>
  );
}

export default Navbar;
