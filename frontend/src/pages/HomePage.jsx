import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaBrain,
  FaChartLine,
  FaShieldAlt,
  FaBolt,
  FaArrowRight,
  FaChevronDown,
  FaInfoCircle,
} from 'react-icons/fa';
import FeatureCard from '../components/FeatureCard';
import MedicalDisclaimer from '../components/MedicalDisclaimer';
import PageSeo from '../components/PageSeo';

function HomePage() {
  const features = [
    {
      icon: FaBrain,
      title: 'AI Analysis',
      description:
        'Advanced AI examines brain MRI images for patterns associated with cognitive decline using Google Gemini.',
    },
    {
      icon: FaChartLine,
      title: 'Stage Prediction',
      description:
        'Screening assessment across four categories from Non Demented to Moderate Demented with confidence metrics.',
    },
    {
      icon: FaShieldAlt,
      title: 'Confidence Score',
      description:
        'Each screening report includes a confidence percentage and risk score to help contextualize results.',
    },
    {
      icon: FaBolt,
      title: 'Instant Report',
      description:
        'Receive a comprehensive screening report with findings, summary, and recommendations within seconds.',
    },
  ];

  return (
    <div>
      <PageSeo pageKey="home" />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50/80 via-white to-white pb-20 pt-16 sm:pt-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-100/40 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl" />
        </div>

        <div className="section-container relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-3xl text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-600 text-white shadow-lg shadow-primary-200"
            >
              <FaBrain className="h-8 w-8" />
            </motion.div>

            <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              AI Alzheimer&apos;s{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                Screening Assistant
              </span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-gray-500 sm:text-xl">
              Upload a brain MRI image and receive an AI-powered screening assessment.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/analyze" className="btn-primary px-8 py-3.5 text-base">
                Upload MRI
                <FaArrowRight className="h-4 w-4" />
              </Link>
              <a href="#features" className="btn-secondary px-8 py-3.5 text-base">
                Learn More
                <FaChevronDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mx-auto mt-16 max-w-4xl"
          >
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
              <div className="border-b border-gray-100 bg-surface-50 px-6 py-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                  <span className="ml-3 text-xs text-gray-400">Screening Preview</span>
                </div>
              </div>
              <div className="grid gap-0 sm:grid-cols-2">
                <div className="flex items-center justify-center bg-gray-900 p-8">
                  <div className="text-center">
                    <FaBrain className="mx-auto mb-3 h-16 w-16 text-primary-400 opacity-60" />
                    <p className="text-sm text-gray-400">Brain MRI Image</p>
                  </div>
                </div>
                <div className="space-y-4 p-6">
                  <div className="rounded-xl bg-emerald-50 p-4">
                    <p className="text-xs font-medium text-emerald-600">Prediction</p>
                    <p className="text-lg font-semibold text-emerald-800">Non Demented</p>
                  </div>
                  <div className="rounded-xl bg-primary-50 p-4">
                    <p className="text-xs font-medium text-primary-600">Confidence</p>
                    <p className="text-lg font-semibold text-primary-800">87.5%</p>
                  </div>
                  <div className="rounded-xl bg-surface-50 p-4">
                    <p className="text-xs font-medium text-gray-500">Risk Score</p>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
                      <div className="h-full w-[15%] rounded-full bg-emerald-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-3 text-3xl font-bold text-gray-900">How It Works</h2>
            <p className="mx-auto max-w-2xl text-gray-500">
              Our AI screening assistant analyzes brain MRI images and provides structured
              screening reports with confidence metrics and clinical notes.
            </p>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} {...feature} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-surface-50 py-20">
        <div className="section-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 text-3xl font-bold text-gray-900">Ready to Begin Screening?</h2>
            <p className="mx-auto mb-8 max-w-xl text-gray-500">
              Upload a brain MRI image to receive an AI-powered screening assessment in seconds.
            </p>
            <Link to="/analyze" className="btn-primary px-8 py-3.5 text-base">
              Start Analysis
              <FaArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trust & Legal Section */}
      <section className="py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card mx-auto max-w-4xl text-center"
          >
            <FaInfoCircle className="mx-auto mb-4 h-8 w-8 text-primary-600" />
            <h2 className="mb-3 text-2xl font-bold text-gray-900">Transparent & Trustworthy</h2>
            <p className="mx-auto mb-6 max-w-2xl text-sm leading-relaxed text-gray-500">
              We are committed to transparency, user privacy, and responsible AI use. Review our
              policies to understand how we operate and protect your data.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/about" className="btn-secondary text-xs">About Us</Link>
              <Link to="/privacy" className="btn-secondary text-xs">Privacy Policy</Link>
              <Link to="/disclaimer" className="btn-secondary text-xs">Disclaimer</Link>
              <Link to="/faq" className="btn-secondary text-xs">FAQs</Link>
              <Link to="/contact" className="btn-secondary text-xs">Contact Us</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Medical Disclaimer */}
      <section className="py-20">
        <div className="section-container">
          <MedicalDisclaimer />
        </div>
      </section>
    </div>
  );
}

export default HomePage;
