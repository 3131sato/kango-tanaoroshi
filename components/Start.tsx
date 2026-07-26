"use client";

import { PrimaryButton } from "./ui";

// 最初の画面
export function Start({ onStart }: { onStart: () => void }) {
  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-soft px-4 py-1.5 text-sm font-medium text-green-deep">
        看護師の経験の棚卸しワーク
      </div>

      <h1 className="text-2xl font-bold leading-snug text-ink sm:text-3xl">
        看護師経験を、
        <br className="sm:hidden" />
        仕事の種に変える棚卸し
      </h1>

      <p className="mt-5 text-ink">
        このアプリは、正解を出すためのものではありません。看護師として経験してきたことを振り返り、
        <span className="font-semibold text-green-deep">“誰の、どんな悩みに使えそうか”</span>
        を見つけるためのワークです。
      </p>

      <div className="mt-5 rounded-xl2 border border-line bg-beige-soft/70 p-5">
        <p className="text-[15px] text-ink">
          すごい実績や特別な資格がなくても大丈夫です。新人時代につらかったこと、夜勤と育児に悩んだこと、後輩指導で困ったことなども、誰かの役に立つ経験になります。
        </p>
      </div>

      <div className="mt-5 flex gap-3 rounded-xl2 border border-orange/40 bg-orange-soft/60 p-5">
        <span aria-hidden className="text-xl">
          ⚠️
        </span>
        <p className="text-[15px] text-ink">
          <span className="font-semibold text-orange-deep">入力前のお願い：</span>
          患者さんの氏名、勤務先、具体的な病名など、個人や施設を特定できる情報は入力しないでください。
          入力内容はこの端末のブラウザ内だけに保存され、外部へ送信されることはありません。
        </p>
      </div>

      <div className="mt-8">
        <PrimaryButton onClick={onStart} full>
          棚卸しを始める
        </PrimaryButton>
      </div>

      <p className="mt-4 text-center text-xs text-subink">
        アカウント登録は不要です。途中で閉じても、同じ端末・ブラウザなら続きから再開できます。
      </p>
    </div>
  );
}
