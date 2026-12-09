import React from 'react';
import { 
  MapPin, Phone, Mail, Globe, Clock
} from 'lucide-react';
import { UcpLogo } from './UcpLogo';
import { UCP_CONTACT } from '../data/ucpData';
import { InfoModalType } from './UcpInfoModal';

interface FooterProps {
  onOpenApply: () => void;
  onOpenFee: () => void;
  onOpenPortal: () => void;
  onOpenInfo: (type: InfoModalType) => void;
  onScrollTo: (sectionId: string) => void;
  onSelectFaculty: (facultyId: string) => void;
  onOpenLegacyPage?: () => void;
  onOpenAboutUsPage?: () => void;
  onOpenProgrammesPage?: () => void;
  onOpenScholarshipsPage?: () => void;
  onOpenCampusFacilitiesPage?: () => void;
  onOpenCampusLifePage?: () => void;
  onOpenFacultyPage?: () => void;
  onOpenCalendar?: () => void;
  onOpenAdmissionsPage?: () => void;
  onOpenContactPage?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenApply,
  onOpenFee,
  onOpenPortal,
  onOpenInfo,
  onScrollTo,
  onSelectFaculty,
  onOpenLegacyPage,
  onOpenAboutUsPage,
  onOpenProgrammesPage,
  onOpenScholarshipsPage,
  onOpenCampusFacilitiesPage,
  onOpenCampusLifePage,
  onOpenFacultyPage,
  onOpenCalendar,
  onOpenAdmissionsPage,
  onOpenContactPage,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer 
      id="footer-section" 
      className="relative bg-[#06182e] text-white pt-14 pb-20 sm:pb-8 overflow-hidden border-t border-[#13335c] select-none"
    >
      {/* Anchor alias for Contact navigation */}
      <div id="contact-section" className="absolute -top-12" aria-hidden="true" />

      {/* CAD Blueprint Drafting Coordinate Grid Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute inset-0 bg-[#06182e] z-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#0284c7_0%,transparent_70%)] opacity-25 z-0" />

        <svg 
          className="absolute inset-0 w-full h-full opacity-15 z-0 pointer-events-none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="footer-blueprint-grid-minor" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#7dd3fc" strokeWidth="0.5" strokeOpacity="0.18" />
            </pattern>
            <pattern id="footer-blueprint-grid-major" width="96" height="96" patternUnits="userSpaceOnUse">
              <rect width="96" height="96" fill="url(#footer-blueprint-grid-minor)" />
              <path d="M 96 0 L 0 0 0 96" fill="none" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.32" />
              <path d="M -4 0 L 4 0 M 0 -4 L 0 4" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footer-blueprint-grid-major)" />
        </svg>

        <div className="absolute inset-0 bg-gradient-to-b from-[#06182e]/95 via-[#07192f]/70 to-[#06182e]/60 z-2 pointer-events-none" />

        {/* Architectural Title Block & Coordinate Stamp */}
        <div className="absolute right-4 sm:right-8 bottom-3 sm:bottom-4 pointer-events-none z-3 flex items-center gap-3 opacity-60 font-mono text-[9px] text-white">
          <span className="hidden md:inline tracking-wider font-semibold text-cyan-200">UCP CAMPUS BAHAWALPUR</span>
          <span className="hidden sm:inline text-cyan-400/50">|</span>
          <span className="tracking-wider text-white/90">AIRPORT ROAD, BAHAWALPUR</span>
          <span className="hidden sm:inline text-cyan-400/50">|</span>
          <span className="text-cyan-300">CAMPUS BLUEPRINT</span>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Main 3-Column Grid - Official Clean Text Style Without Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-8 items-start">
          
          {/* Left Column: Brand Identity, Slogan & Facebook Page (Clean Text Style) */}
          <div className="md:col-span-12 lg:col-span-5 space-y-4 pr-2 lg:pr-6">
            <UcpLogo 
              variant="footer"
              onClick={scrollToTop}
            />

            <p className="text-xs text-slate-300 font-mono uppercase tracking-[0.12em] pt-1">
              UCP DEGREES IN YOUR CITY · BS &amp; ADP PROGRAMS
            </p>

            {/* Official Facebook Link (Clean Text Style, No Box) */}
            <div className="pt-1">
              <a 
                href="https://www.facebook.com/profile.php?id=61583228356324" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-slate-200 hover:text-white transition-colors"
                title="Official Facebook Page"
              >
                <svg className="w-4 h-4 fill-[#1877F2] shrink-0" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                </svg>
                <span className="font-medium hover:underline">
                  UNIVERSITY OF CENTRAL PUNJAB BAHAWALPUR CAMPUS
                </span>
              </a>
            </div>

          </div>

          {/* Middle Column: USEFUL LINKS (Clean Text, No Red Open Box, No Yellow) */}
          <div className="md:col-span-6 lg:col-span-3 space-y-3 lg:pl-4">
            <h4 className="text-white text-[14px] font-bold tracking-wider uppercase border-b border-white/10 pb-2">
              USEFUL LINKS
            </h4>
            
