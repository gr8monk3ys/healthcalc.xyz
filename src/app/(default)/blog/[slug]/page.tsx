import { BLOG_REGISTRY } from '@/lib/blog/registry';
import PageClient from './page.client';

import { generateMetadata as routeGenerateMetadata } from './layout';
export const generateMetadata = routeGenerateMetadata;

export function generateStaticParams() {
  return BLOG_REGISTRY.map(({ slug }) => ({ slug }));
}

export default function Page() {
  return <PageClient />;
}
