import { Link } from 'react-router-dom';
import { FaExternalLinkAlt } from 'react-icons/fa';
import LegalPageLayout, { LegalSection, LegalList } from '../components/LegalPageLayout';
import PageSeo from '../components/PageSeo';
import {
  RESEARCH_REFERENCES,
  AI_DISCLAIMER,
  MEDICAL_DISCLAIMER,
  SITE_NAME,
  LAST_UPDATED,
} from '../utils/constants';

function ResearchPage() {
  return (
    <>
      <PageSeo pageKey="research" />
      <LegalPageLayout
        title="Research & Methodology"
        subtitle="How our AI screening works, our technology stack, and authoritative references."
        lastUpdated={LAST_UPDATED}
      >
        <LegalSection title="Research Methodology">
          <p>
            {SITE_NAME} employs a structured AI screening pipeline designed for educational
            awareness, not clinical diagnosis. When a user uploads a brain MRI image:
          </p>
          <LegalList
            items={[
              'The image is validated for format (JPG, PNG, WEBP), size (max 10 MB), and MIME type',
              'The validated image is sent securely to Google Gemini AI via our backend API',
              'The AI evaluates visual patterns including ventricular size, cortical thickness, and hippocampal appearance',
              'A structured JSON report is returned with prediction category, confidence score, risk score, findings, and recommendations',
              'The image is discarded from server memory after processing — it is not stored',
            ]}
          />
        </LegalSection>

        <LegalSection title="Technology Stack">
          <LegalList
            items={[
              'Frontend: React 18, Vite, Tailwind CSS — responsive, accessible UI',
              'Backend: Node.js, Express — secure API with rate limiting and file validation',
              'AI Engine: Google Gemini (gemini-2.5-flash) — multimodal image analysis',
              'Security: Helmet, CORS whitelist, magic-byte file validation, HTTPS enforcement',
              'Hosting: Hostinger (frontend), Render/VPS (backend API)',
            ]}
          />
        </LegalSection>

        <LegalSection title="Prediction Categories">
          <p>
            The AI classifies screening results into four educational categories based on
            structural MRI patterns commonly associated with cognitive decline research literature.
            These categories are informational labels, not clinical diagnoses:
          </p>
          <LegalList
            items={[
              'Non Demented — patterns within typical structural limits',
              'Very Mild Demented — subtle structural changes that may warrant follow-up',
              'Mild Demented — moderate structural changes observed',
              'Moderate Demented — more pronounced structural changes observed',
            ]}
          />
        </LegalSection>

        <LegalSection title="Limitations">
          <p>{AI_DISCLAIMER}</p>
          <p>{MEDICAL_DISCLAIMER}</p>
          <LegalList
            items={[
              'Not validated as a medical device or diagnostic tool',
              'Accuracy depends on image quality, scan type, and patient factors',
              'Cannot replace radiologist or neurologist evaluation',
              'Results should always be confirmed with professional medical assessment',
            ]}
          />
        </LegalSection>

        <LegalSection title="Research References">
          <p>
            The following authoritative sources inform our educational content and awareness
            mission:
          </p>
          <ul className="space-y-4">
            {RESEARCH_REFERENCES.map((ref) => (
              <li key={ref.url} className="rounded-xl border border-gray-100 bg-surface-50 p-4">
                <p className="font-medium text-gray-900">{ref.title}</p>
                <p className="text-sm text-gray-500">{ref.source}</p>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-sm text-primary-600 hover:underline"
                >
                  View source <FaExternalLinkAlt className="h-3 w-3" />
                </a>
              </li>
            ))}
          </ul>
        </LegalSection>

        <LegalSection title="Data Privacy in Research Context">
          <p>
            We do not use uploaded MRI images for model training, research datasets, or third-party
            sharing beyond the immediate AI analysis request. See our{' '}
            <Link to="/privacy" className="text-primary-600 hover:underline">
              Privacy Policy
            </Link>{' '}
            for complete details.
          </p>
        </LegalSection>
      </LegalPageLayout>
    </>
  );
}

export default ResearchPage;
