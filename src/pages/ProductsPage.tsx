import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  MapPin,
  ArrowUpRight,
  X,
  ExternalLink,
} from 'lucide-react';
import { useCursor } from '../context/CursorContext';
import { useNavigation } from '../context/NavigationContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import {
  PORTFOLIO_PROJECTS,
  ALL_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/portfolioData';

// Individual object-fit and object-position tuning per project across all categories
// to display full architectural elevations in consistent 3:4 portrait format without cropping key features
const getProjectImageStyle = (
  projectId: string
): { objectFit: 'contain' | 'cover'; objectPosition: string; background?: string } => {
  switch (projectId) {
    // ─────────────────────────────────────────────────────────────
    // DELIVERED PROJECTS
    // ─────────────────────────────────────────────────────────────
    case 'vastu':
      // Vaswani Vastu: Slender 18-storey tower.
      // object-fit: contain preserves 100% of the building height from ground car to curved apex roof cap with zero cropping.
      return { objectFit: 'contain', objectPosition: 'center center', background: '#F4F1EA' };

    case '36-ab':
      // Vaswani 36 AB: Natively 3:4 portrait photograph (1760x2352).
      // Fills the 3:4 container with object-cover, aligned to 50% 4% to showcase the distinctive architectural crown fins and 108 logo.
      return { objectFit: 'cover', objectPosition: '50% 4%' };

    case 'sea-garden':
      // Vaswani Sea Garden: Natively 3:4 portrait (896x1200).
      // object-cover aligned to 50% 10% to display the green V apex emblem, cutout cantilever terrace, and sandstone elevation.
      return { objectFit: 'cover', objectPosition: '50% 10%' };

    case 'ira-chhaya':
      // Vaswani IRA Chhaya: High-res 3:4 portrait architectural photograph (1760x2352).
      // object-cover aligned to 50% 3% showcasing the signature lush rooftop sky garden, geometric solar louvers, and full elevation.
      return { objectFit: 'cover', objectPosition: '50% 3%' };

    case 'hamara-ghar':
      // Vaswani Hamara Ghar: High-res portrait architectural photograph (1760x2062).
      // Fills 3:4 container with object-cover aligned to 50% 3% showcasing complete vertical elevation, rooftop balconies, and lush ground landscaping.
      return { objectFit: 'cover', objectPosition: '50% 3%' };

    case 'exotica':
      // Vaswani Exotica: High-res 3:4 portrait architectural photograph (1760x2352).
      // object-cover aligned to 50% 2% showcasing the iconic circular cutout roof canopy, sky trellis, and multi-tier facade.
      return { objectFit: 'cover', objectPosition: '50% 2%' };

    case 'belvedere':
      // Vaswani Belvedere: Natively 3:4 portrait (896x1200).
      // object-cover aligned to 50% 8% displaying the cascading curved Art-Deco balconies and upper roof parapet.
      return { objectFit: 'cover', objectPosition: '50% 8%' };

    // ─────────────────────────────────────────────────────────────
    // RECENTLY HANDED OVER PROJECTS
    // ─────────────────────────────────────────────────────────────
    case 'vista-one':
      // Vista One: Natively 3:4 portrait photograph (896x1200).
      // Showcases the 19-storey architectural elevation and podium facade with clear focus on the tower.
      return { objectFit: 'cover', objectPosition: '50% 10%' };

    case 'avania-delivered':
      // Avania: High-res 3:4 portrait architectural photograph (1493x2000).
      // Focused on the multi-storey residential elevation, balconies, and upper terrace lines.
      return { objectFit: 'cover', objectPosition: '50% 8%' };

    case 'bel-air':
      // Bel Air: Natively 3:4 portrait photograph (896x1200).
      // Showcases the 14-storey boutique elevation with complete roofline and facade geometry.
      return { objectFit: 'cover', objectPosition: '50% 8%' };

    // ─────────────────────────────────────────────────────────────
    // RISING NOW PROJECTS
    // ─────────────────────────────────────────────────────────────
    case 'seascape':
      // Seascape: Natively 3:4 portrait photograph (896x1200).
      // Coastal sky villa high-rise illuminated at twilight overlooking the sea.
      return { objectFit: 'cover', objectPosition: '50% 18%' };

    case 'verano-montclaire':
      // Verano / Montclaire: Contemporary residence with architectural tree and upper storey facade.
      return { objectFit: 'cover', objectPosition: '42% 35%' };

    case 'viona':
      // Viona: Contemporary high-end residence interior showcasing living room and courtyard terrace.
      return { objectFit: 'cover', objectPosition: '45% 65%' };

    default:
      return { objectFit: 'cover', objectPosition: 'center center', background: '#F4F1EA' };
  }
};

