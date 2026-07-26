"use client";

import { CHECK_ITEMS, CHECK_OPTIONS, type CheckAnswer } from "@/lib/data";
import { buildExperienceOptions } from "@/lib/logic";
import { emptyEntry, type AppState } from "@/lib/types";

export function Step5({
  state,
  update,
}: {
  state: AppState;
  update: (patch: (prev: AppState) => Partial<AppState>) => void;
}) {
  const options = buildExperienceOptions(state);
  const chosen = state.selected
    .map((id) => options.find((o) => o.id === id))
    .filter(Boolean) as { id: string; body: string }[];

  const setCheck = (id: string, index: number, value: CheckAnswer) =>
    update((prev) => {
      const entry = prev.entries[id] ?? emptyEntry();
      const checks = [...entry.checks];
      checks[index] = value;
      return { entries: { ...prev.entries, [id]: { ...entry, checks } } };
    });

  if (chosen.length === 0) {
    return (
      <div className="rounded-xl2 border border-orange/40 bg-orange-soft/60 p-5 text-[15px] text-ink">
        確認する経験がまだ選ばれていません。STEP3に戻って経験を選んでください。
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-ink">
        この経験を、もう少し育ててみるか確認しましょう
      </h2>
      <p className="mt-2 text-subink">
        これは能力の判定ではありません。今の段階で、どんな進め方が合いそうかを見るための確認です。直感で選んでOKです。
      </p>

      <div className="mt-6 space-y-8">
        {chosen.map((opt, idx) => {
          const entry = state.entries[opt.id] ?? emptyEntry();
          return (
            <div key={opt.id} className="rounded-xl2 border border-line bg-card p-5 shadow-soft">
              <div className="mb-4 flex items-start gap-2 border-b border-line pb-3">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-green text-sm font-bold text-white">
                  {idx + 1}
                </span>
                <p className="text-[15px] font-semibold text-ink">{opt.body}</p>
              </div>

              <div className="space-y-4">
                {CHECK_ITEMS.map((item, i) => (
                  <div key={i}>
                    <p className="text-[15px] text-ink">
                      <span className="mr-1 font-semibold text-green-deep">{i + 1}.</span>
                      {item}
                    </p>
                    <div
                      className="mt-2 flex flex-wrap gap-2"
                      role="radiogroup"
                      aria-label={item}
                    >
                      {CHECK_OPTIONS.map((o) => {
                        const on = entry.checks[i] === o.id;
                        return (
                          <button
                            key={o.id}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            onClick={() => setCheck(opt.id, i, o.id)}
                            className={`rounded-full border-2 px-4 py-2 text-sm transition ${
                              on
                                ? "border-green bg-green text-white"
                                : "border-line bg-card text-ink hover:border-green/50"
                            }`}
                          >
                            {on ? "✓ " : ""}
                            {o.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
