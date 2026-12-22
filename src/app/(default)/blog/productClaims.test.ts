import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Nobody here has tested, owned or used the products in the "best X" guides, so
// the copy can't say or imply that anyone did. State what a product is and who
// it suits instead.
const CLAIMS = [
  /\b(?:I|I['’](?:ve|m|d|ll)|my|mine|myself)\b/i,
  /\bwe (?:\w+ )?(?:tested|tried|used|owned|measured|compared|chose|picked|analyzed)\b/i,
  /\bwe['’]ve (?:\w+ )?(?:tested|tried|used|owned)\b/i,
  /\bhow (?:we|I) (?:test|chose|pick)/i,
  /\b(?:in|after|during|through) (?:\w+[ -]){0,4}(?:testing|tests)\b/i,
  /\bhands-on\b/i,
  /\bfriends? who\b/i,
  /\b\d\.\d\/5\b/,
];

// Class names (my-6) and what a reader would say or ask are not claims.
function copy(source: string): string {
  return source
    .replace(/className="[^"]*"/g, '')
    .replace(/“[^”]*”/g, '')
    .replace(/(<h3[^>]*>)[^<]*\?(\s*<\/h3>)/g, '$1$2')
    .replace(/\s+/g, ' ');
}

const posts = readdirSync(__dirname).filter(name => name.startsWith('best-'));

describe('product guides', () => {
  it('finds the guides', () => {
    expect(posts.length).toBeGreaterThan(0);
  });

  it.each(posts)('%s claims no product testing or personal use', slug => {
    const text = copy(readFileSync(join(__dirname, slug, 'content.tsx'), 'utf8'));
    const offenders = CLAIMS.flatMap(claim => {
      const at = text.search(claim);
      return at < 0 ? [] : [`${claim}: ...${text.slice(Math.max(0, at - 40), at + 60)}...`];
    });

    expect(offenders).toEqual([]);
  });
});
