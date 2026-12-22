'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useFunnelTracking } from '@/hooks/useFunnelTracking';
import {
  type CalculatorType,
  type AffiliateProduct,
  type ProductCategory,
  AFFILIATE_DISCLOSURE,
  getProductsForCalculator,
  getGuidesForCalculator,
} from '@/constants/affiliates';

interface AffiliateLinksProps {
  calculatorType: CalculatorType;
  title?: string;
  maxProducts?: number;
  showDisclosure?: boolean;
  className?: string;
}

interface ProductRowProps {
  product: AffiliateProduct;
  calculatorType: CalculatorType;
}

interface GuideRowProps {
  title: string;
  description: string;
  href: string;
  category: ProductCategory;
  calculatorType: CalculatorType;
}

/** One product, as a row that opens Amazon in a new tab. */
function ProductRow({ product, calculatorType }: ProductRowProps) {
  const { trackEvent } = useFunnelTracking();

  return (
    <a
      href={product.url}
      target="_blank"
      rel="noopener noreferrer sponsored"
      onClick={() =>
        trackEvent('affiliate_click', {
          calculator: calculatorType,
          kind: 'product',
          product: product.id,
          category: product.category,
        })
      }
      className="facts-link"
      aria-label={`View ${product.name} on Amazon`}
    >
      <span className="min-w-0">
        <span className="block font-bold">{product.name}</span>
        <span className="line-clamp-2 text-sm text-ink-2">{product.description}</span>
      </span>
      <span className="shrink-0 text-sm font-bold">Amazon</span>
    </a>
  );
}

function GuideRow({ title, description, href, category, calculatorType }: GuideRowProps) {
  const { trackEvent } = useFunnelTracking();

  return (
    <Link
      href={href}
      onClick={() =>
        trackEvent('affiliate_click', {
          calculator: calculatorType,
          kind: 'guide',
          destination: href,
          category,
        })
      }
      className="facts-link"
    >
      <span className="min-w-0">
        <span className="block font-bold">{title}</span>
        <span className="line-clamp-2 text-sm text-ink-2">{description}</span>
      </span>
      <span className="shrink-0 text-sm font-bold">Guide</span>
    </Link>
  );
}

/**
 * AffiliateLinks component displays contextually relevant affiliate product recommendations
 * based on the calculator type being used.
 *
 * @param calculatorType - The type of calculator (e.g., 'bmi', 'tdee', 'body-fat')
 * @param title - Optional custom title for the section
 * @param maxProducts - Maximum number of products to display (default: 6)
 * @param showDisclosure - Whether to show the affiliate disclosure (default: true)
 * @param className - Additional CSS classes
 */
export default function AffiliateLinks({
  calculatorType,
  title = 'Recommended Products',
  maxProducts = 6,
  showDisclosure = true,
  className = '',
}: AffiliateLinksProps) {
  const products = useMemo(
    () => getProductsForCalculator(calculatorType, maxProducts),
    [calculatorType, maxProducts]
  );
  const guides = useMemo(() => getGuidesForCalculator(calculatorType, 2), [calculatorType]);

  if (products.length === 0 && guides.length === 0) {
    return null;
  }

  return (
    <section className={className} aria-labelledby="affiliate-products-heading">
      <h3 id="affiliate-products-heading" className="facts-title mb-2">
        {title}
      </h3>

      <ul className="facts-list">
        {guides.map(guide => (
          <li key={guide.slug}>
            <GuideRow
              title={guide.title}
              description={guide.description}
              href={`/blog/${guide.slug}`}
              category={guide.category}
              calculatorType={calculatorType}
            />
          </li>
        ))}
        {products.map(product => (
          <li key={product.id}>
            <ProductRow product={product} calculatorType={calculatorType} />
          </li>
        ))}
      </ul>

      {showDisclosure && <p className="mt-3 text-sm text-ink-2">{AFFILIATE_DISCLOSURE.short}</p>}
    </section>
  );
}
