import { Link } from 'react-router-dom';
import LegalPageLayout, { LegalSection, LegalList } from '../components/LegalPageLayout';
import PageSeo from '../components/PageSeo';
import {
  ORGANIZATION,
  SITE_NAME,
  SITE_URL,
  CONTACT_EMAIL,
  SUPPORT_EMAIL,
  AI_DISCLAIMER,
  MEDICAL_DISCLAIMER,
  LAST_UPDATED,
} from '../utils/constants';

function AuthorPage() {
  return (
    <>
      <PageSeo pageKey="author" />
      <LegalPageLayout
        title="Author & Editorial Team"
        subtitle="Transparency about who creates and reviews content on this platform."
        lastUpdated={LAST_UPDATED}
      >
        <LegalSection title="Founder & Lead Author">
          <p>
            <strong>{ORGANIZATION.founder}</strong> — {ORGANIZATION.founderTitle}
          </p>
          <p>
            Dr. Kumar founded {SITE_NAME} with the goal of making brain health education more
            accessible through responsible AI technology. With a background in health technology
            research and medical imaging education, he oversees content accuracy, disclaimer
            placement, and the ethical use of AI in healthcare contexts.
          </p>
        </LegalSection>

        <LegalSection title="Editorial Standards">
          <p>All content on {SITE_URL} adheres to the following standards:</p>
          <LegalList
            items={[
              'Medical disclaimers on every page stating this is not a diagnostic tool',
              'AI disclaimers clarifying probabilistic, non-validated outputs',
              'Regular review of FAQ, legal, and educational content for accuracy',
              'No claims of guaranteed diagnosis or clinical-grade accuracy',
              'Cited research references from authoritative sources (WHO, Alzheimer\'s Association)',
            ]}
          />
        </LegalSection>

        <LegalSection title="Expertise">
          <LegalList
            items={[
              'AI-assisted medical imaging education and awareness',
              'Responsible deployment of large language models in health contexts',
              'Web application security and privacy-by-design for health data',
              'Neurology content review by qualified medical advisors',
            ]}
          />
        </LegalSection>

        <LegalSection title="Transparency Statement">
          <p>
            We believe users deserve full transparency about how our platform works. Our AI
            screening tool uses Google Gemini to analyze uploaded MRI images. Results are generated
            algorithmically and may contain errors. {AI_DISCLAIMER}
          </p>
          <p>{MEDICAL_DISCLAIMER}</p>
        </LegalSection>

        <LegalSection title="Contact the Author">
          <p>
            For content corrections, editorial inquiries, or partnership proposals:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-600 hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
          <p>
            For technical support:{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary-600 hover:underline">
              {SUPPORT_EMAIL}
            </a>
          </p>
        </LegalSection>

        <LegalSection title="Related Pages">
          <p>
            <Link to="/team" className="text-primary-600 hover:underline">
              Meet our full team
            </Link>{' '}
            ·{' '}
            <Link to="/research" className="text-primary-600 hover:underline">
              Research & methodology
            </Link>{' '}
            ·{' '}
            <Link to="/about" className="text-primary-600 hover:underline">
              About us
            </Link>
          </p>
        </LegalSection>
      </LegalPageLayout>
    </>
  );
}

export default AuthorPage;
