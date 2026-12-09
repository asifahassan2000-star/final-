import React, { useEffect } from 'react';
import {
  ArrowLeft,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';
import { UCP_CONTACT } from '../data/ucpData';

interface ContactPageProps {
  onBackToHome: () => void;
  onOpenApply: () => void;
  onOpenAdmissionsPage?: () => void;
  onOpenProgrammesPage?: () => void;
}

const GOOGLE_MAPS_PIN_URL = 'https://maps.app.goo.gl/ud9Sz3ZLR7zt9aiT7';
const UCP_COORDINATES = '29.3581° N, 71.6943° E';
const UCP_PLUS_CODE = '9M5V+7P4';

export const ContactPage: React.FC<ContactPageProps> = ({
  onBackToHome,
  onOpenApply,
  onOpenAdmissionsPage,
  onOpenProgrammesPage,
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
            <span className="text-[#0A1931] dark:text-amber-400 font-semibold">Contact Us</span>
          </div>

          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <span className="hidden sm:inline">{UCP_CONTACT.campusName}</span>
            <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">|</span>
            <span className="font-mono text-[11px] text-[#A51C30] dark:text-amber-400 font-semibold bg-[#A51C30]/5 dark:bg-amber-400/10 px-2 py-0.5 border border-[#A51C30]/20 dark:border-amber-400/30">
              CAMPUS DIRECTORY
            </span>
          </div>
        </div>
      </div>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="max-w-3xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C5A059] dark:text-amber-400">
                CAMPUS CONTACT &amp; DIRECTIONS
              </span>
              <span className="h-[2px] w-8 bg-[#C5A059] dark:bg-amber-400" aria-hidden="true" />
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-['Playfair_Display',serif] font-bold text-[#0F2C61] dark:text-white tracking-tight leading-[1.18]">
              Contact UCP Bahawalpur Campus
            </h1>

            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-sans max-w-2xl">
              Reach our admissions office, academic coordinators, and administration desk directly at our purpose-built campus on Airport Road, Bahawalpur.
            </p>
          </header>

          {/* Verified Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            <div className="bg-white dark:bg-[#0d1e38] border border-slate-200 dark:border-white/10 rounded-xl p-6 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-[#092242] text-white flex items-center justify-center mb-4">
                <MapPin size={18} />
              </div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F2C61] dark:text-amber-400 mb-2">
                Campus Address
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                {UCP_CONTACT.address}
              </p>
              <a
                href={GOOGLE_MAPS_PIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#a30f16] dark:text-[#ef4444] hover:underline inline-flex items-center gap-1"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <div className="bg-white dark:bg-[#0d1e38] border border-slate-200 dark:border-white/10 rounded-xl p-6 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-[#092242] text-white flex items-center justify-center mb-4">
                <Phone size={18} />
              </div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F2C61] dark:text-amber-400 mb-2">
                Telephone Lines
              </h2>
              <div className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 font-medium">
                <div>
                  <a href="tel:0622202030" className="hover:text-[#a30f16] dark:hover:text-amber-400 hover:underline">
                    {UCP_CONTACT.phone1}
                  </a>
                </div>
                <div>
                  <a href="tel:0622202050" className="hover:text-[#a30f16] dark:hover:text-amber-400 hover:underline">
                    {UCP_CONTACT.phone2}
                  </a>
                </div>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                Direct Campus Landlines (Bahawalpur)
              </p>
            </div>

            <div className="bg-white dark:bg-[#0d1e38] border border-slate-200 dark:border-white/10 rounded-xl p-6 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-[#092242] text-white flex items-center justify-center mb-4">
                <Mail size={18} />
              </div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F2C61] dark:text-amber-400 mb-2">
                Official Email
              </h2>
              <div className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 break-all">
                <div>
                  <a href={`mailto:${UCP_CONTACT.email}`} className="hover:text-[#a30f16] dark:hover:text-amber-400 hover:underline font-medium">
                    {UCP_CONTACT.email}
                  </a>
                </div>
                <div>
                  <a href={`mailto:${UCP_CONTACT.admissionsEmail}`} className="hover:text-[#a30f16] dark:hover:text-amber-400 hover:underline text-xs text-slate-500 dark:text-slate-400">
                    {UCP_CONTACT.admissionsEmail}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0d1e38] border border-slate-200 dark:border-white/10 rounded-xl p-6 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-[#092242] text-white flex items-center justify-center mb-4">
                <Clock size={18} />
              </div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#0F2C61] dark:text-amber-400 mb-2">
                Office Hours
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-200 font-medium">
                Monday – Friday
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {UCP_CONTACT.timing}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
                Walk-in counseling &amp; campus tours
              </p>
            </div>
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3.5 mb-14">
            <button
              type="button"
              onClick={onOpenApply}
              className="px-6 py-3 bg-[#a30f16] hover:bg-[#860c12] text-white rounded-xl text-xs font-bold uppercase tracking-[0.16em] transition-all shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <span>Apply Online</span>
              <ArrowRight size={14} />
            </button>

            {onOpenAdmissionsPage && (
              <a
                href="/admissions"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenAdmissionsPage();
                }}
                className="px-5 py-3 bg-white dark:bg-[#0d1e38] border border-slate-300 dark:border-[#1e3256] hover:border-[#092242] dark:hover:border-white text-[#092242] dark:text-white rounded-xl text-xs font-semibold uppercase tracking-[0.14em] transition-colors inline-flex items-center gap-2"
              >
                <GraduationCap size={14} />
                <span>Admissions Guidance</span>
              </a>
            )}

            {onOpenProgrammesPage && (
              <a
                href="/programs"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProgrammesPage();
                }}
                className="px-5 py-3 bg-white dark:bg-[#0d1e38] border border-slate-300 dark:border-[#1e3256] hover:border-[#092242] dark:hover:border-white text-[#092242] dark:text-white rounded-xl text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Explore Programmes
              </a>
            )}
          </div>

          {/* Interactive Campus Map */}
          <div id="location-section" className="pt-4 space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#a30f16] dark:text-[#ef4444] font-bold block mb-1">
                  INTERACTIVE CAMPUS MAP
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#a30f16] dark:text-[#ef4444] tracking-tight font-['Playfair_Display',Georgia,serif]">
                  UCP Bahawalpur Campus
                </h2>
              </div>

              <div className="flex items-center gap-5 text-xs font-medium">
                <div className="hidden sm:flex items-center gap-2 text-slate-500 dark:text-slate-400 font-mono text-[11px]">
                  <span>{UCP_COORDINATES}</span>
                  <span>·</span>
                  <span>Plus Code: {UCP_PLUS_CODE}</span>
                </div>

                <a
                  href={GOOGLE_MAPS_PIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a30f16] dark:text-[#ef4444] hover:underline font-bold inline-flex items-center gap-1.5 py-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-[#e5e3df] h-[460px] sm:h-[560px] shadow-xl">
              <iframe
                title="University of Central Punjab Bahawalpur Campus Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=71.6660%2C29.3400%2C71.7220%2C29.3740&layer=mapnik&marker=29.3581%2C71.6943"
                className="w-full h-full border-0 block bg-[#e5e3df]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
