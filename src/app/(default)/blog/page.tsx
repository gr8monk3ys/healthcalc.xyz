import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import BlogIndexClient from '@/components/BlogIndexClient';
import { BLOG_REGISTRY } from '@/lib/blog/registry';

// Only the fields the client index renders cross the RSC boundary (keywords,
// SEO titles and affiliate data stay on the server).
const BLOG_POSTS = BLOG_REGISTRY.map(
  ({ title, description, slug, date, readTime, category, image, featured }) => ({
    title,
    description,
    slug,
    date,
    readTime,
    category,
    image,
    featured,
  })
);

export const metadata: Metadata = {
  title: 'Health & Fitness Blog | HealthCalc',
  description:
    'Explore articles on weight management, body composition, nutrition, and fitness to help you make informed decisions about your health.',
  keywords:
    'health blog, fitness blog, weight loss articles, body fat, nutrition, TDEE, calorie deficit, body composition',
  alternates: { canonical: './' },
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h1 className="text-4xl font-black md:text-6xl">Health & Fitness Blog</h1>
        <Link
          href="/feed.xml"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold underline"
          title="Subscribe via RSS"
        >
          RSS Feed
        </Link>
      </div>
      <p className="mb-8 mt-3 max-w-2xl text-lg text-ink-2">
        Explore evidence-based articles on weight management, body composition, nutrition, and
        fitness to help you make informed decisions about your health.
      </p>
      <BlogIndexClient posts={BLOG_POSTS} />

      <div className="mt-14 border-t-4 border-ink pt-3">
        <h2 className="facts-title">Looking for Our Calculators?</h2>
        <p className="mb-4 mt-2">Most articles have one that does the math for you.</p>
        <Link href="/calculators" className="ui-btn-primary">
          View All Calculators
        </Link>
      </div>
    </div>
  );
}
