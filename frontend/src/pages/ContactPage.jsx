import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { SITE_NAME, SITE_DOMAIN, CONTACT_EMAIL, SUPPORT_EMAIL, ADMIN_EMAIL, LAST_UPDATED } from '../utils/constants';
import PageSeo from '../components/PageSeo';

function ContactPage() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formState;
    const mailtoLink = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
      subject || `Contact from ${name}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-16">
      <PageSeo pageKey="contact" />
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-4xl"
        >
          <header className="mb-10 text-center">
            <h1 className="mb-3 text-3xl font-bold text-gray-900 sm:text-4xl">Contact Us</h1>
            <p className="text-gray-500">
              Have a question, feedback, or privacy request? We&apos;d love to hear from you.
            </p>
            <p className="mt-2 text-sm text-gray-400">Last updated: {LAST_UPDATED}</p>
          </header>

          <div className="grid gap-8 lg:grid-cols-5">
            {/* Contact info */}
            <div className="space-y-4 lg:col-span-2">
              <div className="card">
                <FaEnvelope className="mb-3 h-5 w-5 text-primary-600" />
                <h3 className="mb-1 text-sm font-semibold text-gray-900">General Contact</h3>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm text-primary-600 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <div className="card">
                <FaEnvelope className="mb-3 h-5 w-5 text-primary-600" />
                <h3 className="mb-1 text-sm font-semibold text-gray-900">Support</h3>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-sm text-primary-600 hover:underline"
                >
                  {SUPPORT_EMAIL}
                </a>
              </div>

              <div className="card">
                <FaEnvelope className="mb-3 h-5 w-5 text-primary-600" />
                <h3 className="mb-1 text-sm font-semibold text-gray-900">Administration</h3>
                <a
                  href={`mailto:${ADMIN_EMAIL}`}
                  className="text-sm text-primary-600 hover:underline"
                >
                  {ADMIN_EMAIL}
                </a>
              </div>

              <div className="card">
                <FaMapMarkerAlt className="mb-3 h-5 w-5 text-primary-600" />
                <h3 className="mb-1 text-sm font-semibold text-gray-900">Website</h3>
                <p className="text-sm text-gray-600">{SITE_DOMAIN}</p>
              </div>

              <div className="card">
                <FaClock className="mb-3 h-5 w-5 text-primary-600" />
                <h3 className="mb-1 text-sm font-semibold text-gray-900">Response Time</h3>
                <p className="text-sm text-gray-600">We respond within 2–3 business days.</p>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                <p className="text-xs leading-relaxed text-amber-800">
                  {SITE_NAME} does not provide medical advice via email. For health concerns,
                  please contact a qualified healthcare provider directly.
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              <div className="card">
                {submitted ? (
                  <div className="py-8 text-center">
                    <FaPaperPlane className="mx-auto mb-4 h-10 w-10 text-primary-600" />
                    <h3 className="mb-2 text-lg font-semibold text-gray-900">Email client opened</h3>
                    <p className="text-sm text-gray-500">
                      Your default email app should have opened with your message pre-filled.
                      If it didn&apos;t, email us directly at{' '}
                      <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary-600 hover:underline">
                        {SUPPORT_EMAIL}
                      </a>
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-secondary mt-6 text-sm"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-gray-700">
                          Full Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-gray-700">
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-gray-700">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={formState.subject}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
                      >
                        <option value="">Select a topic</option>
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Technical Support">Technical Support</option>
                        <option value="Privacy Request">Privacy Request</option>
                        <option value="AdSense / Advertising">AdSense / Advertising</option>
                        <option value="Feedback">Feedback</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-gray-700">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={handleChange}
                        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-2.5 text-sm transition-colors focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
                        placeholder="How can we help you?"
                      />
                    </div>

                    <button type="submit" className="btn-primary w-full py-3">
                      <FaPaperPlane className="h-4 w-4" />
                      Send Message
                    </button>

                    <p className="text-center text-xs text-gray-400">
                      By submitting, you agree to our{' '}
                      <Link to="/privacy" className="text-primary-600 hover:underline">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ContactPage;
