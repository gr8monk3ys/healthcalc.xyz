/**
 * Utility functions for creating structured data schemas
 * These can be used in both client and server components
 */
import { getPublicSiteUrl, toAbsoluteUrl } from '@/lib/site';
import { CONTACT_EMAIL } from '@/constants/contact';

const siteUrl = getPublicSiteUrl();

/** The maker, as the same Person entity (same @id) on every one of his sites. */
export const LORENZO_PERSON = {
  '@type': 'Person',
  '@id': 'https://lscaturchio.xyz/#person',
  name: 'Lorenzo Scaturchio',
  url: 'https://lscaturchio.xyz',
  sameAs: ['https://github.com/gr8monk3ys', 'https://linkedin.com/in/lorenzo-scaturchio'],
};

/**
 * Creates Organization schema for the website
 */
export function createOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'HealthCalc',
    founder: LORENZO_PERSON,
    url: siteUrl,
    logo: toAbsoluteUrl('/icons/icon-512x512.png'),
    sameAs: [
      // Add social media profiles when available
      // 'https://www.facebook.com/healthcheck',
      // 'https://www.twitter.com/healthcheck',
      // 'https://www.instagram.com/healthcheck',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: CONTACT_EMAIL,
      url: toAbsoluteUrl('/contact'),
    },
  };
}

/**
 * Creates WebSite schema for the website
 */
export function createWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'HealthCalc',
    url: siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Creates BreadcrumbList schema for navigation
 */
export function createBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Creates FAQPage schema for calculator pages
 */
export function createFAQSchema(questions: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(q => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  };
}

/**
 * Creates Article schema for blog posts
 */
export function createArticleSchema({
  title,
  description,
  url,
  imageUrl,
  datePublished,
  dateModified,
  authorName,
}: {
  title: string;
  description: string;
  url: string;
  imageUrl?: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    image: imageUrl || toAbsoluteUrl('/images/og-image.jpg'),
    datePublished: datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Organization',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'HealthCalc',
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl('/icons/icon-512x512.png'),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}

/**
 * Creates SoftwareApplication schema for calculator tools
 */
export function createCalculatorSchema({
  name,
  description,
  url,
  applicationCategory = 'HealthApplication',
  operatingSystem = 'Web',
}: {
  name: string;
  description: string;
  url: string;
  applicationCategory?: string;
  operatingSystem?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: name,
    description: description,
    applicationCategory: applicationCategory,
    operatingSystem: operatingSystem,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    url: url,
  };
}

/**
 * Creates WebApplication schema for the site as a whole (home page)
 */
export function createWebApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'HealthCalc',
    url: siteUrl,
    description:
      'Free health and fitness calculators for BMI, body fat, TDEE, calorie deficit, macros, heart rate, pregnancy and more, each built on a published formula.',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'Web',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    creator: { '@id': LORENZO_PERSON['@id'] },
  };
}
