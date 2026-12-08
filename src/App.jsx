import React, { useState, useEffect, useMemo } from 'react';
import { examsData } from './data/examsData';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import FilterBar from './components/FilterBar';
import ExamTable from './components/ExamTable';
import ExamCards from './components/ExamCards';
import AcademicNotes from './components/AcademicNotes';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('mohab_theme');
      if (savedTheme === 'dark') return true;
      if (savedTheme === 'light') return false;
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  const [completedExams, setCompletedExams] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mohab_exams_completed_2026')) || [];
    } catch {
      return [];
    }
  });

  const [currentView, setCurrentView] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState('all');
  const [periodFilter, setPeriodFilter] = useState('all');
  const [gapFilter, setGapFilter] = useState('all');

  useEffect(() => {
    const root = document.documentElement;
    root.dir = 'rtl';
    root.lang = 'ar';
    root.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('mohab_theme', isDark ? 'dark' : 'light');
    } catch {
      // تجاهل أخطاء التخزين إن وجدت
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  useEffect(() => {
    try {
      localStorage.setItem('mohab_exams_completed_2026', JSON.stringify(completedExams));
    } catch {
      // تجاهل أخطاء التخزين إن وجدت
    }
  }, [completedExams]);

  const handleToggleExam = (id) => {
    setCompletedExams((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetProgress = () => {
    setCompletedExams([]);
    try {
      localStorage.removeItem('mohab_exams_completed_2026');
    } catch {
      // تجاهل أخطاء التخزين إن وجدت
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setLevelFilter('all');
    setPeriodFilter('all');
    setGapFilter('all');
  };

  const filteredExams = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return examsData.filter((exam) => {
      const matchesSearch =
        !query ||
        exam.name.toLowerCase().includes(query) ||
        exam.code.toLowerCase().includes(query) ||
        exam.day.toLowerCase().includes(query) ||
        exam.date.includes(query);

      const matchesLevel = levelFilter === 'all' || exam.level === levelFilter;
      const matchesPeriod = periodFilter === 'all' || exam.period === periodFilter;
      const matchesGap = gapFilter === 'all' || exam.gapCategory === gapFilter;

      return matchesSearch && matchesLevel && matchesPeriod && matchesGap;
    });
  }, [searchQuery, levelFilter, periodFilter, gapFilter]);

  return (
    <div
      dir="rtl"
      className="bg-slate-50 text-slate-800 dark:bg-slate-900 dark:text-slate-100 transition-colors duration-300 min-h-screen flex flex-col"
    >
      <Header isDark={isDark} onToggleTheme={handleToggleTheme} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex-grow w-full space-y-6">
        <ProgressBar
          completedCount={completedExams.length}
          totalCount={examsData.length}
          onReset={handleResetProgress}
        />

        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          levelFilter={levelFilter}
          setLevelFilter={setLevelFilter}
          periodFilter={periodFilter}
          setPeriodFilter={setPeriodFilter}
          gapFilter={gapFilter}
          setGapFilter={setGapFilter}
          currentView={currentView}
          setCurrentView={setCurrentView}
        />

        {filteredExams.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-10 text-center border border-slate-200 dark:border-slate-700">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 mx-auto flex items-center justify-center text-slate-400 mb-3">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">
              لا توجد مواد مطابقة لخيارات البحث
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              جرب تغيير الفلاتر أو مسح نص البحث لعرض جميع المواد.
            </p>
            <button
              onClick={handleClearFilters}
              type="button"
              className="mt-4 px-4 py-2 rounded-xl bg-alexNavy text-white text-sm font-bold hover:bg-alexBlue transition"
            >
              عرض جميع المواد
            </button>
          </div>
        ) : currentView === 'table' ? (
          <ExamTable
            exams={filteredExams}
            completedExams={completedExams}
            onToggleExam={handleToggleExam}
          />
        ) : (
          <ExamCards
            exams={filteredExams}
            completedExams={completedExams}
            onToggleExam={handleToggleExam}
          />
        )}

        <AcademicNotes />
      </main>

      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-4 text-center text-xs text-slate-500 dark:text-slate-400 mt-auto">
        <p>
          تم إعداد الجدول وتنظيمه خصيصاً للطالب{' '}
          <strong className="text-slate-700 dark:text-slate-200">مهاب ياسر</strong> • كلية التربية –
          جامعة الإسكندرية • بالتوفيق والنجاح الدائم 🎓
        </p>
      </footer>
    </div>
  );
}
