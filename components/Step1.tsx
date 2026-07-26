"use client";

import { STEP1_QUESTIONS } from "@/lib/data";
import type { AppState } from "@/lib/types";
import { SkipHint, TextArea } from "./ui";

export function Step1({
  state,
  update,
}: {
  state: AppState;
  update: (patch: (prev: AppState) => Partial<AppState>) => void;
}) {
  const setAnswer = (id: string, value: string) =>
    update((prev) => ({ step1: { ...prev.step1, [id]: value } }));

  return (
    <div>
      <h2 className="text-xl font-bold text-ink">
        まずは、看護師として経験してきたことを書き出しましょう
      </h2>
      <p className="mt-2 text-subink">
        すべて埋める必要はありません。思い出せるところから書いてください。
      </p>

      <div className="mt-6 space-y-6">
        {STEP1_QUESTIONS.map((q, i) => (
          <div key={q.id}>
            <label htmlFor={q.id} className="block font-semibold text-ink">
              <span className="mr-1.5 text-green-deep">質問{i + 1}</span>
              {q.label}
            </label>
            <div className="mt-2">
              <TextArea
                id={q.id}
                label={q.label}
                value={state.step1[q.id] || ""}
                onChange={(v) => setAnswer(q.id, v)}
                placeholder={q.placeholder}
                rows={3}
              />
            </div>
            <SkipHint />
          </div>
        ))}
      </div>

      <p className="mt-6 text-xs text-subink">
        ※ 患者さんの氏名・勤務先・病名など、個人や施設が特定できる情報は書かないでください。
      </p>
    </div>
  );
}
