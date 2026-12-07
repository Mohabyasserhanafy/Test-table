import React from 'react';

export default function AcademicNotes() {
  return (
    <section className="bg-amber-50/80 dark:bg-slate-800/90 rounded-2xl p-5 sm:p-6 border border-amber-200 dark:border-amber-500/30 shadow-sm print-shadow-none">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
          ملاحظات وتنبيهات أكاديمية هامة
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-700 dark:text-slate-300">
        <div className="bg-white dark:bg-slate-900/70 p-4 rounded-xl border-r-4 border-rose-500 shadow-xs">
          <h4 className="font-bold text-rose-600 dark:text-rose-400 mb-1 flex items-center gap-1.5">
            <span>⚠️ تنبيه يوم الجمعة 25 / 12 / 2026 (امتحانان في نفس اليوم):</span>
          </h4>
          <p className="leading-relaxed text-xs sm:text-sm">
            لديك مادتان في هذا اليوم بفترتين مختلفتين: <strong>موائع</strong> (المستوى الثالث) صباحاً من{' '}
            <strong>9:00 ص إلى 11:00 ص</strong>، ثم فترة راحة 4 ساعات، يليها امتحان{' '}
            <strong>ديناميكا (1)</strong> (المستوى الثاني) عصراً من <strong>3:00 م إلى 5:00 م</strong>.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900/70 p-4 rounded-xl border-r-4 border-sky-500 shadow-xs">
          <h4 className="font-bold text-sky-700 dark:text-sky-400 mb-1">📌 ملاحظة بخصوص المقرر الثقافي:</h4>
          <p className="leading-relaxed text-xs sm:text-sm">
            مدرج في جدول <strong>المستوى الثاني</strong> يوم <strong>الأحد 10/1/2027</strong> (9:00 ص – 11:00 ص)،
            كما يظهر في جدول <strong>المستوى الأول</strong> يوم الثلاثاء 12/1/2027 (6:00 م – 8:00 م)؛ يرجى التأكد من
            رقم جلوسك ولجنتك تبعاً للمستوى المقيد به.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900/70 p-4 rounded-xl border-r-4 border-emerald-500 shadow-xs">
          <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-1">
            🏫 تدريس مصغر "1" (تدريب ميداني) - كود 2102060215:
          </h4>
          <p className="leading-relaxed text-xs sm:text-sm">
            مقرر عملي/ميداني (1 ساعة معتمدة) ولا يُعقد له امتحان تحريري ضمن لجان امتحانات نهاية الفصل.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900/70 p-4 rounded-xl border-r-4 border-amber-500 shadow-xs">
          <h4 className="font-bold text-amber-700 dark:text-amber-400 mb-1">
            🔬 موضوعات مختارة في الفيزياء والكيمياء - كود 2102140001:
          </h4>
          <p className="leading-relaxed text-xs sm:text-sm">
            مقرر مسجل باستمارتك (2 ساعة معتمدة) وغير مدرج ضمن الجداول المعلنة للمستويات الثلاثة؛ يرجى مراجعة الكنترول أو
            المرشد الأكاديمي (د. مي طه) للتأكد من موعده.
          </p>
        </div>
      </div>
    </section>
  );
}
