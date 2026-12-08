import React from 'react';
import { GapBadge, LevelBadge, PeriodBadge } from './Badges';

export default function ExamCards({ exams, completedExams, onToggleExam }) {
  return (
    <section
      dir="rtl"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 no-print text-right"
    >
      {exams.map((exam) => {
        const isDone = completedExams.includes(exam.id);
        const borderTopColor =
          exam.badgeType === 'red'
            ? 'border-t-rose-500'
            : exam.badgeType === 'yellow'
            ? 'border-t-amber-500'
            : exam.badgeType === 'start'
            ? 'border-t-sky-500'
            : 'border-t-emerald-500';

        return (
          <div
            key={exam.id}
            dir="rtl"
            className={`bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border border-slate-200 dark:border-slate-700 border-t-4 ${borderTopColor} flex flex-col justify-between text-right transition hover:shadow-md ${
              isDone ? 'opacity-65' : ''
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-alexNavy text-white text-xs font-black flex items-center justify-center shrink-0">
                    {exam.id}
                  </span>
                  <LevelBadge level={exam.level} />
                </div>
                <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-emerald-600">
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => onToggleExam(exam.id)}
                    className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 accent-emerald-600 cursor-pointer"
                  />
                  <span>{isDone ? 'تمت' : 'تحديد'}</span>
                </label>
              </div>

              <h3 className={`text-lg font-extrabold text-slate-900 dark:text-white leading-snug ${isDone ? 'line-through decoration-emerald-500' : ''}`}>
                {exam.name}
              </h3>
              <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">
                  كود: {exam.code}
                </span>
                <span>•</span>
                <span className="font-semibold">{exam.hours} ساعات معتمدة</span>
              </div>

              {exam.note && (
                <div className="mt-3 p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  {exam.note}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="font-extrabold text-slate-800 dark:text-slate-100 block">
                    {exam.day} {exam.date}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                    {exam.time}
                  </span>
                </div>
                <div>
                  <PeriodBadge period={exam.period} />
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-slate-900/60 p-2.5 rounded-xl">
                <GapBadge
                  badgeType={exam.badgeType}
                  gapText={exam.gapText}
                  gapDetails={exam.gapDetails}
                />
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
