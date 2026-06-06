import {
  SITE_NAME,
  SITE_URL,
  SITE_DOMAIN,
  SUPPORT_EMAIL,
  FAQ_ITEMS,
  ORGANIZATION,
  LAST_UPDATED,
} from './constants';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/brain-icon.svg`;

export const PAGE_SEO = {
  home: {
    title: `Alzheimer Detection — AI MRI Screening Assistant | ${SITE_DOMAIN}`,
    description:
      'Free AI-powered Alzheimer\'s MRI screening tool. Upload a brain MRI image for instant AI analysis with confidence scores and screening reports. Educational tool — not a medical diagnosis.',
    path: '/',
  },
  analyze: {
    title: `Upload Brain MRI for AI Screening | ${SITE_NAME}`,
    description:
      'Upload a brain MRI image (JPG, PNG, WEBP) for AI-powered Alzheimer\'s screening analysis. Instant structured reports with confidence scores. Educational use only.',
    path: '/analyze',
  },
  results: {
    title: `Screening Results | ${SITE_NAME}`,
    description: 'View your AI-generated brain MRI screening report. Not a medical diagnosis — consult a healthcare professional.',
    path: '/results',
    noindex: true,
  },
  about: {
    title: `About Us — ${SITE_NAME}`,
    description:
      'Learn about our mission to provide accessible AI-powered brain MRI screening education for Alzheimer\'s disease awareness and research.',
    path: '/about',
  },
  mission: {
    title: `Our Mission — ${SITE_NAME}`,
    description:
      'Our mission is to raise awareness about brain health and cognitive screening through responsible AI technology and transparent education.',
    path: '/mission',
  },
  team: {
    title: `Our Team — ${SITE_NAME}`,
    description:
      'Meet the team behind Alzheimer Detection — researchers, developers, and medical advisors committed to responsible health education.',
    path: '/team',
  },
  author: {
    title: `Author & Founder — ${SITE_NAME}`,
    description:
      'Learn about the founder and editorial team responsible for content accuracy, medical disclaimers, and responsible AI use on prompthatke.com.',
    path: '/author',
  },
  research: {
    title: `Research & Methodology — ${SITE_NAME}`,
    description:
      'Explore our AI screening methodology, technology stack, research references, and transparency statement for brain MRI analysis.',
    path: '/research',
  },
  faq: {
    title: `FAQs — ${SITE_NAME}`,
    description:
      'Frequently asked questions about our AI brain MRI screening tool, privacy, accuracy, supported formats, and medical disclaimers.',
    path: '/faq',
  },
  contact: {
    title: `Contact Us — ${SITE_NAME}`,
    description:
      'Contact our team for support, privacy requests, partnerships, or AdSense inquiries. We respond within 2–3 business days.',
    path: '/contact',
  },
  disclaimer: {
    title: `Medical Disclaimer — ${SITE_NAME}`,
    description:
      'Important medical and AI disclaimers. This tool is for educational and research purposes only and is not a medical diagnosis.',
    path: '/disclaimer',
  },
  privacy: {
    title: `Privacy Policy — ${SITE_NAME}`,
    description:
      'How we collect, use, and protect your data. GDPR-ready privacy policy including Google AdSense and Gemini AI processing details.',
    path: '/privacy',
  },
  terms: {
    title: `Terms of Service — ${SITE_NAME}`,
    description:
      'Terms and conditions for using the Alzheimer Detection AI MRI screening platform at prompthatke.com.',
    path: '/terms',
  },
  cookies: {
    title: `Cookie Policy — ${SITE_NAME}`,
    description:
      'Information about cookies, Google AdSense, analytics, and how to manage your consent preferences.',
    path: '/cookies',
  },
  notFound: {
    title: `Page Not Found — ${SITE_NAME}`,
    description: 'The page you are looking for does not exist.',
    path: '/404',
    noindex: true,
  },
};

export function getCanonicalUrl(path) {
  if (!path || path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORGANIZATION.name,
    legalName: ORGANIZATION.legalName,
    url: SITE_URL,
    logo: DEFAULT_OG_IMAGE,
    description: ORGANIZATION.description,
    email: SUPPORT_EMAIL,
    founder: {
      '@type': 'Person',
      name: ORGANIZATION.founder,
      jobTitle: ORGANIZATION.founderTitle,
    },
    sameAs: [SITE_URL],
  };
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    description: ORGANIZATION.description,
    publisher: {
      '@type': 'Organization',
      name: ORGANIZATION.name,
      url: SITE_URL,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/faq?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildWebPageSchema({ title, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: getCanonicalUrl(path),
    isPartOf: { '@type': 'WebSite', url: SITE_URL, name: SITE_NAME },
    dateModified: LAST_UPDATED,
    inLanguage: 'en-US',
  };
}

export function buildFAQSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildMedicalWebPageSchema({ title, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: title,
    description,
    url: getCanonicalUrl(path),
    lastReviewed: LAST_UPDATED,
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Patient',
    },
    about: {
      '@type': 'MedicalCondition',
      name: "Alzheimer's Disease",
    },
    disclaimer: 'This tool is for educational and research purposes only and should not be considered a medical diagnosis.',
  };
}

export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: ORGANIZATION.founder,
    jobTitle: ORGANIZATION.founderTitle,
    worksFor: {
      '@type': 'Organization',
      name: ORGANIZATION.name,
      url: SITE_URL,
    },
    url: getCanonicalUrl('/author'),
  };
}

export function getSchemasForPage(pageKey) {
  const base = [buildOrganizationSchema(), buildWebsiteSchema()];
  const seo = PAGE_SEO[pageKey];
  if (!seo) return base;

  base.push(buildWebPageSchema(seo));

  if (pageKey === 'faq') base.push(buildFAQSchema());
  if (pageKey === 'home' || pageKey === 'analyze') base.push(buildMedicalWebPageSchema(seo));
  if (pageKey === 'author') base.push(buildPersonSchema());

  return base;
}
