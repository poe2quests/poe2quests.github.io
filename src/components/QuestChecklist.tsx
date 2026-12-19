import { useEffect, useMemo, useState } from 'preact/hooks';
import type { GuideEntry, Lang } from '../data/types';
import { ACT_ORDER } from '../data/guides';

interface Props {
  guides: GuideEntry[];
  lang: Lang;
}

const STORAGE_KEY = 'poe2_1_0_checklist_v1';

type FilterTab = 'all' | 'permanent' | 'act1' | 'act2' | 'act3' | 'act4' | 'act5' | 'act6' | 'endgame';

const KEY_UNLOCKS: { slug: string; en: string; ko: string }[] = [
  { slug: 'forged-in-blood', en: 'Reforging Bench', ko: '제련 작업대' },
  { slug: 'well-of-souls', en: 'Well of Souls', ko: '영혼의 우물' },
  { slug: 'ancient-beacons', en: "Atziri's Temple", ko: '아지리 사원' },
  { slug: 'shark-fin', en: 'Kaom / Rakiata', ko: '카옴/라키아타' },
  { slug: 'ichor-of-isolation', en: 'Spined Necro', ko: '네크로 병종' },
  { slug: 'third-ascendancy', en: '3rd Ascendancy', ko: '3차 전직 (5-6pt)' },
];

