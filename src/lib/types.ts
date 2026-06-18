export type RobotsConfig = {
  noindex: boolean;
  nofollow: boolean;
  noarchive: boolean;
};

export type OpenGraphConfig = {
  title: string;
  description: string;
  imageUrl: string;
};

export type SeoFormData = {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  canonicalUrl: string;
  focusKeyword: string;
  robots: RobotsConfig;
  openGraph: OpenGraphConfig;
  jsonLdSchemas: unknown[];
};

export type SeoCheckStatus = "good" | "warning" | "bad";

export type SeoCheckItem = {
  id: string;
  label: string;
  status: SeoCheckStatus;
  message: string;
  points: number;
  maxPoints: number;
};

export type SeoAnalysisResult = {
  score: number;
  items: SeoCheckItem[];
};

export const DEFAULT_ROBOTS: RobotsConfig = {
  noindex: false,
  nofollow: false,
  noarchive: false,
};

export const DEFAULT_OPEN_GRAPH: OpenGraphConfig = {
  title: "",
  description: "",
  imageUrl: "",
};

export const DEFAULT_SEO_FORM: SeoFormData = {
  metaTitle: "",
  metaDescription: "",
  keywords: [],
  canonicalUrl: "",
  focusKeyword: "",
  robots: DEFAULT_ROBOTS,
  openGraph: DEFAULT_OPEN_GRAPH,
  jsonLdSchemas: [],
};

export type ProductFormData = {
  title: string;
  slug: string;
  price: string;
  description: string;
  images: string[];
};

export type RedirectFormData = {
  sourceUrl: string;
  targetUrl: string;
  permanent: boolean;
};
