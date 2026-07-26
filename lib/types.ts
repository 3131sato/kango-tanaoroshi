import type { CheckAnswer, FormatId } from "./data";

// 選択した経験1つ分の入力（STEP4・STEP5）
export type ExperienceEntry = {
  concern: string; // 項目1：どんなことで悩んだ・経験した
  understand: string; // 項目2：どんな人の気持ちが分かる
  convey: string; // 項目3：何を伝えられそう
  formats: FormatId[]; // 項目4：最初に届けるなら
  checks: (CheckAnswer | null)[]; // STEP5：10項目の回答
};

// STEP3 で選べるカードの元データ（STEP1入力・STEP2選択から生成）
export type ExperienceOption = {
  id: string; // 例）"s1-q4" / "skill-shift"
  source: "step1" | "step2";
  heading: string; // カードの見出し
  body: string; // カードの本文
};

// アプリ全体の状態（localStorageへ丸ごと保存する）
export type AppState = {
  noticeAgreed: boolean; // 開始画面の注意書きに同意したか
  step: number; // 0=開始, 1..5=各ステップ, 6=結果
  step1: Record<string, string>; // q1..q5
  skills: string[]; // STEP2で選んだ力のid
  skillOther: string; // STEP2「その他」
  selected: string[]; // STEP3で選んだ経験のid（1〜3個）
  entries: Record<string, ExperienceEntry>; // 経験idごとのSTEP4/5入力
  finalSentence: string; // 最終結果のまとめ一文（編集可能）
  finalSentenceEdited: boolean; // ユーザーが自分で編集したか
};

export const emptyEntry = (): ExperienceEntry => ({
  concern: "",
  understand: "",
  convey: "",
  formats: [],
  checks: Array(10).fill(null),
});
