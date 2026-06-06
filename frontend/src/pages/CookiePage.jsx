import LegalPageLayout, { LegalSection, LegalList } from '../components/LegalPageLayout';
import PageSeo from '../components/PageSeo';
import { SITE_NAME, SUPPORT_EMAIL, LAST_UPDATED } from '../utils/constants';

function CookiePage() {
  return (
    <>
      <PageSeo pageKey="cookies" />
      <LegalPageLayout
      title="Cookie Policy"
      subtitle="How we use cookies and similar technologies on our website."
      lastUpdated={LAST_UPDATED}
    >
      <LegalSection title="What Are Cookies">
        <p>
          Cookies are small text files stored on your device when you visit a website. They help
          websites remember your preferences, analyze traffic, and deliver relevant content and
          advertisements.
        </p>
      </LegalSection>

      <LegalSection title="How We Use Cookies">
        <LegalList
          items={[
            'Essential cookies — required for basic website functionality and security',
            'Analytics cookies — help us understand how visitors use our site',
            'Advertising cookies — used by Google AdSense to serve relevant ads',
            'Preference cookies — remember your cookie consent choice',
          ]}
        />
      </LegalSection>

      <LegalSection title="Google AdSense Cookies">
        <p>
          {SITE_NAME} uses Google AdSense to display advertisements. Google and its advertising
          partners use cookies to:
        </p>
        <LegalList
          items={[
            'Serve ads based on your prior visits to this website or other websites',
            'Measure the effectiveness of advertisements',
            'Prevent the same ad from appearing repeatedly',
            'Detect and prevent fraudulent ad activity',
          ]}
        />
        <p>
          Google&apos;s advertising cookies enable Google and its partners to serve ads to you
          based on your visit to our site and/or other sites on the Internet. You may opt out of
          personalized advertising by visiting{' '}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            Google Ads Settings
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Third-Party Cookies">
        <p>
          Third parties, including Google, may place and read cookies on your browser or use web
          beacons to collect information as a result of ad serving on our website. We do not
          control third-party cookies. Please refer to the respective privacy policies of these
          third parties for more information.
        </p>
      </LegalSection>

      <LegalSection title="Managing Cookies">
        <p>You can control cookies through:</p>
        <LegalList
          items={[
            'Our cookie consent banner — accept or decline non-essential cookies',
            'Browser settings — most browsers allow you to block or delete cookies',
            'Google Ads opt-out — visit google.com/settings/ads',
            'NAI opt-out — visit optout.networkadvertising.org',
          ]}
        />
        <p>
          Note: Disabling cookies may affect website functionality and your ad experience.
        </p>
      </LegalSection>

      <LegalSection title="Local Storage">
        <p>
          We use browser local storage to remember your cookie consent preference. This data stays
          on your device and is not transmitted to our servers.
        </p>
      </LegalSection>

      <LegalSection title="Updates">
        <p>
          We may update this Cookie Policy periodically. Check this page for the latest
          information.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about cookies? Email{' '}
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

export default CookiePage;