export default function QuestChecklist({ guides, lang }: Props) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [hideSkipSafe, setHideSkipSafe] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setChecked(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors in private browsing
    }
    setHydrated(true);
  }, []);

  const toggleItem = (slug: string) => {
    setChecked((prev) => {
      const next = { ...prev, [slug]: !prev[slug] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const toggleExpand = (slug: string) => {
    setExpanded((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  const resetAll = () => {
    setChecked({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const completedCount = useMemo(
    () => guides.filter((g) => checked[g.slug]).length,
    [guides, checked]
  );

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides
      .filter((g) => {
        if (hideSkipSafe && g.skipSafe) return false;
        if (activeTab === 'permanent' && !g.permanentBuff) return false;
        if (
          activeTab !== 'all' &&
          activeTab !== 'permanent' &&
          g.actKey !== activeTab
        ) {
          return false;
        }
        if (!q) return true;
        const loc = g[lang];
        const haystack = [
          loc.shortTitle,
          loc.title,
          loc.zone,
          loc.reward,
          loc.tldr,
          g.actLabelEn,
          g.actLabelKo,
          ...loc.searchKeywords,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .sort((a, b) => ACT_ORDER[a.actKey] - ACT_ORDER[b.actKey]);
  }, [guides, query, activeTab, hideSkipSafe, lang]);

  const progressPct = Math.round((completedCount / guides.length) * 100);

  const tabs: { id: FilterTab; label: string }[] =
    lang === 'ko'
      ? [
          { id: 'all', label: `전체 (${guides.length})` },
          { id: 'permanent', label: '영구 보상/해금만' },
          { id: 'act1', label: '1막' },
          { id: 'act2', label: '2막' },
          { id: 'act3', label: '3막' },
          { id: 'act4', label: '4막' },
          { id: 'act5', label: '5막' },
          { id: 'act6', label: '6막' },
          { id: 'endgame', label: '엔드게임/기타' },
        ]
      : [
          { id: 'all', label: `All (${guides.length})` },
          { id: 'permanent', label: 'Permanent Buffs' },
          { id: 'act1', label: 'Act 1' },
          { id: 'act2', label: 'Act 2' },
          { id: 'act3', label: 'Act 3' },
          { id: 'act4', label: 'Act 4' },
          { id: 'act5', label: 'Act 5' },
          { id: 'act6', label: 'Act 6' },
          { id: 'endgame', label: 'Endgame / Base' },
        ];

  return (
    <div class="space-y-5">
      {/* Progress & Permanent Unlock Tracker */}
      <div class="poe-card-gold rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="text-xs font-semibold uppercase tracking-wider text-[#d4af37]">
              {lang === 'ko' ? '개척자 진행도 (브라우저 자동 저장)' : 'Campaign Progress (Saved Locally)'}
            </div>
            <div class="flex items-baseline gap-2.5">
              <span class="text-2xl sm:text-3xl font-bold text-[#ede5d8]">
                {hydrated ? completedCount : 0} / {guides.length}
              </span>
              <span class="text-xs text-[#9e9180]">
                {lang === 'ko' ? '완료됨' : 'completed'} ({hydrated ? progressPct : 0}%)
              </span>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <input
              type="search"
              value={query}
              onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
              placeholder={
                lang === 'ko'
                  ? '퀘스트, 아이템, 지역 검색 (예: 상어, 피의 대야)...'
                  : 'Filter by quest, item, or zone (e.g., Shark Fin)...'
              }
              class="w-full sm:w-72 rounded-lg border border-[#33291f] bg-[#0b0a09] px-3.5 py-2 text-sm text-[#ede5d8] placeholder-[#6b5f52] focus:border-[#d4af37] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setViewMode((v) => (v === 'list' ? 'grid' : 'list'))}
              class="poe-btn rounded-lg border border-[#33291f] bg-[#141210] px-3 py-2 text-xs font-medium text-[#c5b9a8] hover:border-[#6b5228] hover:text-[#f0d479]"
            >
              {viewMode === 'list'
                ? lang === 'ko'
                  ? '카드 뷰'
                  : 'Grid View'
                : lang === 'ko'
                  ? '리스트 뷰'
                  : 'List View'}
            </button>
            <button
              type="button"
              onClick={() => setHideSkipSafe((v) => !v)}
              class={`poe-btn rounded-lg border px-3 py-2 text-xs font-medium ${
                hideSkipSafe
                  ? 'border-[#d4af37] bg-[#241d15] text-[#f0d479]'
                  : 'border-[#33291f] bg-[#141210] text-[#9e9180] hover:border-[#6b5228]'
              }`}
            >
              {lang === 'ko' ? '스킵 가능 숨기기' : 'Speedrun Mode'}
            </button>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetAll}
                class="poe-btn rounded-lg border border-[#33291f] bg-[#141210] px-3 py-2 text-xs font-medium text-[#9e9180] hover:border-[#9b1c1c] hover:text-[#fca5a5]"
              >
                {lang === 'ko' ? '초기화' : 'Reset'}
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div class="h-2 w-full overflow-hidden rounded-full bg-[#0b0a09] border border-[#33291f]">
          <div
            class="h-full bg-gradient-to-r from-[#9b7a24] to-[#f0d479] transition-all duration-300"
            style={{ width: `${hydrated ? progressPct : 0}%` }}
          />
        </div>

        {/* 6 Key Permanent Unlocks Status Strip */}
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
          {KEY_UNLOCKS.map((u) => {
            const done = Boolean(hydrated && checked[u.slug]);
            return (
              <button
                key={u.slug}
                type="button"
                onClick={() => toggleItem(u.slug)}
                class={`poe-btn flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors ${
                  done
                    ? 'border-emerald-600/70 bg-emerald-950/50 text-emerald-200'
                    : 'border-[#33291f] bg-[#0b0a09]/70 text-[#9e9180] hover:border-[#6b5228] hover:text-[#ede5d8]'
                }`}
              >
                <span
                  class={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    done ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : 'bg-[#33291f]'
                  }`}
                />
                <span class="truncate font-medium">{lang === 'ko' ? u.ko : u.en}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Pills */}
        <div class="flex flex-wrap gap-1.5 pt-1 border-t border-[#33291f]/70">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                class={`poe-btn rounded-md px-2.5 py-1 text-xs font-medium ${
                  isActive
                    ? 'bg-[#d4af37] text-[#0b0a09] font-semibold'
                    : 'bg-[#141210] text-[#c5b9a8] border border-[#33291f] hover:border-[#6b5228] hover:text-[#f0d479]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Checklist Cards */}
      {filteredGuides.length === 0 ? (
        <div class="poe-card rounded-xl p-8 text-center text-sm text-[#9e9180]">
          {lang === 'ko'
            ? '검색어와 일치하는 퀘스트 또는 아이템이 없습니다.'
            : 'No quests or items match your filter.'}
        </div>
      ) : (
        <div
          class={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 gap-3.5'
              : 'space-y-3'
          }
        >
          {filteredGuides.map((guide) => {
            const loc = guide[lang];
            const isDone = Boolean(hydrated && checked[guide.slug]);
            const isOpen = Boolean(expanded[guide.slug]);
            const href = lang === 'ko' ? `/kr/guides/${guide.slug}/` : `/guides/${guide.slug}/`;
            const actLabel = lang === 'ko' ? guide.actLabelKo : guide.actLabelEn;

            return (
              <div
                key={guide.slug}
                class={`poe-card poe-lift rounded-xl p-4 transition-all ${
                  isDone ? 'opacity-70 border-[#262018]' : 'hover:border-[#6b5228]'
                }`}
              >
                <div class="flex flex-col justify-between gap-3">
                  <div class="flex items-start gap-3.5 min-w-0">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isDone}
                      aria-label={loc.shortTitle}
                      onClick={() => toggleItem(guide.slug)}
                      class={`poe-btn mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                        isDone
                          ? 'border-[#d4af37] bg-[#d4af37] text-[#0b0a09]'
                          : 'border-[#6b5228] bg-[#0b0a09] hover:border-[#d4af37]'
                      }`}
                    >
                      {isDone && (
                        <svg class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                          <path
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          />
                        </svg>
                      )}
                    </button>

                    <div class="min-w-0 flex-1 space-y-1">
                      <div class="flex flex-wrap items-center gap-2">
                        <span class="rounded bg-[#241d15] border border-[#6b5228]/60 px-2 py-0.5 text-[11px] font-semibold text-[#f0d479]">
                          {actLabel}
                        </span>
                        {guide.permanentBuff && (
                          <span class="rounded bg-emerald-950/80 border border-emerald-700/60 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                            {lang === 'ko' ? '영구 보상/해금' : 'Permanent Buff'}
                          </span>
                        )}
                        {guide.skipSafe && (
                          <span class="rounded bg-zinc-800/80 border border-zinc-600/50 px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                            {lang === 'ko' ? '스킵 가능' : 'Safe to Skip'}
                          </span>
                        )}
                        <span class="text-xs text-[#9e9180] truncate">{loc.zone}</span>
                      </div>

                      <h3
                        class={`text-base sm:text-lg font-bold leading-snug ${
                          isDone ? 'line-through text-[#9e9180]' : 'text-[#ede5d8]'
                        }`}
                      >
                        <a href={href} class="hover:text-[#f0d479] transition-colors">
                          {loc.shortTitle}
                        </a>
                      </h3>

                      <p class="text-xs sm:text-sm text-[#b8ab9a]">
                        <span class="font-semibold text-[#d4af37]">
                          {lang === 'ko' ? '보상: ' : 'Reward: '}
                        </span>
                        {loc.reward}
                      </p>
                    </div>
                  </div>

                  {/* Action Row */}
                  <div class="flex flex-wrap items-center justify-between gap-2 pl-8">
                    <button
                      type="button"
                      onClick={() => toggleExpand(guide.slug)}
                      aria-expanded={isOpen}
                      class="poe-btn inline-flex items-center gap-1.5 rounded-lg border border-[#33291f] bg-[#0b0a09] px-3 py-1.5 text-xs font-medium text-[#c5b9a8] hover:border-[#6b5228] hover:text-[#f0d479]"
                    >
                      <span>
                        {isOpen
                          ? lang === 'ko'
                            ? '요약 접기'
                            : 'Hide Steps'
                          : lang === 'ko'
                            ? '10초 요약 보기'
                            : 'Quick Peek'}
                      </span>
                      <span aria-hidden="true">{isOpen ? '▲' : '▼'}</span>
                    </button>

                    <a
                      href={href}
                      class="poe-btn inline-flex items-center gap-1 rounded-lg border border-[#6b5228] bg-[#1a1510] px-3.5 py-1.5 text-xs font-semibold text-[#f0d479] hover:bg-[#d4af37] hover:text-[#0b0a09]"
                    >
                      <span>{lang === 'ko' ? '전체 공략' : 'Full Guide'}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>

                  {/* Inline Expandable Quick-Peek Drawer */}
                  {isOpen && (
                    <div class="ml-8 mt-1 rounded-lg border border-[#33291f] bg-[#0b0a09]/90 p-3.5 space-y-2.5 text-xs sm:text-sm">
                      <p class="text-[#ede5d8] leading-relaxed">{loc.tldr}</p>
                      <ol class="space-y-1.5 text-[#b8ab9a]">
                        {loc.steps.map((s, idx) => (
                          <li key={idx} class="flex items-start gap-2">
                            <span class="font-bold text-[#d4af37]">{idx + 1}.</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
