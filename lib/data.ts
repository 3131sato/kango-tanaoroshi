// アプリ内で使う静的コンテンツ（文言・選択肢）をまとめて管理する

export const SANKATSU_URL = "#"; // サンカツ＋の詳細ページURL（後から設定）
export const FREE_SHINDAN_URL = "https://sankatsu-diagnosis.vercel.app/";

// STEP1 の質問
export const STEP1_QUESTIONS = [
  {
    id: "q1",
    label: "今まで働いてきた場所・診療科・役割を教えてください",
    placeholder: "例）急性期病棟5年、外来2年。プリセプターとリーダー経験あり",
  },
  {
    id: "q2",
    label: "看護師として、よく任されていたことは何ですか？",
    placeholder: "例）新人指導、家族への説明、退院支援、急変時の対応",
  },
  {
    id: "q3",
    label: "患者さん・家族・後輩・学生から、よく相談されたことは何ですか？",
    placeholder: "例）新人看護師から人間関係や報告の仕方を相談されることが多かった",
  },
  {
    id: "q4",
    label: "自分自身が、しんどかったこと・悩んだことは何ですか？",
    placeholder: "例）新人時代の人間関係、夜勤と育児の両立、転職への迷い",
  },
  {
    id: "q5",
    label: "今なら少し話せそう、誰かに伝えられそうと思うテーマはありますか？",
    placeholder: "例）新人時代の乗り越え方、子育て中の働き方、プリセプターの悩み",
  },
] as const;

export type Step1Id = (typeof STEP1_QUESTIONS)[number]["id"];

// STEP2 の「業務 → 力」への言い換えカード
export const SKILL_CARDS = [
  { id: "observe", work: "患者さんの小さな変化に気づいていた", power: "状況を観察し、変化を見つける力" },
  { id: "listen", work: "患者さんや家族の話を聞いていた", power: "不安や気持ちを受け止める力" },
  { id: "explain", work: "難しい内容を説明していた", power: "専門的なことを分かりやすく伝える力" },
  { id: "teach", work: "後輩や学生を指導していた", power: "相手に合わせて教える力" },
  { id: "priority", work: "急変時に対応していた", power: "状況を見て優先順位を決める力" },
  { id: "connect", work: "多職種と連携していた", power: "立場の違う人をつなぐ力" },
  { id: "schedule", work: "忙しい勤務を回していた", power: "限られた時間で段取りを組む力" },
  { id: "words", work: "患者さんや家族へ声をかけていた", power: "相手の状態に合わせて言葉を選ぶ力" },
  { id: "shift", work: "夜勤や不規則勤務を続けてきた", power: "体調や生活を調整しながら働く力" },
  { id: "balance", work: "育児や介護と仕事を両立してきた", power: "制約の中で働き方を工夫する力" },
  { id: "career", work: "転職や休職、復職を経験した", power: "働き方に悩む人の気持ちを理解する力" },
] as const;

export type SkillId = (typeof SKILL_CARDS)[number]["id"];

// STEP4 の「届け方」選択肢
export const FORMAT_OPTIONS = [
  { id: "sns", label: "SNS投稿" },
  { id: "note", label: "note記事" },
  { id: "story", label: "体験談" },
  { id: "checklist", label: "チェックリスト" },
  { id: "free-consult", label: "無料相談" },
  { id: "paid-consult", label: "低価格の個別相談" },
  { id: "coconala", label: "ココナラ出品" },
  { id: "study-group", label: "少人数の勉強会" },
  { id: "course", label: "講座" },
  { id: "community", label: "コミュニティ" },
  { id: "unknown", label: "まだ分からない" },
] as const;

export type FormatId = (typeof FORMAT_OPTIONS)[number]["id"];

// 発信で反応を見るのに向いた届け方（結果Aの判定に使う）
export const SHARE_FORMAT_IDS: FormatId[] = ["sns", "note"];

