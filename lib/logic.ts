import {
  FORMAT_OPTIONS,
  RESULT_TEXT,
  SHARE_FORMAT_IDS,
  SKILL_CARDS,
  STEP1_QUESTIONS,
  type FormatId,
  type ResultPattern,
} from "./data";
import type { AppState, ExperienceEntry, ExperienceOption } from "./types";

// STEP1入力・STEP2選択から、STEP3で選べる経験カードを組み立てる。
// 未入力・未選択のものは出さない（不自然に空カードを並べない）。
export function buildExperienceOptions(state: AppState): ExperienceOption[] {
  const options: ExperienceOption[] = [];

  for (const q of STEP1_QUESTIONS) {
    const value = (state.step1[q.id] || "").trim();
    if (value) {
      options.push({
        id: `s1-${q.id}`,
        source: "step1",
        heading: STEP1_CARD_HEADINGS[q.id],
        body: value,
      });
    }
  }

  for (const skillId of state.skills) {
    const card = SKILL_CARDS.find((c) => c.id === skillId);
    if (card) {
      options.push({
        id: `skill-${card.id}`,
        source: "step2",
        heading: card.power,
        body: card.work,
      });
    }
  }

  const other = (state.skillOther || "").trim();
  if (other) {
    options.push({
      id: "skill-other",
      source: "step2",
      heading: "自分で見つけた力・経験",
      body: other,
    });
  }

  return options;
}

// STEP3カードの短い見出し（本文はユーザーの入力そのもの）
const STEP1_CARD_HEADINGS: Record<string, string> = {
  q1: "働いてきた場所・役割",
  q2: "よく任されていたこと",
  q3: "よく相談されたこと",
  q4: "しんどかった・悩んだこと",
  q5: "今なら話せそうなテーマ",
};

export function formatLabel(id: FormatId): string {
  return FORMAT_OPTIONS.find((f) => f.id === id)?.label ?? id;
}

// STEP5の回答から結果パターンを判定する。
// A：はい6個以上 かつ SNS投稿/note記事を選択
// B：はい3〜5個、または「まだ分からない」が多い
// C：はい2個以下
export function classifyEntry(entry: ExperienceEntry): ResultPattern {
  const yes = entry.checks.filter((c) => c === "yes").length;
  const unknown = entry.checks.filter((c) => c === "unknown").length;
  const hasShareFormat = entry.formats.some((f) => SHARE_FORMAT_IDS.includes(f));

  if (yes <= 2) return "C";
  if (yes >= 6 && hasShareFormat) return "A";
  // はい3〜5個、または未回答/「まだ分からない」が多いケースは「人へ話してみる」
  if (yes >= 3 || unknown >= 4) return "B";
  return "B";
}

export function resultText(pattern: ResultPattern) {
  return RESULT_TEXT[pattern];
}

// 最終まとめ一文の自動生成
// 「私は、【経験】を活かして、【誰】に、【伝えられそうなこと】を、まずは【届け方】で届けてみます。」
export function buildFinalSentence(state: AppState): string {
  const firstId = state.selected[0];
  if (!firstId) return "";
  const entry = state.entries[firstId];
  if (!entry) return "";

  const experience = entry.concern.trim() || "看護師としての経験";
  const who = entry.understand.trim() || "同じことで悩む人";
  const what = entry.convey.trim() || "自分の経験から伝えられること";
  const format = entry.formats[0] ? formatLabel(entry.formats[0]) : "できそうな方法";

  return `私は、${experience}を活かして、${who}に、${what}を、まずは${format}で届けてみます。`;
}
