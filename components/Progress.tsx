"use client";

// 全5ステップの進捗バー。現在地を色と番号の両方で示す（色だけに頼らない）。
const LABELS = ["書き出す", "力に言い換える", "経験を選ぶ", "使い道を整理", "確認する"];

export function Progress({ step }: { step: number }) {
  // step は 1..5 を想定
  const total = LABELS.length;
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-sm text-subink">
        <span>
          ステップ {step} / {total}
        </span>
        <span className="font-medium text-green-deep">{LABELS[step - 1]}</span>
      </div>
      <div className="flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step}>
        {LABELS.map((label, i) => {
          const n = i + 1;
          const done = n <= step;
          return (
            <div key={label} className="flex-1">
              <div
                className={`h-2 rounded-full ${done ? "bg-green" : "bg-line"}`}
                title={`ステップ${n}：${label}`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
