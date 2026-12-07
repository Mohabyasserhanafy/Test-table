import React from 'react';

export default function FilterBar({
  searchQuery,
  setSearchQuery,
  levelFilter,
  setLevelFilter,
  periodFilter,
  setPeriodFilter,
  gapFilter,
  setGapFilter,
  currentView,
  setCurrentView,
}) {
  return (
    <section className="bg-white dark:bg-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4 no-print">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-grow max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث باسم المادة، الكود، أو اليوم..."
            className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-alexBlue dark:focus:ring-sky-500 transition"
          />
          <svg className="w-5 h-5 text-slate-400 absolute right-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        <div className="flex items-center bg-slate-100 dark:bg-slate-900 p-1 rounded-xl self-start lg:self-auto border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setCurrentView('table')}
            type="button"
            className={`px-4 py-2 rounded-lg text-sm font-bold transition flex items-center gap-2 ${
              currentView === 'table'
                ? 'bg-white dark:bg-slate-800 text-alexNavy dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span>عرض الجدول</span>
          </button>

          <button
            onClick={() => setCurrentView('cards')}
            type="button"
            className={`px-4 py-2 rounded-lg text-sm font-bold transition flex items-center gap-2 ${
              currentView === 'cards'
                ? 'bg-white dark:bg-slate-800 text-alexNavy dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span>البطاقات الزمنية</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-700/70">
        <div>
          <label htmlFor="levelFilter" className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
            تصفية حسب المستوى:
          </label>
          <select
            id="levelFilter"
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-alexBlue"
          >
            <option value="all">جميع المستويات (13 مادة)</option>
            <option value="المستوى الأول">المستوى الأول (4 مواد)</option>
            <option value="المستوى الثاني">المستوى الثاني (6 مواد)</option>
            <option value="المستوى الثالث">المستوى الثالث (3 مواد)</option>
          </select>
        </div>

        <div>
          <label htmlFor="periodFilter" className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
            تصفية حسب الفترة:
          </label>
          <select
            id="periodFilter"
            value={periodFilter}
            onChange={(e) => setPeriodFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-alexBlue"
          >
            <option value="all">جميع الفترات</option>
            <option value="صباحي">صباحي (9:00 ص – 11:00 ص)</option>
            <option value="عصري">عصري (3:00 م – 5:00 م)</option>
            <option value="مسائي">مسائي (6:00 م – 8:00 م)</option>
          </select>
        </div>

        <div>
          <label htmlFor="gapFilter" className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">
            تصفية حسب الأيام الفاضية قبلها:
          </label>
          <select
            id="gapFilter"
            value={gapFilter}
            onChange={(e) => setGapFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-alexBlue"
          >
            <option value="all">الكل</option>
            <option value="pressure">ضغط (0 يوم فاضي)</option>
            <option value="one">يوم واحد فاضي</option>
            <option value="comfortable">مريح (يومان فأكثر)</option>
          </select>
        </div>
      </div>
    </section>
  );
}
