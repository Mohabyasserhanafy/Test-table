import React from 'react';

export function GapBadge({ badgeType, gapText, gapDetails }) {
  const styles = {
    red: "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-950/80 dark:text-rose-300 dark:border-rose-800",
    yellow: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/80 dark:text-amber-300 dark:border-amber-800",
    green: "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800",
    start: "bg-sky-100 text-sky-800 border-sky-200 dark:bg-sky-950/80 dark:text-sky-300 dark:border-sky-800",
  };
  const icons = {
    red: "🔥",
    yellow: "⏳",
    green: "✅",
    start: "🚀",
  };

  return (
    <div dir="rtl" className="inline-flex flex-col items-start text-right">
      <span className={`badge-print inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-extrabold border ${styles[badgeType]}`}>
        <span>{icons[badgeType]}</span>
        <span>{gapText}</span>
      </span>
      <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium">
        {gapDetails}
      </span>
    </div>
  );
}

export function LevelBadge({ level }) {
  const levelColors = {
    "المستوى الأول": "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-800",
    "المستوى الثاني": "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800",
    "المستوى الثالث": "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-800",
  };

  return (
    <span className={`badge-print inline-block px-2.5 py-1 rounded-md text-xs font-bold border ${levelColors[level]}`}>
      {level}
    </span>
  );
}

export function PeriodBadge({ period }) {
  const periodColors = {
    "صباحي": "text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50",
    "عصري": "text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/50",
    "مسائي": "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50",
  };
  const periodIcons = {
    "صباحي": "☀️",
    "عصري": "🌤️",
    "مسائي": "🌙",
  };

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold ${periodColors[period]}`}>
      {periodIcons[period]} {period}
    </span>
  );
}
