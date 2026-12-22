import { notFound } from 'next/navigation';

// The root layout lives in this route group, so an unknown URL would get
// Next's bare 404. Catching it here renders `not-found.tsx` inside the layout.
export const dynamic = 'force-static';

export default function MissingPage(): never {
  notFound();
}
