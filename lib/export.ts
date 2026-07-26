import { CHECK_ITEMS, SKILL_CARDS, STEP1_QUESTIONS } from "./data";
import {
  buildExperienceOptions,
  buildFinalSentence,
  classifyEntry,
  formatLabel,
  resultText,
} from "./logic";
import { emptyEntry, type AppState } from "./types";

// 結果をコピー・ダウンロード用のプレーンテキストに整形する。
// 入力していない項目は出さない（不自然に空欄を並べない）。
export function buildPlainText(state: AppState): string {
  const lines: string[] = [];
  const push = (s = "") => lines.push(s);

  push("■ 看護師経験の棚卸し 結果");
  push("");

  // これまで経験してきたこと（STEP1）
  const step1Lines = STEP1_QUESTIONS.map((q) => {
    const v = (state.step1[q.id] || "").trim();
    return v ? `・${v}` : "";
  }).filter(Boolean);
  if (step1Lines.length) {
    push("【これまで経験してきたこと】");
    step1Lines.forEach(push);
    push("");
  }

  // 自分が持っている力（STEP2）
  const powers = state.skills
    .map((id) => SKILL_CARDS.find((c) => c.id === id)?.power)
    .filter(Boolean) as string[];
  const other = (state.skillOther || "").trim();
  if (other) powers.push(other);
  if (powers.length) {
    push("【自分が持っている力】");
    powers.forEach((p) => push(`・${p}`));
    push("");
  }

  // 選んだ経験ごと
  const options = buildExperienceOptions(state);
  const chosen = state.selected
    .map((id) => options.find((o) => o.id === id))
    .filter(Boolean) as { id: string; body: string }[];

  chosen.forEach((opt, idx) => {
    const entry = state.entries[opt.id] ?? emptyEntry();
    push(`【話せそうな経験 ${idx + 1}】${opt.body}`);
    if (entry.understand.trim()) push(`　理解できそうな相手：${entry.understand.trim()}`);
    if (entry.concern.trim()) push(`　その人が抱えている悩み：${entry.concern.trim()}`);
    if (entry.convey.trim()) push(`　伝えられそうなこと：${entry.convey.trim()}`);
    if (entry.formats.length)
      push(`　試してみたい届け方：${entry.formats.map(formatLabel).join("、")}`);

    const answered = entry.checks.some((c) => c !== null);
    if (answered) {
      const yes = entry.checks.filter((c) => c === "yes").length;
      const pattern = classifyEntry(entry);
      push(`　チェック結果：はい ${yes} / ${CHECK_ITEMS.length}`);
      push(`　次におすすめする一歩：${resultText(pattern).title}`);
    }
    push("");
  });

  // まとめの一文
  const sentence = state.finalSentenceEdited
    ? state.finalSentence
    : buildFinalSentence(state);
  if (sentence.trim()) {
    push("【まとめ】");
    push(sentence.trim());
    push("");
  }

  push("※ この結果は正解や能力の判定ではなく、今の段階で合いそうな一歩を示すものです。");

  return lines.join("\n");
}
