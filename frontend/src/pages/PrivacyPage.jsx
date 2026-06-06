import { Link } from 'react-router-dom';
import LegalPageLayout, { LegalSection, LegalList } from '../components/LegalPageLayout';
import PageSeo from '../components/PageSeo';
import { SITE_NAME, SITE_DOMAIN, SITE_URL, SUPPORT_EMAIL, LAST_UPDATED } from '../utils/constants';

function PrivacyPage() {
  return (
    <>
      <PageSeo pageKey="privacy" />
      <LegalPageLayout
      title="Privacy Policy"
      subtitle="How we collect, use, and protect your information."
      lastUpdated={LAST_UPDATED}
    >
      <LegalSection title="Introduction">
        <p>
          {SITE_NAME} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates{' '}
          <a href={SITE_URL} className="text-primary-600 hover:underline">
            {SITE_DOMAIN}
          </a>
          . This Privacy Policy explains how we collect, use, disclose, and safeguard your
          information when you visit our website and use our AI MRI screening service.
        </p>
        <p>
          By using our website, you agree to the collection and use of information in accordance
          with this policy. If you do not agree, please do not use our services.
        </p>
      </LegalSection>

      <LegalSection title="Information We Collect">
        <p className="font-medium text-gray-800">Information you provide:</p>
        <LegalList
          items={[
            'MRI images you upload for analysis (processed temporarily, not permanently stored)',
            'Contact information when you email us (name, email address, message content)',
            'Any information you voluntarily submit through contact forms or email',
          ]}
        />
        <p className="mt-4 font-medium text-gray-800">Automatically collected information:</p>
        <LegalList
          items={[
            'IP address, browser type, and device information',
            'Pages visited, time spent, and referring URLs',
            'Cookies and similar tracking technologies (see our Cookie Policy)',
            'Log data including access times and error reports',
          ]}
        />
      </LegalSection>

      <LegalSection title="How We Use Your Information">
        <LegalList
          items={[
            'To process and analyze uploaded MRI images using AI technology',
            'To provide, maintain, and improve our screening service',
            'To respond to your inquiries and support requests',
            'To analyze website usage and optimize user experience',
            'To display relevant advertisements through Google AdSense',
            'To comply with legal obligations and protect our rights',
          ]}
        />
      </LegalSection>

      <LegalSection title="MRI Image Processing">
        <p>
          When you upload an MRI image, it is transmitted securely to our backend server and
          forwarded to Google Gemini AI for analysis. Images are processed in server memory and
          are <strong>not permanently stored</strong> on our systems after the analysis session
          completes. We do not create a database of user medical images.
        </p>
        <p>
          Your use of the AI analysis feature is also subject to{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            Google&apos;s Privacy Policy
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Google AdSense & Advertising">
        <p>
          We use Google AdSense to display advertisements on our website. Google and its partners
          may use cookies to serve ads based on your prior visits to this website or other
          websites. You may opt out of personalized advertising by visiting{' '}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            Google Ads Settings
          </a>{' '}
          or{' '}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            aboutads.info
          </a>
          .
        </p>
        <p>
          Third-party vendors, including Google, use cookies to serve ads. Google&apos;s use of
          advertising cookies enables it and its partners to serve ads based on visits to this
          site and/or other sites on the Internet.
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          We use cookies and similar technologies to enhance your browsing experience, analyze
          traffic, and support advertising.           For detailed information, please see our{' '}
          <Link to="/cookies" className="text-primary-600 hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Data Sharing">
        <p>We may share information with:</p>
        <LegalList
          items={[
            'Google Gemini AI — for MRI image analysis (images processed, not stored by us)',
            'Google AdSense — for advertising services',
            'Hosting providers (Vercel, Render, or equivalent) — for website and API hosting',
            'Law enforcement — when required by law or to protect rights and safety',
          ]}
        />
        <p>We do not sell your personal information to third parties.</p>
      </LegalSection>

      <LegalSection title="Data Security">
        <p>
          We implement reasonable security measures including HTTPS encryption, rate limiting,
          input validation, and secure file handling. However, no method of transmission over
          the Internet is 100% secure, and we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="Data Retention">
        <p>
          MRI images are not retained after analysis. Server logs may be retained for up to 90
          days for security and debugging purposes. Contact email correspondence is retained as
          long as necessary to address your inquiry.
        </p>
      </LegalSection>

      <LegalSection title="Your Rights">
        <p>Depending on your location, you may have the right to:</p>
        <LegalList
          items={[
            'Access the personal information we hold about you',
            'Request correction or deletion of your data',
            'Opt out of certain data processing activities',
            'Withdraw consent for cookie usage',
          ]}
        />
        <p>
          To exercise these rights, contact us at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-primary-600 hover:underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Children's Privacy">
        <p>
          Our service is not intended for individuals under 18 years of age. We do not knowingly
          collect personal information from children. If you believe we have collected data from
          a minor, please contact us immediately.
        </p>
      </LegalSection>

      <LegalSection title="Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. Changes will be posted on this
          page with an updated &quot;Last updated&quot; date. Continued use of the website after
          changes constitutes acceptance of the revised policy.
        </p>
      </LegalSection>

      <LegalSection title="Contact Us">
        <p>
          For privacy-related questions or requests, email{' '}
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

export default PrivacyPage;
