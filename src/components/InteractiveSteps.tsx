import { useEffect, useState } from 'preact/hooks';
import type { Lang } from '../data/types';

interface Props {
  slug: string;
  steps: string[];
  lang: Lang;
}

const CHECKLIST_KEY = 'poe2_1_0_checklist_v1';

export default function InteractiveSteps({ slug, steps, lang }: Props) {
  const stepStorageKey = `poe2_steps_${slug}`;
  const [doneSteps, setDoneSteps] = useState<Record<number, boolean>>({});
  const [questDone, setQuestDone] = useState(false);

  useEffect(() => {
    try {
      const savedSteps = localStorage.getItem(stepStorageKey);
      if (savedSteps) setDoneSteps(JSON.parse(savedSteps));

      const savedChecklist = localStorage.getItem(CHECKLIST_KEY);
      if (savedChecklist) {
        const parsed = JSON.parse(savedChecklist);
        setQuestDone(Boolean(parsed[slug]));
      }
    } catch {
      // Ignore storage errors
    }
  }, [slug, stepStorageKey]);

  const toggleStep = (idx: number) => {
    setDoneSteps((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        localStorage.setItem(stepStorageKey, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const toggleQuestComplete = () => {
    const nextVal = !questDone;
    setQuestDone(nextVal);
    try {
      const raw = localStorage.getItem(CHECKLIST_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      parsed[slug] = nextVal;
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(parsed));
    } catch {
      // Ignore
    }
  };

  const completedCount = steps.filter((_, i) => doneSteps[i]).length;

  return (
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs text-[#9e9180]">
          {lang === 'ko'
            ? `진행 체크: ${completedCount} / ${steps.length} 단계 완료`
            : `Interactive Progress: ${completedCount} / ${steps.length} steps checked`}
        </span>

        <button
          type="button"
          onClick={toggleQuestComplete}
          class={`poe-btn rounded-lg border px-3 py-1.5 text-xs font-semibold ${
            questDone
              ? 'border-emerald-600/80 bg-emerald-950/70 text-emerald-300'
              : 'border-[#6b5228] bg-[#1a1510] text-[#f0d479] hover:bg-[#d4af37] hover:text-[#0b0a09]'
          }`}
        >
          {questDone
            ? lang === 'ko'
              ? '✓ 체크리스트에 완료 저장됨'
              : '✓ Marked Complete on Checklist'
            : lang === 'ko'
              ? '이 퀘스트 완료 체크하기'
              : 'Mark Quest Complete'}
        </button>
      </div>

      <ol class="space-y-3">
        {steps.map((step, idx) => {
          const isChecked = Boolean(doneSteps[idx]);
          return (
            <li key={idx}>
              <button
                type="button"
                onClick={() => toggleStep(idx)}
                class={`poe-lift w-full text-left flex items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                  isChecked
                    ? 'border-emerald-800/50 bg-emerald-950/20 text-[#9e9180]'
                    : 'border-[#33291f] bg-[#0b0a09]/70 text-[#d4c8b8] hover:border-[#6b5228]'
                }`}
              >
                <span
                  class={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                    isChecked
                      ? 'border-emerald-500 bg-emerald-500 text-[#0b0a09]'
                      : 'border-[#6b5228] bg-[#1a1510] text-[#f0d479]'
                  }`}
                >
                  {isChecked ? '✓' : idx + 1}
                </span>
                <span class={`text-sm sm:text-base leading-relaxed ${isChecked ? 'line-through' : ''}`}>
                  {step}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
