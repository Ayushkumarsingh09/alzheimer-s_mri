import { Link } from 'react-router-dom';
import LegalPageLayout, { LegalSection, LegalList } from '../components/LegalPageLayout';
import PageSeo from '../components/PageSeo';
import { SITE_NAME, SITE_DOMAIN, SITE_URL, SUPPORT_EMAIL, LAST_UPDATED } from '../utils/constants';

function TermsPage() {
  return (
    <>
      <PageSeo pageKey="terms" />
      <LegalPageLayout
      title="Terms of Service"
      subtitle="Please read these terms carefully before using our website."
      lastUpdated={LAST_UPDATED}
    >
      <LegalSection title="Acceptance of Terms">
        <p>
          By accessing or using {SITE_NAME} at{' '}
          <a href={SITE_URL} className="text-primary-600 hover:underline">
            {SITE_DOMAIN}
          </a>
          , you agree to be bound by these Terms of Service. If you do not agree, you must not
          use this website.
        </p>
      </LegalSection>

      <LegalSection title="Description of Service">
        <p>
          {SITE_NAME} provides an AI-powered brain MRI screening tool that generates
          informational reports about potential cognitive decline patterns. The service is
          provided free of charge for educational and research awareness purposes.
        </p>
      </LegalSection>

      <LegalSection title="Not Medical Advice">
        <p>
          The service does NOT provide medical diagnoses, treatment recommendations, or
          professional healthcare advice. All AI-generated results are screening estimates only.
          You agree to consult qualified healthcare professionals before acting on any information
          from this website.           See our{' '}
          <Link to="/disclaimer" className="text-primary-600 hover:underline">
            Disclaimer
          </Link>{' '}
          for full details.
        </p>
      </LegalSection>

      <LegalSection title="User Responsibilities">
        <LegalList
          items={[
            'You must be at least 18 years old to use this service',
            'You may only upload MRI images you have the legal right to use',
            'You must not upload illegal, harmful, or non-medical content',
            'You must not attempt to reverse-engineer, hack, or abuse the service',
            'You must not use automated tools to scrape or overload the API',
            'You agree not to misrepresent AI results as professional medical diagnoses',
          ]}
        />
      </LegalSection>

      <LegalSection title="Intellectual Property">
        <p>
          All content on this website — including text, design, logos, and software — is owned by
          {SITE_NAME} or its licensors and is protected by copyright and intellectual property
          laws. You may not copy, modify, or distribute our content without written permission.
        </p>
        <p>
          MRI images you upload remain your property. By uploading, you grant us a limited,
          temporary license to process the image solely for providing the screening analysis.
        </p>
      </LegalSection>

      <LegalSection title="Service Availability">
        <p>
          We strive to maintain continuous availability but do not guarantee uninterrupted access.
          The service may be modified, suspended, or discontinued at any time without notice. We
          are not liable for downtime, data loss, or service interruptions.
        </p>
      </LegalSection>

      <LegalSection title="Limitation of Liability">
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, {SITE_NAME.toUpperCase()} AND ITS OPERATORS
          SHALL NOT BE LIABLE FOR ANY DAMAGES ARISING FROM YOUR USE OF THE SERVICE, INCLUDING BUT
          NOT LIMITED TO DIRECT, INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES, EVEN IF
          ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.
        </p>
      </LegalSection>

      <LegalSection title="Indemnification">
        <p>
          You agree to indemnify and hold harmless {SITE_NAME} from any claims, damages, or
          expenses arising from your use of the service, violation of these terms, or infringement
          of any third-party rights.
        </p>
      </LegalSection>

      <LegalSection title="Third-Party Services">
        <p>
          Our service relies on third-party providers including Google Gemini AI and Google
          AdSense. Your use of these integrated services is subject to their respective terms
          and policies.
        </p>
      </LegalSection>

      <LegalSection title="Governing Law">
        <p>
          These Terms shall be governed by and construed in accordance with applicable laws,
          without regard to conflict of law principles. Any disputes shall be resolved in the
          appropriate courts of jurisdiction.
        </p>
      </LegalSection>

      <LegalSection title="Changes to Terms">
        <p>
          We reserve the right to modify these Terms at any time. Updated terms will be posted on
          this page. Your continued use of the website after changes constitutes acceptance.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about these Terms? Email{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary-600 hover:underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPageLayout>
    </>
  );
}

export default TermsPage;
