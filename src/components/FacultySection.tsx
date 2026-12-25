import React, { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FacultyStickyGallery } from './FacultyStickyGallery';
import { ALL_FACULTY_MEMBERS, ADMINISTRATION_MEMBERS, FacultyMemberData } from '../data/facultyData';
import { optimizeImageUrl } from '../utils/mediaOptimizer';

const FacultyProfileModal = React.lazy(() =>
  import('./FacultyProfileModal').then((m) => ({ default: m.FacultyProfileModal }))
);

export type FacultyMember = FacultyMemberData;
export const FACULTY_MEMBERS = ALL_FACULTY_MEMBERS;

interface FacultySectionProps {
  onViewAllFaculty?: (category?: string) => void;
}

// Featured Faculty on Homepage in Strict Sequence: Professor -> Associate Professor -> Assistant Professor
const FEATURED_FACULTY_HOMEPAGE_IDS = [
  'dr-zahoor-ahmad',     // 1. Professor: Dr. Zahoor Ahmad (World's Top 2% Scientists 2025 & 2026)
  'dr-abdul-kareem',     // 2. Professor & Head QEC: Dr. Abdul Kareem Khan
  'sibghat',             // 3. Senior Vice Principal: Sibghat
  'dr-abbas-haider',     // 4. Assistant Professor: Dr. M. Abbas Haider Khan
];

