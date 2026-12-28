import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { BLOG_REGISTRY } from '@/lib/blog/registry';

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
  /\b(?:honest|in-depth|product) reviews?\b/i,
  /(?:^|[.] )Reviews of\b/,
];

// The site has one author, a software engineer. Articles once spoke as a soldier,
// a coach and a lifter who never existed. An opinion ("I think") is fine; a life
// story is not. State the fact, or write to the reader as "you".
const INVENTED_EXPERIENCE = [
  /\bI(?:['’]ve| have| had) (?:personally |also |always )?(?:been|seen|watched|coached|trained|graded|tested|tried|tracked|owned|used|gained|lost|met|spent|talked|gotten)\b/i,
  /\bI (?:personally )?(?:spent|scored|bought|built my|tested|tracked|gained|lost|own|remember|coach|weigh|measured|started lifting|learned this|see (?:it|the same|people)|watch \w+)\b/i,
  /\bmy (?:friend|clients?|knees?|calipers|(?:smart |own )?scale|5K|(?:own )?training|twenties|first (?:year|attempt|ACFT))\b/i,
  /\btalking to (?:clinicians|doctors|patients)\b/i,
];

// Class names (my-6) and what a reader would say or ask are not claims.
function copy(source: string): string {
  return source
    .replace(/className="[^"]*"/g, '')
    .replace(/“[^”]*”/g, '')
    .replace(/(<h3[^>]*>)[^<]*\?(\s*<\/h3>)/g, '$1$2')
    .replace(/\s+/g, ' ');
}

const allPosts = readdirSync(__dirname).filter(name =>
  existsSync(join(__dirname, name, 'content.tsx'))
);
const posts = allPosts.filter(name => name.startsWith('best-'));

function offenders(slug: string, claims: RegExp[]): string[] {
  const text = copy(readFileSync(join(__dirname, slug, 'content.tsx'), 'utf8'));
  return claims.flatMap(claim => {
    const at = text.search(claim);
    return at < 0 ? [] : [`${claim}: ...${text.slice(Math.max(0, at - 40), at + 60)}...`];
  });
}

describe('product guides', () => {
  it('finds the guides', () => {
    expect(posts.length).toBeGreaterThan(0);
  });

  it('calls the guides guides in the blog list', () => {
    const listed = BLOG_REGISTRY.filter(post => posts.includes(post.slug));
    expect(listed.filter(post => post.category !== 'Product Guides')).toEqual([]);
    expect(listed.filter(post => /\breviews?\b/i.test(post.description))).toEqual([]);
  });

  it.each(posts)('%s claims no product testing or personal use', slug => {
    expect(offenders(slug, CLAIMS)).toEqual([]);
  });
});

describe('every article', () => {
  it.each(allPosts)('%s invents no personal experience', slug => {
    expect(offenders(slug, INVENTED_EXPERIENCE)).toEqual([]);
  });
});
