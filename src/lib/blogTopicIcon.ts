// 13/12/2026: the blog has no cover photos yet, so each post gets a clay icon for its topic.
// The topic is read from the post's tags and slug (any locale), so new posts need nothing extra.
const topics = [
  {
    // Google Business Profile, local SEO, maps
    match: /seo local|local seo|référencement local|google business|ficha|maps|carte|mapa/,
    icon: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  },
  {
    // audits, Search Console, technical SEO
    match: /audit|search console|t[eé]cnic|technical|technique/,
    icon: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/><path d="M8 10.5h5"/>',
  },
  {
    // B2B, companies
    match: /b2b|empresa|compan|entreprise/,
    icon: '<rect x="4.5" y="3.5" width="10" height="17" rx="1.5"/><path d="M14.5 9.5h4a1 1 0 0 1 1 1v10h-5"/><path d="M8 7.5h3M8 11h3M8 14.5h3"/>',
  },
  {
    // international SEO, hreflang
    match: /internacional|international|hreflang|multiling/,
    icon: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5z"/>',
  },
  {
    // translation, languages
    match: /traduc|translat|idioma|language|langue/,
    icon: '<path d="M4 5.5h9M8.5 4v1.5c0 3.5-2 6.5-4.5 8"/><path d="M6 9c1 2 3 3.6 5 4.5"/><path d="M12.5 20l3.5-8.5 3.5 8.5M13.7 17.2h4.6"/>',
  },
];

const fallbackIcon = '<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5 4 20z"/><path d="M13.5 7l3 3"/>';
const tokens = ['', 'clay-token--hazel', 'clay-token--amaranth'];

export function getBlogTopicIcon(post: { data: { slug: string; tags: string[] } }) {
  const haystack = [post.data.slug, ...post.data.tags].join(' ').toLowerCase();
  return topics.find((topic) => topic.match.test(haystack))?.icon ?? fallbackIcon;
}

export function getBlogTopicToken(index: number) {
  return tokens[index % tokens.length];
}
