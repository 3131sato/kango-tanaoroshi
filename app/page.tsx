"use client";

import { useEffect } from "react";
import { Progress } from "@/components/Progress";
import { Result } from "@/components/Result";
import { Start } from "@/components/Start";
import { Step1 } from "@/components/Step1";
import { Step2 } from "@/components/Step2";
import { Step3 } from "@/components/Step3";
import { Step4 } from "@/components/Step4";
import { Step5 } from "@/components/Step5";
import { SecondaryButton } from "@/components/ui";
import { usePersistentState } from "@/lib/storage";

const LAST_STEP = 5;
const RESULT_STEP = 6;

export default function Page() {
  const { state, update, reset, hydrated } = usePersistentState();

  // ステップが変わったら画面の先頭へ
  useEffect(() => {
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [state.step]);

  const goto = (step: number) => update(() => ({ step }));

  const handleReset = () => {
    if (window.confirm("入力した内容をすべて消して、最初からやり直しますか？")) {
      reset();
    }
  };

  // localStorageからの復元前は中身を出さない（表示のちらつき防止）
  if (!hydrated) {
    return (
      <main className="min-h-screen bg-base">
        <div className="mx-auto max-w-2xl px-4 py-16 text-center text-subink">読み込み中…</div>
      </main>
    );
  }

  const { step } = state;

  return (
    <main className="min-h-screen bg-base pb-20">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        {step === 0 && <Start onStart={() => goto(1)} />}

        {step >= 1 && step <= LAST_STEP && (
          <div>
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                onClick={handleReset}
                className="text-sm text-subink underline underline-offset-2 hover:text-orange-deep"
              >
                最初からやり直す
              </button>
            </div>

            <Progress step={step} />

            <div className="mt-2">
              {step === 1 && <Step1 state={state} update={update} />}
              {step === 2 && <Step2 state={state} update={update} />}
              {step === 3 && <Step3 state={state} update={update} />}
              {step === 4 && <Step4 state={state} update={update} />}
              {step === 5 && <Step5 state={state} update={update} />}
            </div>

            {/* 下部ナビ（未入力でも次へ進める） */}
            <div className="mt-10 flex items-center justify-between gap-3">
              <SecondaryButton onClick={() => goto(step - 1)}>← 戻る</SecondaryButton>
              <button
                type="button"
                onClick={() => goto(step === LAST_STEP ? RESULT_STEP : step + 1)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-green px-8 py-3.5 text-base font-semibold text-white shadow-soft transition hover:bg-green-deep"
              >
                {step === LAST_STEP ? "結果を見る" : "次へ →"}
              </button>
            </div>
          </div>
        )}

        {step === RESULT_STEP && (
          <Result
            state={state}
            update={update}
            onEditSelection={() => goto(3)}
            onReset={handleReset}
          />
        )}
      </div>
    </main>
  );
}
