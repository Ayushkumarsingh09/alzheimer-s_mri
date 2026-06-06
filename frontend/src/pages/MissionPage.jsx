import LegalPageLayout, { LegalSection, LegalList } from '../components/LegalPageLayout';
import PageSeo from '../components/PageSeo';
import { SITE_NAME, SITE_URL, MEDICAL_DISCLAIMER, LAST_UPDATED } from '../utils/constants';

function MissionPage() {
  return (
    <>
      <PageSeo pageKey="mission" />
      <LegalPageLayout
        title="Our Mission"
        subtitle={`The driving purpose behind ${SITE_NAME} and our commitment to responsible health education.`}
        lastUpdated={LAST_UPDATED}
      >
        <LegalSection title="Vision">
          <p>
            We envision a world where individuals have access to clear, transparent information
            about brain health and cognitive screening — empowering informed conversations with
            healthcare professionals rather than replacing them.
          </p>
        </LegalSection>

        <LegalSection title="Mission Statement">
          <p>
            {SITE_NAME} exists to democratize access to educational brain MRI screening insights
            through responsible artificial intelligence. We strive to:
          </p>
          <LegalList
            items={[
              'Raise public awareness about Alzheimer\'s disease and cognitive health',
              'Provide free, accessible AI screening tools for educational purposes',
              'Maintain transparent communication about AI limitations and medical disclaimers',
              'Protect user privacy by not permanently storing uploaded medical images',
              'Support ongoing research awareness through cited, authoritative references',
            ]}
          />
        </LegalSection>

        <LegalSection title="Our Values">
          <LegalList
            items={[
              'Transparency — We clearly disclose how our AI works and what it cannot do',
              'Privacy — MRI images are processed in memory and not retained on our servers',
              'Responsibility — Every page includes medical and AI disclaimers',
              'Accessibility — Free core screening features available to all users',
              'Integrity — No misleading claims of medical accuracy or guaranteed diagnosis',
            ]}
          />
        </LegalSection>

        <LegalSection title="What We Will Never Do">
          <p>
            We will never claim our tool provides a medical diagnosis, guarantee clinical accuracy,
            or encourage users to skip professional medical evaluation. {MEDICAL_DISCLAIMER}
          </p>
        </LegalSection>

        <LegalSection title="Join Our Mission">
          <p>
            If you share our commitment to responsible health education, we welcome feedback,
            partnerships, and collaboration. Visit our{' '}
            <a href={`${SITE_URL}/contact`} className="text-primary-600 hover:underline">
              contact page
            </a>{' '}
            to get in touch.
          </p>
        </LegalSection>
      </LegalPageLayout>
    </>
  );
}

export default MissionPage;
