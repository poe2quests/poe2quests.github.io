import type { APIRoute } from 'astro';
import { GUIDES } from '../data/guides';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || 'https://poe2quests.github.io').replace(/\/$/, '');

  const enLines = GUIDES.map((g) => {
    const loc = g.en;
    return `- [${loc.shortTitle}](${base}/guides/${g.slug}/): ${loc.zone} | Permanent Buff: ${g.permanentBuff ? 'Yes' : 'No'} | Reward: ${loc.reward}`;
  });

  const koLines = GUIDES.map((g) => {
    const loc = g.ko;
    return `- [${loc.shortTitle}](${base}/kr/guides/${g.slug}/): ${loc.zone} | 영구 보상: ${g.permanentBuff ? '예' : '아니오'} | 보상: ${loc.reward}`;
  });

  const body = `# PoE 2 1.0 Quest & Secret Atlas

> Bilingual (English & Korean) quick-reference guide for Path of Exile 2 (1.0) hidden quest items, puzzle switches, permanent stat buffs, and endgame unlocks. Updated Dec 19, 2026 against poe2db, Mobalytics, Reddit, and Inven.

- Full English & Korean markdown dump: [llms-full.txt](${base}/llms-full.txt)
- English Checklist: [Home](${base}/)
- Korean Checklist: [한국어 홈](${base}/kr/)

## English Guides (${GUIDES.length})

${enLines.join('\n')}

## Korean Guides (${GUIDES.length})

${koLines.join('\n')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