// STEP5 のチェック項目
export const CHECK_ITEMS = [
  "この経験について、もう少し話してみたい",
  "当時の自分と同じことで悩む人が思い浮かぶ",
  "人から相談された、または聞かれたことがある",
  "経験する前と後で、自分なりに変わったことがある",
  "自分の成功だけではなく、失敗や迷いも話せる",
  "誰かを急いで変えるのではなく、考える材料を渡せそう",
  "今後も学びながら扱いたいテーマだと思う",
  "医療行為や診断ではなく、自分の経験として伝えられる",
  "患者さんや勤務先の個人情報を出さずに話せる",
  "まずは小さく発信して反応を見てみたい",
] as const;

export type CheckAnswer = "yes" | "somewhat" | "unknown";

export const CHECK_OPTIONS: { id: CheckAnswer; label: string }[] = [
  { id: "yes", label: "はい" },
  { id: "somewhat", label: "少し当てはまる" },
  { id: "unknown", label: "まだ分からない" },
];

// 結果パターン
export type ResultPattern = "A" | "B" | "C";

export const RESULT_TEXT: Record<
  ResultPattern,
  { title: string; body: string }
> = {
  A: {
    title: "A：小さく発信してみる",
    body: "この経験は、まず発信で反応を見てみるのが合いそうです。自分の体験、当時悩んでいたこと、今なら伝えたいことを一つの投稿にしてみましょう。",
  },
  B: {
    title: "B：人へ話してみる",
    body: "まだ商品を考えなくて大丈夫です。同じ悩みを持ちそうな人へ話を聞いたり、自分の体験を身近な人へ話したりして、どこに興味を持たれるか確かめてみましょう。",
  },
  C: {
    title: "C：もう一度経験を見直す",
    body: "無理に仕事へつなげる必要はありません。別の経験を選び直すか、時間を置いてもう一度棚卸ししてみましょう。",
  },
};

// STEP3・選べない人向けのヒント
export const STEP3_HINTS = [
  "人からよく聞かれること",
  "自分が長く悩んだこと",
  "当時、誰かに教えてほしかったこと",
  "経験する前と後で考え方が変わったこと",
  "今なら過去の自分へ伝えられること",
];

// 「次に何をするか」の案内
export const NEXT_ACTIONS = [
  {
    id: "post",
    title: "まずは1投稿書いてみる",
    guide: "当時の悩み、試したこと、今なら伝えたいことの順番で書いてみましょう。",
    steps: [
      "当時、何に悩んでいたか",
      "どんな気持ちだったか",
      "何を試したか",
      "今振り返って分かったこと",
      "同じことで悩む人へ伝えたいこと",
    ],
  },
  {
    id: "listen",
    title: "同じ悩みを持つ人へ話を聞く",
    guide: "売るためではなく、相手がどこに困っているかを知るために話を聞きます。",
    steps: [
      "今、一番困っていることは何ですか",
      "これまで何を試しましたか",
      "どこで止まっていますか",
      "どんな情報や助けがあれば進めそうですか",
    ],
  },
  {
    id: "note",
    title: "noteに体験をまとめる",
    guide: "成功体験だけでなく、迷ったことや失敗したことも含めて書いてみましょう。",
    steps: [
      "過去の自分の状況",
      "何に悩んでいたか",
      "うまくいかなかったこと",
      "変わるきっかけ",
      "今なら何を伝えるか",
    ],
  },
  {
    id: "consult",
    title: "小さな相談を試してみる",
    guide: "医療判断や診断ではなく、自分の経験をもとに話を聞く範囲から試してください。",
    note: "提供できる範囲や法律上の制限を確認し、看護師資格が必要な医療行為や個別の診断・治療判断は行わないでください。",
    steps: [],
  },
  {
    id: "save",
    title: "まだ決めずに、結果を保存する",
    guide: "今すぐ動かなくても大丈夫です。人と話したり、発信を見たりした後に、もう一度この結果を見直してください。",
    steps: [],
  },
] as const;
