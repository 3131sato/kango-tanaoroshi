"use client";

import { FORMAT_OPTIONS, type FormatId } from "@/lib/data";
import { buildExperienceOptions } from "@/lib/logic";
import { emptyEntry, type AppState, type ExperienceEntry } from "@/lib/types";
import { TextArea } from "./ui";

export function Step4({
  state,
  update,
}: {
  state: AppState;
  update: (patch: (prev: AppState) => Partial<AppState>) => void;
}) {
  const options = buildExperienceOptions(state);
  const chosen = state.selected
    .map((id) => options.find((o) => o.id === id))
    .filter(Boolean) as { id: string; heading: string; body: string }[];

  const setField = (id: string, field: keyof ExperienceEntry, value: unknown) =>
    update((prev) => {
      const entry = prev.entries[id] ?? emptyEntry();
      return { entries: { ...prev.entries, [id]: { ...entry, [field]: value } } };
    });

  const toggleFormat = (id: string, fmt: FormatId) =>
    update((prev) => {
      const entry = prev.entries[id] ?? emptyEntry();
      const formats = entry.formats.includes(fmt)
        ? entry.formats.filter((f) => f !== fmt)
        : [...entry.formats, fmt];
      return { entries: { ...prev.entries, [id]: { ...entry, formats } } };
    });

  if (chosen.length === 0) {
    return (
      <BackNotice message="整理する経験がまだ選ばれていません。前のステップ（STEP3）に戻って、話せそうな経験を選んでください。" />
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-ink">「誰の・何に使えるか」を整理する</h2>
      <p className="mt-2 text-subink">
        選んだ経験ごとに、下の4つを埋めてみましょう。うまく言葉にできない項目は、空のままでも構いません。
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

              <Field
                label="私は、どんなことで悩んだ・経験した？"
                lead="私は、"
                trail="で悩んだ経験があります"
                placeholder="例）夜勤と育児の両立"
                value={entry.concern}
                onChange={(v) => setField(opt.id, "concern", v)}
              />

              <Field
                label="その経験があるから、どんな人の気持ちが分かる？"
                lead="だから、"
                trail="で悩む人の気持ちが分かります"
                placeholder="例）夜勤を続けるか迷っている看護師ママ"
                value={entry.understand}
                onChange={(v) => setField(opt.id, "understand", v)}
              />

              <Field
                label="その人へ、何を伝えられそう？"
                lead="私が伝えられそうなのは、"
                trail="です"
                placeholder="例）勤務の見直し方や、家族との話し合い方、自分に合う働き方の考え方"
                value={entry.convey}
                onChange={(v) => setField(opt.id, "convey", v)}
              />

              <div className="mt-5">
                <p className="font-semibold text-ink">最初に届けるなら、どんな形が合いそう？</p>
                <p className="mt-1 text-sm text-subink">
                  商品を決める必要はありません。最初に試しやすそうな形を選んでください（複数選択できます）。
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FORMAT_OPTIONS.map((f) => {
                    const on = entry.formats.includes(f.id);
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => toggleFormat(opt.id, f.id)}
                        aria-pressed={on}
                        className={`rounded-full border-2 px-4 py-2 text-sm transition ${
                          on
                            ? "border-green bg-green text-white"
                            : "border-line bg-card text-ink hover:border-green/50"
                        }`}
                      >
                        {on ? "✓ " : ""}
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Field({
  label,
  lead,
  trail,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  lead: string;
  trail: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="mt-4">
      <p className="font-semibold text-ink">{label}</p>
      <p className="mt-1 text-sm text-subink">
        {lead}
        <span className="text-green-deep">〇〇</span>
        {trail}
      </p>
      <div className="mt-2">
        <TextArea label={label} value={value} onChange={onChange} placeholder={placeholder} rows={2} />
      </div>
    </div>
  );
}

function BackNotice({ message }: { message: string }) {
  return (
    <div className="rounded-xl2 border border-orange/40 bg-orange-soft/60 p-5 text-[15px] text-ink">
      {message}
    </div>
  );
}