            <ul className="text-[13px] text-slate-300 space-y-2 font-sans">
              <li>
                <a 
                  href="/admissions"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenAdmissionsPage) onOpenAdmissionsPage();
                    else onOpenApply();
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="font-medium group-hover:underline">Admissions &amp; Campus Visit</span>
                </a>
              </li>

              <li>
                <a 
                  href="https://admissions.ucpcolleges.pgc.edu/login?returnUrl=%2Flogin%3FreturnUrl%3D%252F"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="font-medium group-hover:underline">Apply Online (Admission Portal)</span>
                </a>
              </li>

              <li>
                <a 
                  href="/programs"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenProgrammesPage) onOpenProgrammesPage();
                    else onOpenFee();
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Academic Programs (BS &amp; ADP)</span>
                </a>
              </li>

              <li>
                <a 
                  href="/fee-structure"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenFee();
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Fee Structure &amp; Schedules</span>
                </a>
              </li>

              <li>
                <a 
                  href="/scholarship"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenScholarshipsPage) onOpenScholarshipsPage();
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Scholarships &amp; Financial Aid</span>
                </a>
              </li>

              <li>
                <a 
                  href="/facilities"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenCampusFacilitiesPage) onOpenCampusFacilitiesPage();
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Campus Facilities &amp; Labs</span>
                </a>
              </li>

              <li>
                <a 
                  href="/faculty"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenFacultyPage) onOpenFacultyPage();
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Faculty &amp; Administration</span>
                </a>
              </li>

              <li>
                <a 
                  href="/campus-life"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenCampusLifePage) onOpenCampusLifePage();
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Campus Life &amp; Events</span>
                </a>
              </li>

              <li>
                <a 
                  href="/calendar"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenCalendar) onOpenCalendar();
                    else onOpenInfo('academic-calendar');
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Academic Calendar (Fall 2026)</span>
                </a>
              </li>

              <li>
                <a 
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenAboutUsPage) onOpenAboutUsPage();
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">About Us (Our Story &amp; Vision)</span>
                </a>
              </li>

              <li>
                <a 
                  href="/legacy"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenLegacyPage) onOpenLegacyPage();
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Our Legacy &amp; Campus History</span>
                </a>
              </li>

              <li>
                <a 
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onOpenContactPage) onOpenContactPage();
                    else onScrollTo('location-section');
                  }}
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Contact Us &amp; Campus Map</span>
                </a>
              </li>

              <li>
                <a 
                  href="https://mcom.pgc.edu.pk/Student/StdLogin.jsp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full text-left transition-colors duration-200 flex items-center gap-2 hover:text-white cursor-pointer"
                >
                  <span className="text-slate-400 font-bold group-hover:text-white transition-colors">›</span>
                  <span className="group-hover:underline">Student Portal (mcom.pgc.edu.pk)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: CONTACT US (Clean Text Style, Without Boxes) */}
          <div className="md:col-span-6 lg:col-span-4 space-y-3 lg:pl-6">
            <h4 className="text-white text-[14px] font-bold tracking-wider uppercase border-b border-white/10 pb-2">
              CONTACT US
            </h4>

            <div className="text-[13px] text-slate-200 space-y-3.5 pt-1">
              {/* Location */}
              <div className="flex items-start gap-3">
                <MapPin size={17} className="text-white shrink-0 mt-0.5" />
                <a 
                  href="https://maps.app.goo.gl/ud9Sz3ZLR7zt9aiT7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-medium hover:underline block leading-snug"
                >
                  CONSTITUENT COLLEGE, UCP CAMPUS<br />
                  AIRPORT ROAD, BAHAWALPUR
                </a>
              </div>

              {/* Phone Numbers */}
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-white shrink-0" />
                <div className="flex items-center gap-1.5 text-white font-medium">
                  <a href="tel:0622202030" className="hover:underline">062-2202030</a>
                  <span className="text-slate-400">/</span>
                  <a href="tel:0622202050" className="hover:underline">062-2202050</a>
                </div>
              </div>


              {/* Email */}
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-white shrink-0" />
                <a href="mailto:Principal.bahawalpur@ucp.edu.pk" className="text-white hover:underline">
                  Principal.bahawalpur@ucp.edu.pk
                </a>
              </div>

              {/* Office Timing */}
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-white shrink-0" />
                <span className="text-white font-medium text-xs">
                  Office Hours: 8:00 AM – 4:00 PM
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Center TOP Button */}
        <div className="relative flex justify-center items-center py-2">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-slate-700/60" />
          </div>
          <button
            id="footer-back-to-top-btn"
            onClick={scrollToTop}
            className="relative bg-[#06182e] border border-white/30 hover:border-white hover:bg-white/10 text-white text-[11px] font-bold tracking-[0.2em] px-6 py-1.5 transition-all focus:outline-none cursor-pointer"
            title="Scroll to top of page"
          >
            TOP
          </button>
        </div>

      </div>
    </footer>
  );
};
