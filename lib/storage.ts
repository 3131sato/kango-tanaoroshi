"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AppState } from "./types";

const STORAGE_KEY = "kango-tanaoroshi:v1";

export const initialState: AppState = {
  noticeAgreed: false,
  step: 0,
  step1: {},
  skills: [],
  skillOther: "",
  selected: [],
  entries: {},
  finalSentence: "",
  finalSentenceEdited: false,
};

function loadState(): AppState {
  if (typeof window === "undefined") return initialState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const parsed = JSON.parse(raw);
    // 既存キーへ安全にマージ（保存形式が古くても壊れないように）
    return { ...initialState, ...parsed };
  } catch {
    return initialState;
  }
}

// localStorage と同期する状態フック。
// ページ再読み込み・戻る操作をしても入力が残る。
export function usePersistentState() {
  const [state, setState] = useState<AppState>(initialState);
  const [hydrated, setHydrated] = useState(false);
  const skipSave = useRef(true);

  // 初回マウント時にブラウザから復元（SSRとの不一致を避けるためeffect内で）
  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  // 変更を都度保存
  useEffect(() => {
    if (!hydrated) return;
    if (skipSave.current) {
      skipSave.current = false;
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 保存できない環境（プライベートモード等）でも動作は継続する
    }
  }, [state, hydrated]);

  const update = useCallback((patch: Partial<AppState> | ((prev: AppState) => Partial<AppState>)) => {
    setState((prev) => {
      const next = typeof patch === "function" ? patch(prev) : patch;
      return { ...prev, ...next };
    });
  }, []);

  const reset = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // noop
    }
    setState({ ...initialState });
  }, []);

  return { state, update, reset, hydrated };
}
