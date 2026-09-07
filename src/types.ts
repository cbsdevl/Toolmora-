export interface FAQItem {
  question: string;
  answer: string;
}

export interface ToolItem {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  category: string;
  path: string;
  icon: string;
  isPopular: boolean;
  faqs: FAQItem[];
  coverImage?: string;
  howItWorksSteps?: { step: number; title: string; desc: string }[];
  keyBenefits?: { title: string; desc: string }[];
  technicalSpecs?: { label: string; value: string }[];
  realWorldUseCases?: { scenario: string; benefit: string }[];
}

export interface CategoryItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string; // e.g. blue, green, orange
}

export interface BlogPostSection {
  heading: string;
  body: string;
  mediaUrl?: string;
  mediaCaption?: string;
  subsections?: { title: string; content: string }[];
  callout?: { type: "tip" | "warning" | "info"; text: string };
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole?: string;
  authorAvatar?: string;
  authorBio?: string;
  category: string;
  readTime: string;
  tags: string[];
  coverImage?: string;
  imageCaption?: string;
  keyTakeaways?: string[];
  sections?: BlogPostSection[];
  relatedTools?: string[];
}

export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  robotsTxt: string;
  sitemapXml: string;
}
