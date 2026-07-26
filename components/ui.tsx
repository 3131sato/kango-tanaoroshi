"use client";

import type { ReactNode, TextareaHTMLAttributes } from "react";

// アプリ全体で使う小さな共通UI部品

export function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button",
  full,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  full?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-green px-7 py-3.5 text-base font-semibold text-white shadow-soft transition hover:bg-green-deep disabled:cursor-not-allowed disabled:opacity-45 ${
        full ? "w-full" : ""
      }`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  full,
  tone = "neutral",
}: {
  children: ReactNode;
  onClick?: () => void;
  full?: boolean;
  tone?: "neutral" | "orange";
}) {
  const toneClass =
    tone === "orange"
      ? "border-orange text-orange-deep hover:bg-orange-soft"
      : "border-line text-ink hover:bg-beige-soft";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full border bg-card px-6 py-3 text-base font-medium transition ${toneClass} ${
        full ? "w-full" : ""
      }`}
    >
      {children}
    </button>
  );
}

export function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
  label,
  id,
  ...rest
}: {
  value: string;
  onChange: (v: string) => void;
  label?: string;
  id?: string;
} & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "value" | "onChange">) {
  return (
    <textarea
      id={id}
      aria-label={label}
      value={value}
      rows={rows}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full resize-y rounded-2xl border border-line bg-card px-4 py-3 text-ink placeholder:text-subink/60 focus:border-green"
      {...rest}
    />
  );
}

// 選択できるカード（複数選択・単一選択どちらでも使う）
export function SelectableCard({
  selected,
  onToggle,
  disabled,
  children,
}: {
  selected: boolean;
  onToggle: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled && !selected}
      aria-pressed={selected}
      className={`relative flex w-full items-start gap-3 rounded-2xl border-2 bg-card p-4 text-left transition ${
        selected
          ? "border-green bg-green-soft/60 shadow-soft"
          : "border-line hover:border-green/50"
      } ${disabled && !selected ? "cursor-not-allowed opacity-50" : ""}`}
    >
      <span
        aria-hidden
        className={`mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 text-sm font-bold ${
          selected ? "border-green bg-green text-white" : "border-line text-transparent"
        }`}
      >
        ✓
      </span>
      <span className="flex-1">{children}</span>
    </button>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl2 border border-line bg-card p-5 shadow-soft ${className}`}>
      {children}
    </div>
  );
}

export function SkipHint() {
  return <p className="mt-1.5 text-sm text-subink">書けない場合は飛ばしてOK</p>;
}
