import React, { useEffect } from 'react';
import { ArrowLeft, Home, BookOpen, GraduationCap, Users, CreditCard, Award, PhoneCall } from 'lucide-react';

interface NotFoundPageProps {
  onBackToHome: () => void;
  onOpenProgrammesPage: () => void;
  onOpenAdmissionsPage: () => void;
  onOpenFacultyPage: () => void;
  onOpenFeeStructurePage: () => void;
  onOpenScholarshipsPage: () => void;
  onOpenContactPage: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onBackToHome,
  onOpenProgrammesPage,
  onOpenAdmissionsPage,
  onOpenFacultyPage,
  onOpenFeeStructurePage,
  onOpenScholarshipsPage,
  onOpenContactPage,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const quickLinks = [
    { label: 'Home', href: '/', icon: Home, onClick: onBackToHome },
    { label: 'Academic Programmes', href: '/programs', icon: BookOpen, onClick: onOpenProgrammesPage },
    { label: 'Admissions', href: '/admissions', icon: GraduationCap, onClick: onOpenAdmissionsPage },
    { label: 'Our Faculty', href: '/faculty', icon: Users, onClick: onOpenFacultyPage },
    { label: 'Fee Structure', href: '/fee-structure', icon: CreditCard, onClick: onOpenFeeStructurePage },
    { label: 'Scholarships', href: '/scholarship', icon: Award, onClick: onOpenScholarshipsPage },
    { label: 'Contact Us', href: '/contact', icon: PhoneCall, onClick: onOpenContactPage },
  ];

  return (
    <div className="min-h-[78vh] bg-[#FAF8F5] dark:bg-[#080f1d] text-[#1E293B] dark:text-[#f8fafc] font-sans flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-2xl w-full text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#a30f16]/10 dark:bg-amber-400/10 border border-[#a30f16]/25 dark:border-amber-400/25 text-[#a30f16] dark:text-amber-400 font-mono text-xs font-bold tracking-widest uppercase">
          <span>Error 404</span>
          <span>·</span>
          <span>Page Not Found</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-['Playfair_Display',serif] font-bold text-[#092242] dark:text-white tracking-tight">
          We couldn&rsquo;t find that page
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
          The URL you visited does not match a page on the official UCP Bahawalpur Campus portal. Use the links below to continue exploring our academic programmes, admissions, and campus resources.
        </p>

        <div className="pt-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToHome();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#092242] hover:bg-[#0d2f5a] text-white rounded-xl text-xs font-bold uppercase tracking-[0.16em] transition-all shadow-md"
          >
            <ArrowLeft size={15} />
            <span>Return to Campus Home</span>
          </a>
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-white/10">
          <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
            Official Campus Sections
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    item.onClick();
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-[#0d1e38] border border-slate-200 dark:border-white/10 hover:border-[#092242] dark:hover:border-amber-400 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors shadow-2xs"
                >
                  <Icon size={13} className="text-[#a30f16] dark:text-amber-400" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
