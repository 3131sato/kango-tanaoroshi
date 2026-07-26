"use client";

import { SKILL_CARDS } from "@/lib/data";
import type { AppState } from "@/lib/types";
import { SelectableCard, TextArea } from "./ui";

export function Step2({
  state,
  update,
}: {
  state: AppState;
  update: (patch: (prev: AppState) => Partial<AppState>) => void;
}) {
  const toggle = (id: string) =>
    update((prev) => ({
      skills: prev.skills.includes(id)
        ? prev.skills.filter((s) => s !== id)
        : [...prev.skills, id],
    }));

  return (
    <div>
      <h2 className="text-xl font-bold text-ink">
        当たり前にしてきたことを、“力”として見直してみましょう
      </h2>
      <p className="mt-2 text-subink">
        病院の中では普通に見える業務も、外から見ると価値になることがあります。当てはまるものを選んでください（複数選択できます）。
      </p>

      <div className="mt-6 grid gap-3">
        {SKILL_CARDS.map((card) => (
          <SelectableCard
            key={card.id}
            selected={state.skills.includes(card.id)}
            onToggle={() => toggle(card.id)}
          >
            <span className="block text-[15px] text-ink">{card.work}</span>
            <span className="mt-1 block text-sm font-semibold text-green-deep">
              → {card.power}
            </span>
          </SelectableCard>
        ))}
      </div>

      <div className="mt-6">
        <label htmlFor="skill-other" className="block font-semibold text-ink">
          その他（自由入力）
        </label>
        <p className="mt-1 text-sm text-subink">
          上に当てはまらない、自分で気づいた力や経験があれば書いてください。
        </p>
        <div className="mt-2">
          <TextArea
            id="skill-other"
            label="その他の力・経験"
            value={state.skillOther}
            onChange={(v) => update(() => ({ skillOther: v }))}
            placeholder="例）患者さんの家族の相談に乗ることが多く、話を整理して次の行動を一緒に考えていた"
            rows={2}
          />
        </div>
      </div>
    </div>
  );
}
