import { describe, expect, it } from 'vitest';
import { LORENZO_PERSON, createOrganizationSchema, createWebApplicationSchema } from './schema';

describe('site entity schema', () => {
  it('describes the maker as the shared Person entity', () => {
    expect(LORENZO_PERSON).toEqual({
      '@type': 'Person',
      '@id': 'https://lscaturchio.xyz/#person',
      name: 'Lorenzo Scaturchio',
      url: 'https://lscaturchio.xyz',
      sameAs: ['https://github.com/gr8monk3ys', 'https://linkedin.com/in/lorenzo-scaturchio'],
    });
  });

  it('names the Person as the organization founder', () => {
    expect(createOrganizationSchema().founder).toEqual(LORENZO_PERSON);
  });

  it('describes the site as a free web app made by that Person', () => {
    expect(createWebApplicationSchema()).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'HealthCalc',
      url: 'https://www.healthcalc.xyz',
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      creator: { '@id': 'https://lscaturchio.xyz/#person' },
    });
  });
});
