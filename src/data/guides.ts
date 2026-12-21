import { GUIDES_PART_1 } from './guides-part1';
import { GUIDES_PART_2 } from './guides-part2';
import { GUIDES_PART_3 } from './guides-part3';
import type { GuideEntry } from './types';

export type { GuideCategory, GuideEntry, GuideFAQ, GuideLocalizedContent, GuideVideo, Lang } from './types';

export const GUIDES: GuideEntry[] = [...GUIDES_PART_1, ...GUIDES_PART_2, ...GUIDES_PART_3];

export function getGuideBySlug(slug: string): GuideEntry | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getRelatedGuides(guide: GuideEntry): GuideEntry[] {
  return guide.relatedSlugs
    .map((slug) => getGuideBySlug(slug))
    .filter((entry): entry is GuideEntry => Boolean(entry));
}

export const ACT_ORDER: Record<GuideEntry['actKey'], number> = {
  act1: 1,
  act2: 2,
  act3: 3,
  act4: 4,
  act5: 5,
  act6: 6,
  endgame: 7,
};
