export type Lang = 'en' | 'ko';

export type GuideCategory =
  | 'Hidden Quest'
  | 'Side Objective'
  | 'Unique Item'
  | 'Base Item'
  | 'Unlock';

export interface GuideFAQ {
  q: string;
  a: string;
}

export interface GuideLocalizedContent {
  title: string;
  shortTitle: string;
  metaDescription: string;
  zone: string;
  typeLabel: string;
  permanentBuffText: string;
  reward: string;
  tldr: string;
  steps: string[];
  pitfallTitle?: string;
  pitfallNote?: string;
  faqs: GuideFAQ[];
  searchKeywords: string[];
}

export interface GuideVideo {
  id: string;
  title: string;
  channel: string;
}

export interface GuideEntry {
  slug: string;
  actKey: 'act1' | 'act2' | 'act3' | 'act4' | 'act5' | 'act6' | 'endgame';
  actLabelEn: string;
  actLabelKo: string;
  category: GuideCategory;
  permanentBuff: boolean;
  skipSafe?: boolean;
  video?: GuideVideo;
  relatedSlugs: string[];
  en: GuideLocalizedContent;
  ko: GuideLocalizedContent;
}
