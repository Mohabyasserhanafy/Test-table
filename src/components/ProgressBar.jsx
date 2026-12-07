import React from 'react';

export default function ProgressBar({ completedCount, totalCount, onReset }) {
  const percentage = Math.round((completedCount / totalCount) * 100);

  return (
    <section className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 dark:border-slate-700 no-print">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <h2 className="text-sm sm:text-base font-bold text-slate-800 dark:text-white">
            مؤشر إنجاز المذاكرة والامتحانات
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-extrabold text-alexBlue dark:text-sky-400">
            {completedCount} من {totalCount} مادة ({percentage}%)
          </span>
          <button
            onClick={onReset}
            type="button"
            className="text-xs text-slate-400 hover:text-rose-500 underline transition"
          >
            إعادة ضبط
          </button>
        </div>
      </div>
      <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
        <div
          className="bg-gradient-to-l from-emerald-500 to-teal-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </section>
  );
}
