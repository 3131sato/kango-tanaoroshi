"use client";

import { STEP3_HINTS } from "@/lib/data";
import { buildExperienceOptions } from "@/lib/logic";
import type { AppState } from "@/lib/types";
import { SelectableCard } from "./ui";

const MAX_SELECT = 3;

export function Step3({
  state,
  update,
}: {
  state: AppState;
  update: (patch: (prev: AppState) => Partial<AppState>) => void;
}) {
  const options = buildExperienceOptions(state);

  const toggle = (id: string) =>
    update((prev) => {
      if (prev.selected.includes(id)) {
        return { selected: prev.selected.filter((s) => s !== id) };
      }
      if (prev.selected.length >= MAX_SELECT) return {};
      return { selected: [...prev.selected, id] };
    });

  return (
    <div>
      <h2 className="text-xl font-bold text-ink">
        この中で、人より少し話せそうな経験はどれですか？
      </h2>
      <p className="mt-2 text-subink">
        専門家として完璧に説明できなくても大丈夫です。少し前の自分や、同じことで悩んでいる人へ話せそうなものを選んでください。
      </p>
      <p className="mt-2 text-sm font-medium text-green-deep">
        1〜3個選べます（現在 {state.selected.length} / {MAX_SELECT}）
      </p>

      {options.length === 0 ? (
        <div className="mt-6 rounded-xl2 border border-line bg-beige-soft/60 p-5 text-[15px] text-ink">
          まだ選べる経験がありません。前のステップに戻って、書き出しや力の選択を進めてみてください。少しでも大丈夫です。
        </div>
      ) : (
        <div className="mt-6 grid gap-3">
          {options.map((opt) => {
            const selected = state.selected.includes(opt.id);
            const disabled = !selected && state.selected.length >= MAX_SELECT;
            return (
              <SelectableCard
                key={opt.id}
                selected={selected}
                onToggle={() => toggle(opt.id)}
                disabled={disabled}
              >
                <span className="block text-xs font-semibold uppercase tracking-wide text-subink">
                  {opt.source === "step1" ? "書き出したこと" : "見つけた力"} ・ {opt.heading}
                </span>
                <span className="mt-1 block text-[15px] text-ink">{opt.body}</span>
              </SelectableCard>
            );
          })}
        </div>
      )}

      <div className="mt-6 rounded-xl2 border border-line bg-green-soft/40 p-5">
        <p className="font-semibold text-ink">選べないときのヒント</p>
        <ul className="mt-2 space-y-1.5 text-[15px] text-ink">
          {STEP3_HINTS.map((h) => (
            <li key={h} className="flex gap-2">
              <span aria-hidden className="text-green-deep">
                ・
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
