import rawSiteData from '../data/site.json' with { type: 'json' };

export const siteLocales = ['es', 'en', 'fr', 'de', 'it', 'ca'] as const;
export type Locale = (typeof siteLocales)[number];
export const seoPageKeys = ['home', 'about', 'seo', 'translation', 'ugc', 'contact'] as const;
export type SeoPageKey = (typeof seoPageKeys)[number];

export type LocalizedText = Record<Locale, string>;
export type SeoPageValue = {
  title?: Partial<LocalizedText>;
  description?: Partial<LocalizedText>;
};
export type ResolvedSeoPageValue = {
  title: string;
  description: string;
};

export type OrbitMedia = {
  id: string;
  type: 'image' | 'video';
  src: string;
  embedUrl?: string | null;
  poster?: string | null;
  href?: string | null;
  alt: LocalizedText;
  label: LocalizedText;
  /** Optional larger file for the About photo viewer (the tile uses `src`). */
  large?: string | null;
  /** Optional caption for the photo viewer; falls back to `alt`. */
  caption?: LocalizedText;
};

export type UgcCategory = 'travel' | 'languages' | 'art' | 'products';

export type UgcPortfolioItem = {
  id: string;
  category: UgcCategory;
  type: 'image' | 'video';
  src: string;
  embedUrl?: string | null;
  poster: string | null;
  comingSoon?: boolean;
  hideFromPublic?: boolean;
  label: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  format: LocalizedText;
  alt: LocalizedText;
};

export type LanguageItem = {
  id: string;
  code: string;
  label: LocalizedText;
  level: LocalizedText;
};

export type ArsenalGroup = 'translation' | 'seo';

export type ToolItem = {
  id: string;
  logo: string;
  label: LocalizedText;
  group?: ArsenalGroup;
};

export type SkillGroup = ArsenalGroup;

export type SkillItem = {
  id: string;
  group: SkillGroup;
  label: LocalizedText;
  /** Shown in fig green on the SEO page: one standout skill at most (13/12/2026). */
  featured?: boolean;
};

export type SiteData = {
  heroMainPhoto: string;
  /** Portrait without background for the clay hero (24/11/2026). */
  heroCutoutPhoto?: string;
  /** Clay 3D logo render (transparent WebP) shown in the home hero with a mouse tilt; empty = CSS wordmark. */
  heroLogo3d?: string;
  /** Horizontal About video (YouTube). Empty = no video; it only loads after the visitor presses play. */
  aboutVideoEmbedUrl?: string;
  galleryCutouts: Record<string, string>;
  videoPlaceholderOrEmbedUrl: string;
  ugcHeaderImage: string;
  instagramScreenshot: string;
  socialLinks: {
    linkedin: string;
    instagram: string;
    /** Empty = the TikTok button stays hidden. */
    tiktok?: string;
  };
  publicLanguagePicker: Locale[];
  nicheBackgrounds: Record<string, string>;
  ugcVideos: Record<string, string[]>;
  ugcPhotos: Record<string, string[]>;
  /** UGC product photos strip. Empty = the strip only shows placeholders in local dev. */
  ugcProductPhotos?: { src: string; alt: string }[];
  /** Muted looping preview for the UGC intro (self-hosted mp4, no third-party cookies). Empty = photo. */
  ugcIntroVideo?: { src: string; poster: string };
  ugcSocialCollage?: string[];
  nicheIcons: Record<string, string>;
  aboutPhotos: string[];
  brandVideo: string;
  brandVideoEmbedUrl: string;
  toolLogos: Record<string, string>;
  videoStickers: Record<string, string>;
  orbitMedia: OrbitMedia[];
  ugcPortfolio: UgcPortfolioItem[];
  arsenal: {
    languages: LanguageItem[];
    tools: ToolItem[];
    skills: SkillItem[];
  };
  person: {
    name: string;
    location: string;
    socialProfiles: {
      linkedin: string;
      instagram: string;
    };
  };
  seo?: Partial<Record<SeoPageKey, SeoPageValue>>;
};

export function localize(value: LocalizedText | string | null | undefined, lang: Locale): string {
  if (typeof value === 'string') return value;
  if (!value) return '';
  return value[lang] ?? value.es ?? '';
}

function normalizeSeoText(value: string | null | undefined): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim() : '';
}

export function resolveSeoText(
  value: Partial<LocalizedText> | null | undefined,
  lang: Locale,
  fallback: string,
): string {
  const requested = normalizeSeoText(value?.[lang]);
  if (requested) return requested;

  const spanish = normalizeSeoText(value?.es);
  if (spanish) return spanish;

  return normalizeSeoText(fallback);
}

export function getPageSeo(
  site: Partial<SiteData> | null | undefined,
  page: SeoPageKey,
  lang: Locale,
  fallback: SeoPageValue,
): ResolvedSeoPageValue {
  const pageSeo = site?.seo?.[page];
  const fallbackTitle = resolveSeoText(fallback.title, lang, '');
  const fallbackDescription = resolveSeoText(fallback.description, lang, '');

  return {
    title: resolveSeoText(pageSeo?.title, lang, fallbackTitle),
    description: resolveSeoText(pageSeo?.description, lang, fallbackDescription),
  };
}

export const publicLanguagePickerFallback: Locale[] = ['es', 'en', 'fr'];

export function getPublicLanguagePicker(site: Partial<SiteData> | null | undefined): Locale[] {
  if (!Array.isArray(site?.publicLanguagePicker)) {
    return [...publicLanguagePickerFallback];
  }

  const hasUnsupportedLocale = site.publicLanguagePicker.some((locale) => !siteLocales.includes(locale as Locale));
  const selectedLocales = new Set(
    site.publicLanguagePicker.filter((locale): locale is Locale => siteLocales.includes(locale as Locale)),
  );

  if (hasUnsupportedLocale || !selectedLocales.has('es') || selectedLocales.size === 0) {
    return [...publicLanguagePickerFallback];
  }

  return siteLocales.filter((locale) => selectedLocales.has(locale));
}

export const siteData = rawSiteData as SiteData;
