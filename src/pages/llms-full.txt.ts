import type { APIRoute } from 'astro';
import { GUIDES } from '../data/guides';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || 'https://poe2quests.github.io').replace(/\/$/, '');

  const sections = GUIDES.map((g) => {
    const en = g.en;
    const ko = g.ko;
    return `## ${en.title}
URL: ${base}/guides/${g.slug}/
Korean URL: ${base}/kr/guides/${g.slug}/
Act & Zone: ${en.zone}
Type: ${en.typeLabel}
Permanent Buff: ${en.permanentBuffText}
Reward: ${en.reward}

TL;DR: ${en.tldr}

Steps:
${en.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

FAQ:
${en.faqs.map((f) => `- Q: ${f.q}\n  A: ${f.a}`).join('\n')}

### ${ko.title}
- 위치: ${ko.zone}
- 영구 보상: ${ko.permanentBuffText}
- 보상: ${ko.reward}
- 요약: ${ko.tldr}

단계별 진행:
${ko.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

자주 묻는 질문:
${ko.faqs.map((f) => `- Q: ${f.q}\n  A: ${f.a}`).join('\n')}
`;
  });

  const body = `# PoE 2 1.0 Quest & Secret Atlas — Complete Reference
Last Verified: 2026-12-14 (Path of Exile 2 1.0)

${sections.join('\n---\n\n')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
