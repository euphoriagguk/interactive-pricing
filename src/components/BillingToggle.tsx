"use client";
import React from "react";

type Props = {
  yearly: boolean;
  setYearly: (v: boolean) => void;
};

export default function BillingToggle({ yearly, setYearly }: Props) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-sm text-slate-500 dark:text-slate-300">Monthly Billing</span>

      <button
        onClick={() => setYearly(!yearly)}
        aria-pressed={yearly}
        className={`toggle ${yearly ? "on" : ""}`}
        title="Toggle billing"
      >
        <span className="dot" />
      </button>

      <span className="text-sm font-medium text-green-600 dark:text-green-400">
        Yearly Billing <span className="font-normal text-slate-400 dark:text-slate-300">25% discount</span>
      </span>
    </div>
  );
}
