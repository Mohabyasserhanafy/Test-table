import React from 'react';

export default function Header({ isDark, onToggleTheme }) {
  return (
    <header className="header-bg bg-gradient-to-l from-alexNavy via-alexBlue to-alexNavy text-white shadow-xl border-b-4 border-alexGold relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
          <defs>
            <pattern id="math-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#math-grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-alexGold/50 flex items-center justify-center text-alexGoldLight shrink-0 shadow-inner">
              <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold tracking-wide text-alexGoldLight uppercase">
                  جامعة الإسكندرية • كلية التربية
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white mt-0.5">
                جدول امتحانات فصل الخريف 2026–2027
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 no-print">
            <button
              onClick={onToggleTheme}
              type="button"
              aria-pressed={isDark}
              className="p-2.5 sm:px-4 sm:py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 transition flex items-center gap-2 text-sm font-semibold cursor-pointer"
              title={isDark ? 'التبديل إلى الوضع النهاري' : 'التبديل إلى الوضع الليلي'}
            >
              {isDark ? (
                <svg className="w-5 h-5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-sky-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
              <span className="hidden sm:inline">
                {isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              </span>
            </button>

            <button
              onClick={() => window.print()}
              type="button"
              className="px-4 py-2.5 rounded-xl bg-alexGold hover:bg-amber-500 text-alexNavy font-bold shadow-lg transition flex items-center gap-2 text-sm cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              <span>طباعة الجدول</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-6 items-center">
          <div className="lg:col-span-6 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-sky-200 block text-xs">اسم الطالب:</span>
                <span className="font-bold text-white text-base">مهاب ياسر محمود محمد حنفي</span>
              </div>
              <div>
                <span className="text-sky-200 block text-xs">الشعبة / القسم:</span>
                <span className="font-bold text-alexGoldLight text-base">شعبة الرياضيات (المستوى الثاني)</span>
              </div>
              <div>
                <span className="text-sky-200 block text-xs">مقر اللجان:</span>
                <span className="font-semibold text-white">مبنى كلية التربية</span>
              </div>
              <div>
                <span className="text-sky-200 block text-xs">الفصل الدراسي:</span>
                <span className="font-semibold text-white">فصل الخريف 2026 / 2027</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-3 gap-2.5 sm:gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-white/15 text-center">
              <span className="text-xs text-sky-200 block">إجمالي الامتحانات</span>
              <span className="text-2xl sm:text-3xl font-black text-white mt-1 block">
                13 <span className="text-xs font-normal text-sky-200">مادة</span>
              </span>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-white/15 text-center">
              <span className="text-xs text-sky-200 block">فترة الامتحانات</span>
              <span className="text-xs sm:text-sm font-bold text-alexGoldLight mt-1.5 block leading-relaxed">
                19 ديسمبر 2026<br />إلى 17 يناير 2027
              </span>
            </div>
            <div className="bg-rose-500/25 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-rose-400/40 text-center">
              <span className="text-xs text-rose-200 block">يوم الذروة والضغط</span>
              <span className="text-xs sm:text-sm font-extrabold text-white mt-1.5 block leading-relaxed">
                الجمعة 25 / 12<br />
                <span className="text-rose-200 font-semibold">(امتحانان بنفس اليوم)</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
