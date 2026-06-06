import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * Shared layout wrapper for legal and informational pages.
 */
function LegalPageLayout({ title, subtitle, lastUpdated, children }) {
  return (
    <div className="py-12 sm:py-16">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl"
        >
          <header className="mb-10 border-b border-gray-100 pb-8">
            <h1 className="mb-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg leading-relaxed text-gray-500">{subtitle}</p>
            )}
            {lastUpdated && (
              <p className="mt-4 text-sm text-gray-400">Last updated: {lastUpdated}</p>
            )}
          </header>

          <article className="prose-legal space-y-6 text-sm leading-relaxed text-gray-600 sm:text-base">
            {children}
          </article>

          <footer className="mt-12 rounded-xl border border-gray-100 bg-surface-50 p-6">
            <p className="text-sm text-gray-500">
              Have questions?{' '}
              <Link to="/contact" className="font-medium text-primary-600 hover:underline">
                Contact us
              </Link>{' '}
              or read our{' '}
              <Link to="/faq" className="font-medium text-primary-600 hover:underline">
                FAQs
              </Link>
              .
            </p>
          </footer>
        </motion.div>
      </div>
    </div>
  );
}

export function LegalSection({ title, children }) {
  return (
    <section>
      <h2 className="mb-3 text-xl font-semibold text-gray-900">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

export function LegalList({ items }) {
  return (
    <ul className="ml-4 list-disc space-y-2 marker:text-primary-400">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default LegalPageLayout;
