"use client";

import { useState } from "react";
import {
  CHECK_ITEMS,
  FREE_SHINDAN_URL,
  NEXT_ACTIONS,
  SANKATSU_URL,
  SKILL_CARDS,
  STEP1_QUESTIONS,
} from "@/lib/data";
import { buildPlainText } from "@/lib/export";
import {
  buildExperienceOptions,
  buildFinalSentence,
  classifyEntry,
  formatLabel,
  resultText,
} from "@/lib/logic";
import { emptyEntry, type AppState } from "@/lib/types";
import { PrimaryButton, SecondaryButton, TextArea } from "./ui";

export function Result({
  state,
  update,
  onEditSelection,
  onReset,
}: {
  state: AppState;
  update: (patch: (prev: AppState) => Partial<AppState>) => void;
  onEditSelection: () => void;
  onReset: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const options = buildExperienceOptions(state);
  const chosen = state.selected
    .map((id) => options.find((o) => o.id === id))
    .filter(Boolean) as { id: string; body: string }[];

  const step1Filled = STEP1_QUESTIONS.map((q) => ({
    q,
    value: (state.step1[q.id] || "").trim(),
  })).filter((x) => x.value);

  const powers = state.skills
    .map((id) => SKILL_CARDS.find((c) => c.id === id))
    .filter(Boolean) as { power: string; work: string }[];
  const skillOther = (state.skillOther || "").trim();

  const sentence = state.finalSentenceEdited
    ? state.finalSentence
    : buildFinalSentence(state);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainText(state));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードが使えない場合はテキスト保存を案内
      alert("コピーできませんでした。「テキストで保存」をお試しください。");
    }
  };

  const handleDownload = () => {
    const blob = new Blob([buildPlainText(state)], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "看護師経験の棚卸し.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold text-ink">あなたの経験の使い道が見えてきました</h1>
      <p className="mt-2 text-sm text-subink">
        これは正解や能力の判定ではなく、今の段階で合いそうな一歩をまとめたものです。
      </p>

      {/* 経験・力のまとめ */}
      {step1Filled.length > 0 && (
        <Section title="これまで経験してきたこと">
          <ul className="space-y-1.5">
            {step1Filled.map((x) => (
              <li key={x.q.id} className="text-[15px] text-ink">
                ・{x.value}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {(powers.length > 0 || skillOther) && (
        <Section title="自分が持っている力">
          <div className="flex flex-wrap gap-2">
            {powers.map((p) => (
              <span
                key={p.power}
                className="rounded-full bg-green-soft px-3 py-1.5 text-sm text-green-deep"
              >
                {p.power}
              </span>
            ))}
            {skillOther && (
              <span className="rounded-full bg-green-soft px-3 py-1.5 text-sm text-green-deep">
                {skillOther}
              </span>
            )}
          </div>
        </Section>
      )}

      {/* 経験ごとの結果 */}
      {chosen.length > 0 && (
        <div className="mt-6 space-y-5">
          <h2 className="text-lg font-bold text-ink">人より少し話せそうなテーマ</h2>
          {chosen.map((opt, idx) => {
            const entry = state.entries[opt.id] ?? emptyEntry();
            const answered = entry.checks.some((c) => c !== null);
            const yes = entry.checks.filter((c) => c === "yes").length;
            const pattern = classifyEntry(entry);
            const rt = resultText(pattern);
            return (
              <div key={opt.id} className="rounded-xl2 border border-line bg-card p-5 shadow-soft">
                <p className="text-[15px] font-bold text-ink">
                  {idx + 1}. {opt.body}
                </p>
                <dl className="mt-3 space-y-2 text-[15px]">
                  <Row label="理解できそうな相手" value={entry.understand} />
                  <Row label="その人が抱えている悩み" value={entry.concern} />
                  <Row label="伝えられそうなこと" value={entry.convey} />
                  <Row
                    label="試してみたい届け方"
                    value={entry.formats.map(formatLabel).join("、")}
                  />
                </dl>

                {answered && (
                  <div className="mt-4 rounded-2xl bg-beige-soft/70 p-4">
                    <p className="text-sm text-subink">
                      チェック結果：はい {yes} / {CHECK_ITEMS.length}
                    </p>
                    <p className="mt-1 font-bold text-green-deep">{rt.title}</p>
                    <p className="mt-1 text-[15px] text-ink">{rt.body}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* まとめの一文（編集可能） */}
      <Section title="あなたのまとめ（編集できます）">
        <p className="mb-2 text-sm text-subink">
          言葉は自由に書き換えてください。しっくりくる表現に整えてOKです。
        </p>
        <TextArea
          label="まとめの一文"
          value={sentence}
          onChange={(v) => update(() => ({ finalSentence: v, finalSentenceEdited: true }))}
          rows={4}
        />
      </Section>

      {/* 操作ボタン */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <PrimaryButton onClick={handleCopy} full>
          {copied ? "コピーしました ✓" : "結果をコピーする"}
        </PrimaryButton>
        <SecondaryButton onClick={handleDownload} full>
          テキストで保存する
        </SecondaryButton>
        <SecondaryButton onClick={onEditSelection} full>
          選んだ経験を変更する
        </SecondaryButton>
        <SecondaryButton onClick={onReset} full tone="orange">
          最初からやり直す
        </SecondaryButton>
      </div>

      {/* 次に何をするか */}
      <div className="mt-10">
        <h2 className="text-lg font-bold text-ink">次に何をするかを選ぶ</h2>
        <p className="mt-1 text-sm text-subink">
          気になったものから、ひとつだけ試してみてください。
        </p>
        <div className="mt-4 space-y-4">
          {NEXT_ACTIONS.map((a) => (
            <details key={a.id} className="rounded-xl2 border border-line bg-card p-5 shadow-soft">
              <summary className="cursor-pointer list-none font-bold text-ink marker:hidden">
                <span className="text-green-deep">▸ </span>
                {a.title}
              </summary>
              <p className="mt-2 text-[15px] text-ink">{a.guide}</p>
              {a.steps.length > 0 && (
                <ol className="mt-3 space-y-1.5">
                  {a.steps.map((s, i) => (
                    <li key={i} className="flex gap-2 text-[15px] text-ink">
                      <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-green-soft text-xs font-bold text-green-deep">
                        {i + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              )}
              {"note" in a && a.note && (
                <p className="mt-3 rounded-xl border border-orange/40 bg-orange-soft/60 p-3 text-sm text-ink">
                  {a.note}
                </p>
              )}
            </details>
          ))}
        </div>
      </div>

      {/* サンカツ＋への案内 */}
      <div className="mt-10 rounded-xl2 border border-green/30 bg-green-soft/40 p-6">
        <h2 className="text-lg font-bold text-ink">
          経験は見つかったけれど、次の一歩を一人で決められない方へ
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink">
          棚卸しをすると、自分の中に材料があることは分かっても、“どれを使えばいいのか”“誰に届けるのか”“何から試すのか”で迷うことがあります。
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink">
          サンカツ＋では、経験の棚卸しだけで終わらず、自分に合うテーマを選び、無理なく動く時間を作り、発信や小さなサービスとして形にするところまで順番に進めます。
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink">
          一人で考えていると止まりそうな方、自分の場合は何から始めればいいか整理したい方は、詳細をご覧ください。
        </p>
        <div className="mt-5 space-y-3">
          <a
            href={SANKATSU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-full bg-green px-6 py-3.5 text-center text-base font-semibold text-white shadow-soft transition hover:bg-green-deep"
          >
            サンカツ＋の詳細を見る
          </a>
          <a
            href={FREE_SHINDAN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full rounded-full border border-line bg-card px-6 py-3 text-center text-base font-medium text-ink transition hover:bg-beige-soft"
          >
            まだ方向性が分からない方は無料診断へ
          </a>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6 rounded-xl2 border border-line bg-card p-5 shadow-soft">
      <h2 className="mb-3 text-base font-bold text-ink">{title}</h2>
      {children}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  if (!value.trim()) return null;
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-3">
      <dt className="flex-none text-sm font-semibold text-subink sm:w-40">{label}</dt>
      <dd className="text-ink">{value}</dd>
    </div>
  );
}
