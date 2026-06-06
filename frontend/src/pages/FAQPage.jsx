import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { FAQ_ITEMS, SUPPORT_EMAIL, LAST_UPDATED } from '../utils/constants';
import PageSeo from '../components/PageSeo';

function FAQItem({ question, answer, isOpen, onToggle }) {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="text-sm font-semibold text-gray-900 sm:text-base">{question}</span>
        <FaChevronDown
          className={`h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-gray-600">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FAQPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="py-12 sm:py-16">
      <PageSeo pageKey="faq" />
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl"
        >
          <header className="mb-10 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-600">
              <FaQuestionCircle className="h-6 w-6" />
            </div>
            <h1 className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Frequently Asked Questions
            </h1>
            <p className="text-gray-500">
              Find answers to common questions about our AI MRI screening tool.
            </p>
            <p className="mt-2 text-sm text-gray-400">Last updated: {LAST_UPDATED}</p>
          </header>

          <div className="card divide-y divide-gray-100 p-2 sm:p-4">
            {FAQ_ITEMS.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
              />
            ))}
          </div>

          <div className="mt-10 rounded-xl border border-gray-100 bg-surface-50 p-6 text-center">
            <p className="mb-2 text-sm font-medium text-gray-900">Still have questions?</p>
            <p className="mb-4 text-sm text-gray-500">
              Our support team is here to help. We typically respond within 2–3 business days.
            </p>
            <Link to="/contact" className="btn-primary text-sm">
              Contact Support
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default FAQPage;
