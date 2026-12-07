import React from 'react';
import { GapBadge, LevelBadge, PeriodBadge } from './Badges';

export default function ExamTable({ exams, completedExams, onToggleExam }) {
  return (
    <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden print-shadow-none">
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="bg-slate-100/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 text-xs sm:text-sm border-b border-slate-200 dark:border-slate-700">
              <th className="py-3.5 px-3 text-center w-12 no-print">إنجاز</th>
              <th className="py-3.5 px-3 text-center w-12">م</th>
              <th className="py-3.5 px-4">اسم المادة والكود</th>
              <th className="py-3.5 px-3 text-center">الساعات</th>
              <th className="py-3.5 px-3 text-center">المستوى</th>
              <th className="py-3.5 px-4">اليوم والتاريخ</th>
              <th className="py-3.5 px-4">الوقت والفترة</th>
              <th className="py-3.5 px-4">الأيام الفاضية قبلها</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700/80 text-sm">
            {exams.map((exam) => {
              const isDone = completedExams.includes(exam.id);
              const rowHighlight = exam.isDoubleDay
                ? 'bg-rose-50/40 dark:bg-rose-950/20 hover:bg-rose-50/80 dark:hover:bg-rose-950/30'
                : 'hover:bg-slate-50 dark:hover:bg-slate-700/40';
              const doneStyle = isDone ? 'opacity-60 bg-emerald-50/30 dark:bg-emerald-950/10' : '';

              return (
                <tr key={exam.id} className={`transition-colors ${rowHighlight} ${doneStyle}`}>
                  <td className="py-3.5 px-3 text-center no-print">
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => onToggleExam(exam.id)}
                      className="w-5 h-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer accent-emerald-600"
                      title="تحديد كمكتمل"
                    />
                  </td>
                  <td className="py-3.5 px-3 text-center font-extrabold text-slate-500 dark:text-slate-400">
                    {exam.id}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className={`font-extrabold text-slate-900 dark:text-white text-sm sm:text-base ${isDone ? 'line-through decoration-emerald-500 decoration-2' : ''}`}>
                      {exam.name}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-xs font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/70 px-2 py-0.5 rounded">
                        كود: {exam.code}
                      </span>
                      {exam.note && (
                        <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                          {exam.note}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-center font-bold text-slate-700 dark:text-slate-300">
                    {exam.hours}
                  </td>
                  <td className="py-3.5 px-3 text-center whitespace-nowrap">
                    <LevelBadge level={exam.level} />
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="font-bold text-slate-800 dark:text-slate-100">{exam.day}</div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5" dir="ltr">
                      {exam.date}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="font-bold text-slate-800 dark:text-slate-100 text-xs sm:text-sm">
                      {exam.time}
                    </div>
                    <div className="mt-1">
                      <PeriodBadge period={exam.period} />
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <GapBadge
                      badgeType={exam.badgeType}
                      gapText={exam.gapText}
                      gapDetails={exam.gapDetails}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
