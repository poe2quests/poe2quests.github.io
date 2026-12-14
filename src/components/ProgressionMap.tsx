import { useState } from 'preact/hooks';
import type { GuideEntry, Lang } from '../data/types';

interface Props {
  guides: GuideEntry[];
  lang: Lang;
}

const VARRIC_SLUGS = ['forged-in-blood', 'blood-basin', 'gnawing-alcove', 'ichor-of-isolation'] as const;
const UNLOCK_SLUGS = [
  'forged-in-blood',
  'well-of-souls',
  'ancient-beacons',
  'shark-fin',
  'ichor-of-isolation',
  'third-ascendancy',
] as const;

export default function ProgressionMap({ guides, lang }: Props) {
  const [mode, setMode] = useState<'varric' | 'unlocks'>('varric');
  const [selectedSlug, setSelectedSlug] = useState<string>('forged-in-blood');

  const activeSlugs = mode === 'varric' ? VARRIC_SLUGS : UNLOCK_SLUGS;
  const activeGuide =
    guides.find((g) => g.slug === selectedSlug) ||
    guides.find((g) => g.slug === activeSlugs[0]) ||
    guides[0];

  const loc = activeGuide[lang];
  const guideHref = lang === 'ko' ? `/kr/guides/${activeGuide.slug}/` : `/guides/${activeGuide.slug}/`;

  const switchMode = (next: 'varric' | 'unlocks') => {
    setMode(next);
    setSelectedSlug(next === 'varric' ? VARRIC_SLUGS[0] : UNLOCK_SLUGS[1]);
  };

  return (
    <section
      aria-labelledby="progression-map-heading"
      class="poe-card-gold rounded-2xl p-5 sm:p-6 space-y-5"
    >
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#33291f] pb-4">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-widest text-[#d4af37]">
            {lang === 'ko' ? '인터랙티브 퀘스트 흐름도' : 'Interactive Quest Flow'}
          </span>
          <h2 id="progression-map-heading" class="text-xl sm:text-2xl font-bold text-[#ede5d8] mt-0.5">
            {lang === 'ko'
              ? '연계 퀘스트 & 영구 해금 맵'
              : 'Quest Chain & Permanent Unlock Map'}
          </h2>
        </div>

        <div class="inline-flex rounded-lg border border-[#33291f] bg-[#0b0a09] p-1">
          <button
            type="button"
            onClick={() => switchMode('varric')}
            class={`poe-btn rounded-md px-3 py-1.5 text-xs font-semibold ${
              mode === 'varric'
                ? 'bg-[#d4af37] text-[#0b0a09]'
                : 'text-[#c5b9a8] hover:text-[#f0d479]'
            }`}
          >
            {lang === 'ko' ? '바릭 연퀘 (1~4막)' : 'Varric Chain (Act 1–4)'}
          </button>
          <button
            type="button"
            onClick={() => switchMode('unlocks')}
            class={`poe-btn rounded-md px-3 py-1.5 text-xs font-semibold ${
              mode === 'unlocks'
                ? 'bg-[#d4af37] text-[#0b0a09]'
                : 'text-[#c5b9a8] hover:text-[#f0d479]'
            }`}
          >
            {lang === 'ko' ? '6대 영구 해금 루트' : '6 Permanent Unlocks'}
          </button>
        </div>
      </div>

      {/* Visual Node Flow Diagram */}
      <div class="relative rounded-xl border border-[#33291f] bg-[#0b0a09]/90 p-4 sm:p-5 overflow-hidden">
        {/* Background pulsing SVG connector */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 120"
          class="hidden md:block absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-24 pointer-events-none opacity-65"
          preserveAspectRatio="none"
        >
          <line
            x1="60"
            y1="60"
            x2="740"
            y2="60"
            stroke="#33291f"
            stroke-width="2"
          />
          <line
            x1="60"
            y1="60"
            x2="740"
            y2="60"
            stroke={mode === 'varric' ? '#dc2626' : '#d4af37'}
            stroke-width="2"
            class="diagram-pulse"
          />
        </svg>

        <div
          class={`relative z-10 grid gap-3 ${
            mode === 'varric'
              ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4'
              : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'
          }`}
        >
          {activeSlugs.map((slug, idx) => {
            const g = guides.find((item) => item.slug === slug);
            if (!g) return null;
            const gLoc = g[lang];
            const isSelected = g.slug === activeGuide.slug;

            return (
              <button
                key={g.slug}
                type="button"
                onClick={() => setSelectedSlug(g.slug)}
                class={`poe-lift text-left rounded-xl border p-3.5 transition-all ${
                  isSelected
                    ? 'border-[#d4af37] bg-[#1f1912] shadow-[0_0_18px_rgba(212,175,55,0.16)]'
                    : 'border-[#33291f] bg-[#141210]/95 hover:border-[#6b5228]'
                }`}
              >
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <span class="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#d4af37]">
                    <span class="flex h-4 w-4 items-center justify-center rounded-full bg-[#241d15] border border-[#6b5228] text-[10px]">
                      {idx + 1}
                    </span>
                    {lang === 'ko' ? g.actLabelKo : g.actLabelEn}
                  </span>
                  {g.permanentBuff && (
                    <span class="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  )}
                </div>
                <div class="font-semibold text-sm text-[#ede5d8] leading-snug">
                  {gLoc.shortTitle}
                </div>
                <div class="mt-1 text-[11px] text-[#9e9180] truncate">{gLoc.reward}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Node Inspector */}
      <div class="rounded-xl border border-[#6b5228]/60 bg-[#141210] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="space-y-1.5 max-w-2xl">
          <div class="flex flex-wrap items-center gap-2">
            <span class="rounded bg-[#241d15] border border-[#6b5228] px-2 py-0.5 text-[11px] font-semibold text-[#f0d479]">
              {loc.zone}
            </span>
            <span
              class={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                activeGuide.permanentBuff
                  ? 'bg-emerald-950/90 border border-emerald-700/60 text-emerald-300'
                  : 'bg-zinc-900 border border-zinc-700 text-zinc-300'
              }`}
            >
              {loc.permanentBuffText}
            </span>
          </div>
          <h3 class="text-base sm:text-lg font-bold text-[#f0d479]">{loc.shortTitle}</h3>
          <p class="text-xs sm:text-sm text-[#c5b9a8] leading-relaxed">{loc.tldr}</p>
        </div>

        <div class="shrink-0">
          <a
            href={guideHref}
            class="poe-btn inline-flex items-center gap-2 rounded-lg bg-[#d4af37] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0b0a09] hover:bg-[#f0d479]"
          >
            <span>{lang === 'ko' ? '상세 공략 열기' : 'Open Full Guide'}</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