const MobileFacultyCarousel: React.FC<{
  onSelect: (faculty: FacultyMemberData) => void;
}> = ({ onSelect }) => {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerView = 3;
  const total = ALL_FACULTY_MEMBERS.length;

  React.useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + itemsPerView >= total ? 0 : prev + itemsPerView));
    }, 3200);
    return () => clearInterval(timer);
  }, [total]);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - itemsPerView < 0 ? Math.max(0, total - itemsPerView) : prev - itemsPerView));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + itemsPerView >= total ? 0 : prev + itemsPerView));
  };

  // 3 items visible at once
  const visibleFaculty: FacultyMemberData[] = [];
  for (let i = 0; i < itemsPerView; i++) {
    const idx = (startIndex + i) % total;
    visibleFaculty.push(ALL_FACULTY_MEMBERS[idx]);
  }

  const totalPages = Math.ceil(total / itemsPerView);
  const currentPage = Math.floor(startIndex / itemsPerView);

  return (
    <div className="md:hidden w-full">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {visibleFaculty.map((faculty) => (
          <div
            key={faculty.id}
            onClick={() => onSelect(faculty)}
            className="group flex flex-col items-center text-center cursor-pointer transition-transform duration-300"
          >
            <div 
              style={{ aspectRatio: '4/5', background: '#f1f5f9' }}
              className="w-full aspect-[4/5] rounded-lg overflow-hidden bg-[#f1f5f9] border border-slate-200/90 shadow-2xs relative p-0 m-0"
            >
              <img decoding="async" src={optimizeImageUrl(faculty.photoUrl, { format: 'webp', quality: 80, width: 360 })}
                alt={faculty.name}
                style={
                  faculty.id === 'prof-akkasha-latif' || faculty.id === 'prof-sana-cheema' || faculty.id === 'prof-math-fluid-mechanics'
                    ? { width: '100%', height: '100%', minHeight: '100%', objectFit: 'cover', objectPosition: 'top center', background: '#f1f5f9' }
                    : { objectFit: 'cover', objectPosition: 'top center', background: '#f1f5f9' }
                }
                className={`absolute inset-0 w-full h-full object-cover block m-0 p-0 ${faculty.objectPosition || 'object-top'} ${faculty.imageTransform || ''}`}
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = faculty.fallbackPhotoUrl;
                }}
              />
            </div>
            <div className="mt-1.5 px-0.5 w-full text-center">
              <h3 className="font-['Playfair_Display',serif] text-[11px] font-bold text-[#0F2C61] line-clamp-1 leading-tight">
                {faculty.name}
              </h3>
              <p className="text-[9px] text-slate-500 font-sans mt-0.5 font-medium line-clamp-1">
                {faculty.cardDesignation || faculty.designation}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-3 px-1">
        <button
          onClick={handlePrev}
          aria-label="Previous faculty"
          className="text-xs font-bold text-slate-500 hover:text-[#0F2C61] px-1 py-0.5 cursor-pointer"
        >
          ← Prev
        </button>
        <div className="flex gap-1 items-center">
          {Array.from({ length: totalPages }).map((_, pIdx) => (
            <button
              key={pIdx}
              onClick={() => setStartIndex(pIdx * itemsPerView)}
              aria-label={`Go to faculty slide ${pIdx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                pIdx === currentPage ? 'w-4 bg-[#a30f16]' : 'w-1.5 bg-slate-200'
              }`}
            />
          ))}
        </div>
        <button
          onClick={handleNext}
          aria-label="Next faculty"
          className="text-xs font-bold text-slate-500 hover:text-[#0F2C61] px-1 py-0.5 cursor-pointer"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export const FacultySection: React.FC<FacultySectionProps> = ({
  onViewAllFaculty
}) => {
  const [activeTab, setActiveTab] = useState<'faculty' | 'administration'>('faculty');
  const [selectedFaculty, setSelectedFaculty] = useState<FacultyMemberData | null>(null);

  React.useEffect(() => {
    const warmIds = new Set(['prof-uzma-zulqurnai', 'dr-abdul-raouf', 'sibghat']);
    const timer = window.setTimeout(() => {
      ALL_FACULTY_MEMBERS.forEach((f) => {
        if (warmIds.has(f.id)) {
          const img = new Image();
          img.decoding = 'async';
          img.src = optimizeImageUrl(f.photoUrl, { format: 'webp', quality: 82, width: 640 });
        }
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  // Featured faculty members in strict rank sequence for desktop
  const featuredFaculty: FacultyMemberData[] = FEATURED_FACULTY_HOMEPAGE_IDS.map(id => 
    ALL_FACULTY_MEMBERS.find(f => f.id === id)
  ).filter((f): f is FacultyMemberData => !!f);

  const displayedMembers = activeTab === 'faculty' ? featuredFaculty : (ADMINISTRATION_MEMBERS || []);

  return (
    <section 
      id="faculty-section" 
      className="bg-white py-20 sm:py-24 lg:py-28 border-b border-slate-200 text-[#0F2C61] relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div 
          data-reveal="heading"
          data-reveal-delay="0"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-5 h-[2px] bg-[#C8102E]" />
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E]">
                Academic & Administrative Excellence
              </span>
            </div>
            
            <div className="mask-reveal-wrap">
              <h2 className="mask-reveal-child font-['Playfair_Display',serif] text-2xl sm:text-3xl lg:text-4xl font-normal text-[#0F2C61] tracking-tight">
                Our Faculty &amp; Leadership
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap self-start sm:self-end">
            {/* Filter Toggle: Faculty vs Administration */}
            <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActiveTab('faculty')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'faculty'
                    ? 'bg-[#0F2C61] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2C61]'
                }`}
              >
                Distinguished Faculty
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('administration')}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  activeTab === 'administration'
                    ? 'bg-[#0F2C61] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2C61]'
                }`}
              >
                Campus Administration
              </button>
            </div>

            {onViewAllFaculty && (
              <button
                onClick={() => onViewAllFaculty(activeTab === 'administration' ? 'administration' : 'all')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2C61] hover:text-[#a30f16] group transition-colors cursor-pointer shrink-0"
              >
                <span>View Full Directory</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile: Horizontal Moving Line */}
        <div data-reveal="card" data-reveal-delay="120" className="md:hidden w-full">
          <MobileFacultyCarousel onSelect={(faculty) => setSelectedFaculty(faculty)} />
        </div>

        {/* 
          Desktop: 4-Column Grid with STRICT EQUAL SIZING FOR BOTH FACULTY & ADMINISTRATION
          Both use aspect-[4/5] portrait frames, equal padding, equal dimensions
        */}
        <div className="hidden md:grid md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {displayedMembers.map((member, index) => {
            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{
                  duration: 0.78,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedFaculty(member)}
                className="group flex flex-col items-center text-center cursor-pointer p-2 sm:p-2.5 rounded-2xl bg-white hover:bg-slate-50/70 border border-slate-100 hover:border-slate-300 shadow-2xs hover:shadow-md transition-all duration-300 justify-between"
              >
                <div className="w-full">
                  {/* Strict Equal Aspect-[4/5] Portrait Frame */}
                  <div 
                    style={{ aspectRatio: '4/5', background: '#f1f5f9' }}
                    className="w-full aspect-[4/5] rounded-xl sm:rounded-2xl overflow-hidden bg-[#f1f5f9] border border-slate-200/90 shadow-2xs group-hover:shadow-md group-hover:border-[#0F2C61] transition-all duration-300 relative p-0 m-0"
                  >
                    <img src={optimizeImageUrl(member.photoUrl, { format: 'webp', quality: 82, width: 640 })}
                      alt={member.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        minHeight: '100%',
                        objectFit: 'cover',
                        objectPosition: member.objectPosition === 'object-center' ? 'center center' : 'top center',
                        background: '#f1f5f9'
                      }}
                      className={`absolute inset-0 w-full h-full object-cover block m-0 p-0 ${member.objectPosition || 'object-top'} ${
                        member.id === 'admin-muhammad-dilshad' || member.id === 'admin-romaisa-rehman'
                          ? 'scale-[1.10] origin-top transition-transform duration-500 ease-out group-hover:scale-[1.16]'
                          : `${member.imageTransform || ''} transition-transform duration-500 ease-out ${member.id === 'prof-abeer-aslam' ? '' : (member.imageTransform ? 'group-hover:scale-[1.33]' : 'group-hover:scale-105')}`
                      }`}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = member.fallbackPhotoUrl;
                      }}
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>

                  {/* Name & Designation */}
                  <div className="mt-3 px-1 w-full text-center">
                    <h3 className="font-['Playfair_Display',serif] text-sm sm:text-base lg:text-lg font-bold text-[#0F2C61] group-hover:text-[#a30f16] transition-colors leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-500 font-sans mt-0.5 font-medium line-clamp-1">
                      {member.cardDesignation || member.designation}
                    </p>
                  </div>
                </div>

                <div className="mt-2 text-[10px] font-mono font-semibold text-[#0F2C61] group-hover:text-[#a30f16] uppercase tracking-wider">
                  View Dossier →
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Faculty in Action: Cinematic Gallery (zero solo portraits) */}
      <div className="mt-12 border-t border-slate-100">
        <FacultyStickyGallery />
      </div>

      {/* Full Faculty Profile Dossier Modal (loaded on demand) */}
      {selectedFaculty && (
        <Suspense fallback={null}>
          <FacultyProfileModal
            faculty={selectedFaculty}
            isOpen={!!selectedFaculty}
            onClose={() => setSelectedFaculty(null)}
          />
        </Suspense>
      )}
    </section>
  );
};

export default FacultySection;
