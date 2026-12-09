import React, { useEffect } from 'react';
import { ArrowLeft, GraduationCap, Award, BookOpen } from 'lucide-react';
import { AdmissionsExperienceSection } from './AdmissionsExperienceSection';

interface AdmissionsPageProps {
  onBackToHome: () => void;
  onOpenApply: () => void;
  onOpenFee: () => void;
  onOpenProgrammesPage?: () => void;
  onOpenScholarshipsPage?: () => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({
  onBackToHome,
  onOpenApply,
  onOpenFee,
  onOpenProgrammesPage,
  onOpenScholarshipsPage,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#080f1d] text-[#1E293B] dark:text-[#f8fafc] font-sans transition-colors duration-200">
      {/* Official Top Institutional Breadcrumb Strip */}
      <div className="bg-white dark:bg-[#0a1526] border-b border-slate-200 dark:border-white/10 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 font-mono">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackToHome();
              }}
              className="hover:text-[#0A1931] dark:hover:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portal Home</span>
            </a>
            <span className="text-slate-300 dark:text-slate-600">/</span>
            <span className="text-[#0A1931] dark:text-amber-400 font-semibold">Admissions</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            {onOpenProgrammesPage && (
              <a
                href="/programs"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProgrammesPage();
                }}
                className="hover:text-[#0A1931] dark:hover:text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Degree Programmes</span>
              </a>
            )}
            {onOpenScholarshipsPage && (
              <a
                href="/scholarship"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenScholarshipsPage();
                }}
                className="hover:text-[#0A1931] dark:hover:text-amber-400 hover:underline inline-flex items-center gap-1"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Scholarships</span>
              </a>
            )}
            <span className="font-mono text-[11px] text-[#A51C30] dark:text-amber-400 font-semibold bg-[#A51C30]/5 dark:bg-amber-400/10 px-2 py-0.5 border border-[#A51C30]/20 dark:border-amber-400/30 inline-flex items-center gap-1">
              <GraduationCap className="w-3 h-3" />
              <span>FALL 2026</span>
            </span>
          </div>
        </div>
      </div>

      <AdmissionsExperienceSection
        onOpenApply={onOpenApply}
        onOpenFee={onOpenFee}
        headingLevel="h1"
      />
    </div>
  );
};