export const ProductsPage: React.FC = () => {
  const { setCursorVariant, resetCursor } = useCursor();
  const { openEnquiryDrawer } = useNavigation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] =
    useState<PortfolioCategory>('Rising now');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  const TABS: { id: PortfolioCategory; label: string }[] = [
    { id: 'Rising now', label: 'Rising now' },
    { id: 'Recently handed over', label: 'Recently Handed Over' },
    { id: 'Delivered', label: 'Delivered' },
  ];

  const getCategoryCount = (catId: PortfolioCategory) =>
    PORTFOLIO_PROJECTS.filter((p) => p.category === catId).length;

  const luxuryEase = [0.16, 1, 0.3, 1] as const;

  // Sync tab and project modal if query params are provided in URL
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam) {
      const normalized = tabParam.toLowerCase().replace(/[-_]/g, ' ');
      if (normalized.includes('recently')) {
        setActiveTab('Recently handed over');
      } else if (normalized.includes('delivered')) {
        setActiveTab('Delivered');
      } else if (normalized.includes('rising')) {
        setActiveTab('Rising now');
      }
    }

    const projectParam = searchParams.get('project');
    if (projectParam) {
      const match = ALL_PROJECTS.find(
        (p) => p.id === projectParam || p.id.toLowerCase() === projectParam.toLowerCase()
      );
      if (match) {
        if (match.category === 'Recently handed over') {
          navigate(`/projects/${match.id}`);
        } else {
          setSelectedProject(match);
          setActiveTab(match.category);
        }
      }
    }
  }, [searchParams, navigate]);

  const { stop: stopLenis, start: startLenis } = useSmoothScroll();
  const modalScrollRef = useRef<HTMLDivElement>(null);

  // Escape key listener & body scroll lock & Lenis pause for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      stopLenis();
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      startLenis();
    };
  }, [selectedProject, stopLenis, startLenis]);

  const displayedProjects = PORTFOLIO_PROJECTS.filter(
    (p) => p.category === activeTab
  );

  const handleCardClick = (project: PortfolioProject) => {
    if (project.category === 'Delivered') {
      setSelectedProject(project);
    } else if (project.externalUrl) {
      window.open(project.externalUrl, '_blank', 'noopener,noreferrer');
    } else if (project.category === 'Recently handed over') {
      navigate(`/projects/${project.id}`);
    } else {
      navigate(`/projects/${project.id}`);
    }
  };

  return (
    <div className="w-full bg-transparent text-[#1C443B] pt-36 sm:pt-40 lg:pt-48 pb-20 select-none">
      <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {/* ========================================================================= */}
        {/* PORTFOLIO SHOWCASE & CATEGORY TABS                                        */}
        {/* ========================================================================= */}
        <section className="w-full space-y-8 sm:space-y-10">
          {/* Header Strip with Category Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#1C443B]/10 pb-6 pt-2 sm:pt-4">
            <div>
              <h2 className="font-editorial text-[39px] md:text-[48px] lg:text-[58px] font-light text-[#1C443B] tracking-tight leading-[1.1]">
                Our Projects
              </h2>
            </div>

            {/* Three Categories Preserved in requested order: Rising now / Recently Handed Over / Delivered */}
            <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-[#1C443B]/[0.04] border border-[#1C443B]/10 backdrop-blur-sm shadow-[inset_0_1px_3px_rgba(28,68,59,0.04)]">
              {TABS.map(({ id, label }) => {
                const isActive = activeTab === id;
                const count = getCategoryCount(id);
                return (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    onMouseEnter={() => setCursorVariant('pointer')}
                    onMouseLeave={resetCursor}
                    className={`relative flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-sans text-[12px] sm:text-[13px] md:text-[14px] tracking-[0.06em] font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-[#FAF8F5]'
                        : 'text-[#1C443B]/70 hover:text-[#1C443B] hover:bg-[#1C443B]/[0.05]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activePortfolioTabPill"
                        className="absolute inset-0 rounded-full bg-[#1C443B] shadow-[0_4px_14px_rgba(28,68,59,0.22)] border border-[#8E6B47]/30"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                    <span
                      className={`relative z-10 text-[12px] sm:text-[12px] font-mono px-2 py-0.5 rounded-full transition-colors ${
                        isActive
                          ? 'bg-[#8E6B47]/30 text-[#E8DFD1] border border-[#8E6B47]/30'
                          : 'bg-[#1C443B]/[0.07] text-[#1C443B]/60'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Projects Grid: 3 columns desktop, 2 columns tablet, 1 column mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 lg:gap-8">
            {displayedProjects.map((project) => {
              const projectImageStyle = getProjectImageStyle(project.id);

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, ease: luxuryEase }}
                  onClick={() => handleCardClick(project)}
                  onMouseEnter={() => setCursorVariant('pointer')}
                  onMouseLeave={resetCursor}
                  className="group rounded-[24px] sm:rounded-[28px] overflow-hidden bg-white border border-[#1C443B]/10 hover:border-[#1C443B]/30 hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col justify-between"
                >
                  {/* 1. Large Architectural Photograph (Universal 3:4 Vertical Portrait ~65-70% of Card) */}
                  <div className="relative w-full aspect-[3/4] bg-[#F4F1EA] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className={`w-full h-full ${
                        projectImageStyle.objectFit === 'contain'
                          ? 'object-contain'
                          : 'object-cover'
                      } transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
                      style={{
                        objectPosition: projectImageStyle.objectPosition,
                        backgroundColor: projectImageStyle.background || '#F4F1EA',
                      }}
                      loading="lazy"
                    />

                    {/* Status / Delivered Badge on Top-Left Corner */}
                    <div className="absolute top-3.5 left-3.5 z-20">
                      <span className="font-sans text-[12px] tracking-wider uppercase text-white font-medium px-3.5 py-1.5 rounded-full bg-[#1C443B]/90 backdrop-blur-md border border-white/20 shadow-xs">
                        {project.badge || project.status}
                      </span>
                    </div>

                    {/* Corner Action Icon */}
                    <div className="absolute top-3.5 right-3.5 z-20 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md text-[#1C443B] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-[#1C443B] group-hover:text-white transition-all duration-300 shadow-xs">
                      {project.externalUrl ? (
                        <ExternalLink className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      )}
                    </div>
                  </div>

                  {/* Card Text Section — Minimal, Understated & Image-Supporting (~30-35% of Card) */}
                  <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between bg-white">
                    <div className="space-y-1">
                      {/* 2. Project Name */}
                      <h3 className="font-editorial text-[24px] sm:text-[26px] lg:text-[28px] font-light text-[#1C443B] group-hover:text-[#8E6B47] transition-colors leading-[1.15] tracking-tight">
                        {project.name}
                      </h3>

                      {/* 3. Location */}
                      <div className="flex items-center gap-1.5 text-[13px] sm:text-[13.5px] font-sans text-[#1C443B]/65">
                        <MapPin className="w-3.5 h-3.5 text-[#8E6B47] shrink-0" />
                        <span>{project.location}</span>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      {/* 4. Year of Possession (Delivered) */}
                      {project.category === 'Delivered' && (
                        <div className="pt-2.5 border-t border-[#1C443B]/10 flex items-center justify-between text-[12px] sm:text-[12.5px] font-sans">
                          <span className="text-[#1C443B]/55 font-medium">Year of Possession</span>
                          <span className="font-semibold text-[#1C443B] font-mono tracking-tight text-[13px]">
                            {project.year || project.completedYear}
                          </span>
                        </div>
                      )}

                      {/* Recently handed over Specific Info */}
                      {project.category === 'Recently handed over' && (
                        <div className="space-y-1 pt-2.5 border-t border-[#1C443B]/10 text-[12px] sm:text-[12.5px] font-sans text-[#1C443B]/80">
                          {project.buildingHeight && (
                            <div className="font-medium text-[#1C443B]">
                              Building Height: {project.buildingHeight}
                            </div>
                          )}
                          {project.completedYear && (
                            <div className="flex items-center justify-between">
                              <span className="text-[#1C443B]/60">Completed:</span>
                              <span className="font-medium text-[#1C443B]">{project.completedYear}</span>
                            </div>
                          )}
                          {project.occupancyCertificate && (
                            <div className="text-[11.5px] text-[#1C443B]/70 flex items-center justify-between">
                              <span>Occupancy Certificate:</span>
                              <span className="font-medium text-emerald-800">{project.occupancyCertificate}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Rising now Specific Info */}
                      {project.category === 'Rising now' && project.bedrooms && (
                        <div className="pt-2.5 border-t border-[#1C443B]/10 flex items-center justify-between text-[12px] sm:text-[12.5px] font-sans">
                          <span className="text-[#1C443B]/60 font-medium">Configuration</span>
                          <span className="font-semibold text-[#1C443B]">
                            {project.bedrooms}
                          </span>
                        </div>
                      )}

                      {/* 5. View Project Details Link */}
                      <div className="pt-2 border-t border-[#1C443B]/10 text-[12px] sm:text-[12.5px] font-sans font-medium text-[#1C443B] group-hover:text-[#8E6B47] flex items-center justify-between transition-colors">
                        <span>
                          {project.externalUrl
                            ? 'Visit Seascape Website'
                            : project.category === 'Recently handed over'
                            ? 'Explore Project Landing Page'
                            : project.category === 'Delivered'
                            ? 'View Project Details'
                            : 'View Details'}
                        </span>
                        <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>

      {/* ========================================================================= */}
      {/* DETAILED PROJECT INFORMATION MODAL                                        */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
            onWheel={(e) => {
              if (modalScrollRef.current) {
                modalScrollRef.current.scrollTop += e.deltaY;
              }
            }}
          >
            {/* Subtle overlay backdrop with click-outside to close */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#1C443B]/70 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Container */}
            <motion.div
              ref={modalScrollRef}
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              onWheel={(e) => {
                e.stopPropagation();
              }}
              initial={{ opacity: 0, y: 25, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.35, ease: luxuryEase }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain bg-[#FAF8F5] text-[#1C443B] rounded-[28px] sm:rounded-[32px] shadow-2xl p-6 sm:p-9 md:p-10 z-10 border border-[#1C443B]/15"
            >
              {/* Close Button in top-right */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 sm:top-6 sm:right-6 p-2.5 rounded-full text-[#1C443B]/60 hover:text-[#1C443B] hover:bg-[#1C443B]/10 transition-colors cursor-pointer z-20"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header: Project Name & Location */}
              <div className="space-y-2 mb-5 pr-10">
                <span className="font-sans text-[12px] sm:text-[12px] tracking-[0.2em] uppercase text-[#8E6B47] font-semibold block">
                  {selectedProject.category} • {selectedProject.year || selectedProject.completedYear}
                </span>
                <h3 className="font-editorial text-[37px] sm:text-[45px] md:text-[52px] font-light text-[#1C443B] leading-[1.1] tracking-tight">
                  {selectedProject.name}
                </h3>
                <div className="flex items-start gap-2 text-[14px] sm:text-[15px] font-sans text-[#1C443B]/75 pt-1">
                  <MapPin className="w-4 h-4 text-[#8E6B47] shrink-0 mt-0.5" />
                  <span>{selectedProject.location}</span>
                </div>
              </div>

              {/* Vertical Architectural Project Elevation Showcase */}
              <div className="w-full max-w-[460px] sm:max-w-[480px] mx-auto aspect-[3/4] sm:aspect-[4/5] max-h-[500px] sm:max-h-[540px] rounded-[22px] sm:rounded-[26px] overflow-hidden mb-6 bg-[#ECE8DF] border border-[#1C443B]/12 flex items-center justify-center relative p-3 sm:p-4 shadow-[inset_0_2px_8px_rgba(28,68,59,0.04)]">
                <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/90 via-[#ECE8DF] to-[#E2DDD2] pointer-events-none" />
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="relative z-10 w-full h-full object-contain object-center rounded-[16px] drop-shadow-sm transition-transform duration-500 hover:scale-[1.01]"
                  loading="eager"
                />
              </div>

              {/* Structured Project Details */}
              <div className="mb-6">
                <div className="bg-white/85 rounded-[22px] border border-[#1C443B]/10 divide-y divide-[#1C443B]/10 overflow-hidden font-sans text-[14px] sm:text-[15px]">
                  {/* Project Name */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 sm:px-6 py-3.5">
                    <span className="text-[#1C443B]/65 font-medium">Project Name</span>
                    <span className="font-semibold text-[#1C443B]">{selectedProject.name}</span>
                  </div>

                  {/* Location */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 sm:px-6 py-3.5">
                    <span className="text-[#1C443B]/65 font-medium shrink-0">Location</span>
                    <span className="font-semibold text-[#1C443B] text-left sm:text-right">
                      {selectedProject.location}
                    </span>
                  </div>

                  {/* Configuration */}
                  {selectedProject.configuration && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 sm:px-6 py-3.5">
                      <span className="text-[#1C443B]/65 font-medium">Configuration</span>
                      <span className="font-semibold text-[#1C443B]">{selectedProject.configuration}</span>
                    </div>
                  )}

                  {/* Storeys / Elevation */}
                  {selectedProject.storeys && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 sm:px-6 py-3.5">
                      <span className="text-[#1C443B]/65 font-medium">Elevation</span>
                      <span className="font-semibold text-[#1C443B]">{selectedProject.storeys}</span>
                    </div>
                  )}

                  {/* Commencement Certificate (CC) */}
                  {selectedProject.commencementCertificate && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 sm:px-6 py-3.5">
                      <span className="text-[#1C443B]/65 font-medium">Commencement Certificate (CC)</span>
                      <span className="font-semibold text-[#1C443B]">
                        {selectedProject.commencementCertificate}
                      </span>
                    </div>
                  )}

                  {/* Occupancy Certificate (OC) */}
                  {selectedProject.occupancyCertificate && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 sm:px-6 py-3.5">
                      <span className="text-[#1C443B]/65 font-medium">Occupancy Certificate (OC)</span>
                      <span className="font-semibold text-[#1C443B]">
                        {selectedProject.occupancyCertificate}
                      </span>
                    </div>
                  )}

                  {/* Starting Year (where provided) */}
                  {selectedProject.constructionStart && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 sm:px-6 py-3.5">
                      <span className="text-[#1C443B]/65 font-medium">Starting</span>
                      <span className="font-semibold text-[#1C443B]">{selectedProject.constructionStart}</span>
                    </div>
                  )}

                  {/* Possession Date (where provided) */}
                  {selectedProject.possessionDate && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 sm:px-6 py-3.5">
                      <span className="text-[#1C443B]/65 font-medium">Possession</span>
                      <span className="font-semibold text-[#1C443B]">{selectedProject.possessionDate}</span>
                    </div>
                  )}

                  {/* MahaRERA Registration Number (where provided) */}
                  {selectedProject.reraNumber && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-5 sm:px-6 py-3.5 bg-[#8E6B47]/[0.03]">
                      <span className="text-[#1C443B]/65 font-medium">MahaRERA Registration No.</span>
                      <span className="font-semibold text-[#8E6B47] font-mono tracking-wider">
                        {selectedProject.reraNumber}
                      </span>
                    </div>
                  )}

                  {/* Amenities (where provided) */}
                  {selectedProject.amenities && selectedProject.amenities.length > 0 && (
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 px-5 sm:px-6 py-3.5">
                      <span className="text-[#1C443B]/65 font-medium shrink-0">Amenities</span>
                      <span className="font-medium text-[#1C443B] text-left sm:text-right">
                        {selectedProject.amenities.join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#1C443B]/15">
                {selectedProject.externalUrl ? (
                  <a
                    href={selectedProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C443B] hover:bg-[#1C3D35] text-white font-sans text-[13px] sm:text-[14px] tracking-wide uppercase font-semibold transition-all cursor-pointer shadow-sm"
                  >
                    <span>Visit Official Seascape Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      openEnquiryDrawer();
                    }}
                    className="px-7 py-3.5 rounded-full bg-[#1C443B] hover:bg-[#1C3D35] text-white font-sans text-[13px] sm:text-[14px] tracking-wide uppercase font-semibold transition-all cursor-pointer shadow-sm"
                  >
                    Enquire About {selectedProject.name}
                  </button>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="font-sans text-[13px] tracking-wide uppercase text-[#1C443B]/70 hover:text-[#1C443B] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
