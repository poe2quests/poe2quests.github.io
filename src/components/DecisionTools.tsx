import { useState } from 'preact/hooks';
import type { Lang } from '../data/types';

interface Props {
  lang: Lang;
  mode?: 'both' | 'shark-fin' | 'ascendancy';
}

type DefenseArchetype = 'armour' | 'es' | 'hybrid-ar-ev' | 'evasion';

export default function DecisionTools({ lang, mode = 'both' }: Props) {
  // Shark Fin Advisor State
  const [defense, setDefense] = useState<DefenseArchetype>('hybrid-ar-ev');

  // 3rd Ascendancy Validator State
  const [trialType, setTrialType] = useState<'sekhemas' | 'chaos'>('sekhemas');
  const [keyLevel, setKeyLevel] = useState<number>(60);
  const [floorsOrRounds, setFloorsOrRounds] = useState<number>(3);

  const sharkRecommendation = (() => {
    if (defense === 'hybrid-ar-ev') {
      return {
        pick: "Rakiata's Lesson",
        reasonEn:
          'Your build scales both Armour and Evasion. Rakiata’s Lesson converts 15% of Armour into Elemental mitigation and adds 12% Evasion deflection.',
        reasonKo:
          '방어도와 회피를 함께 챙기는 하이브리드 빌드라면 방어도 15% 원소 피해 적용 + 회피 12% 편향을 주는 Rakiata’s Lesson 효율이 뛰어납니다.',
      };
    }
    return {
      pick: "Kaom's Lesson",
      reasonEn:
        "+30% Global Armour, Evasion, and Energy Shield scales pure ES, pure Armour, or pure Evasion cleanly with zero wasted stats.",
      reasonKo:
        '전역 방어도/회피/에너지 보호막 +30%를 주는 Kaom’s Lesson은 단일 방어 기제(순수 에쉴/방어도/회피) 빌드에서 낭비 없이 가장 강력합니다.',
    };
  })();

  const isKeyValid =
    trialType === 'sekhemas'
      ? keyLevel >= 60 && floorsOrRounds >= 3
      : keyLevel >= 75 && floorsOrRounds >= 10;

  return (
    <div class={`grid gap-5 ${mode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
      {(mode === 'both' || mode === 'shark-fin') && (
        <section class="poe-card rounded-2xl p-5 space-y-4">
          <div class="flex items-center justify-between gap-2 border-b border-[#33291f] pb-3">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#d4af37]">
                {lang === 'ko' ? '4막 영구 보상 선택기' : 'Act 4 Permanent Choice Advisor'}
              </span>
              <h3 class="text-lg font-bold text-[#ede5d8]">
                {lang === 'ko' ? "상어 지느러미: Kaom's vs Rakiata's" : "Shark Fin: Kaom's vs Rakiata's Lesson"}
              </h3>
            </div>
            <span class="rounded bg-amber-950/80 border border-amber-700/60 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
              {lang === 'ko' ? '변경 불가' : 'Irreversible'}
            </span>
          </div>

          <div class="space-y-2">
            <div class="text-xs text-[#9e9180]">
              {lang === 'ko' ? '내 빌드의 주 방어 기제를 선택하세요:' : 'Select your build’s main defense layer:'}
            </div>
            <div class="grid grid-cols-2 gap-2">
              {[
                { id: 'es', en: 'Energy Shield / Hybrid ES', ko: '에너지 보호막 (ES)' },
                { id: 'armour', en: 'Pure Armour', ko: '순수 방어도' },
                { id: 'hybrid-ar-ev', en: 'Armour + Evasion', ko: '방어도 + 회피' },
                { id: 'evasion', en: 'Pure Evasion', ko: '순수 회피' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDefense(opt.id as DefenseArchetype)}
                  class={`poe-btn rounded-lg border px-3 py-2 text-xs font-medium text-left ${
                    defense === opt.id
                      ? 'border-[#d4af37] bg-[#241d15] text-[#f0d479]'
                      : 'border-[#33291f] bg-[#0b0a09] text-[#c5b9a8] hover:border-[#6b5228]'
                  }`}
                >
                  {lang === 'ko' ? opt.ko : opt.en}
                </button>
              ))}
            </div>
          </div>

          <div class="rounded-xl border border-emerald-700/50 bg-emerald-950/25 p-4 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-emerald-300">
              {lang === 'ko' ? '추천 영구 보상' : 'Recommended Pick'}: {sharkRecommendation.pick}
            </div>
            <p class="text-xs sm:text-sm text-[#d4c8b8] leading-relaxed">
              {lang === 'ko' ? sharkRecommendation.reasonKo : sharkRecommendation.reasonEn}
            </p>
          </div>
        </section>
      )}

      {(mode === 'both' || mode === 'ascendancy') && (
        <section class="poe-card rounded-2xl p-5 space-y-4">
          <div class="flex items-center justify-between gap-2 border-b border-[#33291f] pb-3">
            <div>
              <span class="text-[11px] font-bold uppercase tracking-wider text-[#d4af37]">
                {lang === 'ko' ? '3차 전직 입장권 검증기' : '3rd Ascendancy Key Checker'}
              </span>
              <h3 class="text-lg font-bold text-[#ede5d8]">
                {lang === 'ko' ? '전직 포인트 (5~6pt) 지급 여부 확인' : 'Will This Key Grant Points 5 & 6?'}
              </h3>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setTrialType('sekhemas');
                setKeyLevel(60);
                setFloorsOrRounds(3);
              }}
              class={`poe-btn rounded-lg border px-3 py-2 text-xs font-semibold ${
                trialType === 'sekhemas'
                  ? 'border-[#d4af37] bg-[#241d15] text-[#f0d479]'
                  : 'border-[#33291f] bg-[#0b0a09] text-[#c5b9a8]'
              }`}
            >
              {lang === 'ko' ? '시련의 사원 (Djinn Barya)' : 'Sekhemas (Djinn Barya)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTrialType('chaos');
                setKeyLevel(75);
                setFloorsOrRounds(10);
              }}
              class={`poe-btn rounded-lg border px-3 py-2 text-xs font-semibold ${
                trialType === 'chaos'
                  ? 'border-[#d4af37] bg-[#241d15] text-[#f0d479]'
                  : 'border-[#33291f] bg-[#0b0a09] text-[#c5b9a8]'
              }`}
            >
              {lang === 'ko' ? '혼돈의 시련 (Ultimatum)' : 'Chaos (Ultimatum)'}
            </button>
          </div>

          <div class="grid grid-cols-2 gap-3 text-xs">
            <label class="space-y-1">
              <span class="text-[#9e9180] block">
                {lang === 'ko' ? `입장권 레벨: Lv.${keyLevel}` : `Key Area Level: Lv.${keyLevel}`}
              </span>
              <input
                type="range"
                min={45}
                max={82}
                value={keyLevel}
                onInput={(e) => setKeyLevel(Number((e.target as HTMLInputElement).value))}
                class="w-full accent-[#d4af37]"
              />
            </label>
            <label class="space-y-1">
              <span class="text-[#9e9180] block">
                {trialType === 'sekhemas'
                  ? lang === 'ko'
                    ? `층수: ${floorsOrRounds}층`
                    : `Floors: ${floorsOrRounds}`
                  : lang === 'ko'
                    ? `라운드: ${floorsOrRounds}라운드`
                    : `Rounds: ${floorsOrRounds}`}
              </span>
              <input
                type="range"
                min={trialType === 'sekhemas' ? 1 : 4}
                max={trialType === 'sekhemas' ? 4 : 10}
                value={floorsOrRounds}
                onInput={(e) => setFloorsOrRounds(Number((e.target as HTMLInputElement).value))}
                class="w-full accent-[#d4af37]"
              />
            </label>
          </div>

          <div
            class={`rounded-xl border p-3.5 text-xs sm:text-sm ${
              isKeyValid
                ? 'border-emerald-700/60 bg-emerald-950/30 text-emerald-200'
                : 'border-[#9b1c1c]/70 bg-[#2a0f0f]/50 text-red-200'
            }`}
          >
            {isKeyValid ? (
              <span>
                {lang === 'ko'
                  ? '✓ 조건 충족! 입장 전 아이템 하단 초록색 문구("Will grant Ascendancy Points")만 최종 확인하세요.'
                  : '✓ Valid for Points 5 & 6! Still verify the green text "Will grant Ascendancy Points" on hover before starting.'}
              </span>
            ) : (
              <span>
                {trialType === 'sekhemas'
                  ? lang === 'ko'
                    ? '✕ 포인트 미지급: 시련의 사원은 Lv.60 이상 + 3층 이상 진 바랴가 필요합니다.'
                    : '✕ No Points: Trial of the Sekhemas requires a Lv.60+ Djinn Barya with 3+ Floors.'
                  : lang === 'ko'
                    ? '✕ 포인트 미지급: 혼돈의 시련은 Lv.75 이상 + 10라운드 울티메텀이 필요합니다.'
                    : '✕ No Points: Trial of Chaos requires a Lv.75+ Inscribed Ultimatum with 10 Rounds.'}
              </span>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
