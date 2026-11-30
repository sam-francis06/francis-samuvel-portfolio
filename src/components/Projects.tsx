import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem } from '../data/projects';
import { isSafeExternalUrl } from '../utils/portfolioFilters';
import { MOTION_EASE } from '../animations/motionConfig';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import TinyBrowserWidget from './TinyBrowserWidget';
import SectionSignpost from './SectionSignpost';

interface ProjectsProps {
  projects: ProjectItem[];
  reducedMotion?: boolean;
}

function getPosterTagline(project: ProjectItem): string {
  const cat = project.category.toLowerCase();
  if (cat.includes('cybercrime') || cat.includes('portal')) return 'Dual-Portal Security';
  if (cat.includes('soc')) return 'SOC & Threat Intel';
  if (cat.includes('log')) return 'Log Monitoring';
  return project.category.split('&')[0]?.trim() || 'Security Build';
}

function getPreviewHostLabel(project: ProjectItem): string {
  if (isSafeExternalUrl(project.website) && project.website) {
    try {
      const url = new URL(project.website);
      return `${url.hostname} · ${project.name}`;
    } catch {
      return project.name;
    }
  }
  if (isSafeExternalUrl(project.sourceCode) && project.sourceCode) {
    try {
      const url = new URL(project.sourceCode);
      return `${url.hostname}${url.pathname}`;
    } catch {
      return project.name;
    }
  }
  return `${project.name} · Preview`;
}

function getLiveActionLabel(website?: string): string {
  if (website?.includes('cliq.zoho.com')) return 'Live App';
  return 'Live Site';
}

export default function Projects({
  projects,
  reducedMotion = false,
}: ProjectsProps) {
  const [activeProjectId, setActiveProjectId] = useState<string>(projects[0]?.id ?? '');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const modalCloseButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  useBodyScrollLock(Boolean(selectedProject));

  const activeProject = useMemo(() => {
    return projects.find((p) => p.id === activeProjectId) ?? projects[0] ?? null;
  }, [projects, activeProjectId]);

  useEffect(() => {
    if (activeProject && activeProject.id !== activeProjectId) {
      setActiveProjectId(activeProject.id);
    }
  }, [activeProject, activeProjectId]);

  const openProjectModal = useCallback((project: ProjectItem) => {
    lastFocusedElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelectedProject(project);
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      lastFocusedElementRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const rafId = window.requestAnimationFrame(() => {
      modalCloseButtonRef.current?.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProjectModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject, closeProjectModal]);

  const hasLiveSite = activeProject ? isSafeExternalUrl(activeProject.website) : false;
  const hasSourceCode = activeProject ? isSafeExternalUrl(activeProject.sourceCode) : false;
  const activeIndex = activeProject
    ? Math.max(0, projects.findIndex((p) => p.id === activeProject.id))
    : 0;

  const stepProject = useCallback(
    (delta: number) => {
      if (projects.length <= 1) return;
      const nextIndex = (activeIndex + delta + projects.length) % projects.length;
      const nextProject = projects[nextIndex];
      if (nextProject) {
        setActiveProjectId(nextProject.id);
      }
    },
    [projects, activeIndex],
  );

  const handleSectionKeyDown = (e: ReactKeyboardEvent<HTMLElement>) => {
    if (selectedProject) return;
    const target = e.target as HTMLElement | null;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepProject(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepProject(-1);
    }
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      onKeyDown={handleSectionKeyDown}
      className="projects-section relative flex h-[100svh] max-h-[100svh] min-h-0 w-full flex-col overflow-hidden bg-[#000000] px-2.5 pt-[clamp(4.5rem,10svh,5.25rem)] pb-2 sm:px-4 sm:pt-[clamp(4.75rem,10svh,5.5rem)] sm:pb-2.5 min-[960px]:p-2.5 sm:min-[960px]:p-3 lg:p-3 min-[960px]:pt-[54px] lg:pt-[56px] min-[960px]:pb-2 lg:pb-2.5"
    >
      {/* Full-Bleed Ambient Blurred Backdrop Echoing Active Project Artwork */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {activeProject && (
            <motion.img
              key={`ambient-${activeProject.id}`}
              src={activeProject.image}
              alt=""
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.34 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.7, ease: MOTION_EASE }}
              className="h-full w-full scale-110 object-cover blur-[28px] brightness-[0.65] saturate-[0.9]"
            />
          )}
        </AnimatePresence>
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.48) 22%, rgba(0,0,0,0.52) 78%, #000000 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, transparent 24%, rgba(0,0,0,0.82) 100%)',
          }}
        />
      </div>

      <SectionSignpost
        label="PROJECTS"
        className="relative z-10 mx-auto mb-1.5 w-full max-w-[1440px] sm:mb-2 min-[960px]:mb-3.5"
      />

      {/* Main Floating Rounded Cinema Glassmorphism Showcase Window */}
      <div className="projects-showcase-window relative z-10 mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col overflow-hidden rounded-[18px] border border-[#EAE6E3]/20 bg-[#070707]/90 shadow-[0_36px_100px_-20px_rgba(0,0,0,0.98),inset_0_1px_0_rgba(248,245,242,0.28),inset_1px_0_0_rgba(234,230,227,0.1)] backdrop-blur-2xl sm:rounded-[22px] min-[960px]:justify-between lg:rounded-[24px]">
        {/* Upper Cinema Spotlight Stage */}
        <div className="projects-spotlight-stage relative flex w-full flex-1 min-h-0 flex-col justify-center py-2 sm:py-3 min-[960px]:py-1 lg:py-1.5">
          {/* Atmospheric Blurred Project Glow Inside Stage */}
          <AnimatePresence mode="wait">
            {activeProject && (
              <motion.div
                key={`stage-bg-${activeProject.id}`}
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 0.24 }}
                exit={reducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.55, ease: MOTION_EASE }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <img
                  src={activeProject.image}
                  alt=""
                  className="h-full w-full scale-105 object-cover object-center blur-xl brightness-[0.55]"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle Obsidian Stage Depth Scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(6,6,6,0.96) 0%, rgba(6,6,6,0.88) 46%, rgba(6,6,6,0.68) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,6,6,0.45) 0%, rgba(6,6,6,0.12) 45%, #060606 100%)',
            }}
          />

          {/* Subtle Diagonal Specular Glass Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(132deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.015) 26%, transparent 52%)',
            }}
          />

          {/* 2-Column Spotlight Stage: Narrative & Contribution (Left 5 cols) + Large Crisp Preview Frame (Right 7 cols) */}
          <div className="projects-spotlight-grid relative z-20 grid min-h-0 grid-cols-1 items-center gap-6 px-5 py-2 sm:px-8 min-[960px]:grid-cols-12 min-[960px]:gap-8 min-[960px]:px-9 lg:gap-10 lg:px-11">
            {activeProject ? (
              <>
                {/* Left Column: Title, Clean Metadata, Full Summary, Contribution & Actions */}
                <div className="project-spotlight-copy min-[960px]:col-span-5 xl:col-span-5 min-[960px]:min-h-0 flex flex-col justify-center">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C8C3C0]/75 sm:text-[10.5px]">
                    Project {activeProject.index} · Featured Build
                  </p>

                  <h2
                    id="projects-heading"
                    className="mt-1.5 font-display text-[clamp(1.75rem,min(3vw,4.2vh),2.8rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-[#F4F1EE] drop-shadow-[0_6px_24px_rgba(0,0,0,0.85)] [text-wrap:balance]"
                  >
                    {activeProject.name}
                  </h2>

                  {/* Clean Dot-Separated Metadata Row */}
                  <div className="project-spotlight-metadata mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium sm:text-[12.5px]">
                    <span className="text-[#D6D1CE]/92">{activeProject.category}</span>
                    <span aria-hidden="true" className="text-[#A09B99]/45">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#22FF66] tabular-nums">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#22FF66]" />
                      {activeProject.securityTools.length} Security Tools
                    </span>
                    {activeProject.timeframe && (
                      <>
                        <span aria-hidden="true" className="text-[#A09B99]/45">
                          ·
                        </span>
                        <span className="font-mono text-[11px] text-[#F0ECE9] tabular-nums sm:text-[11.5px]">
                          {activeProject.timeframe}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Summary Description */}
                  <p className="project-summary-text mt-2.5 max-w-[580px] line-clamp-3 text-[12.5px] leading-[1.5] text-[#E2DDD9]/92 sm:text-[13px] lg:text-[13.5px]">
                    {activeProject.description}
                  </p>

                  {/* Personal Contribution Highlight */}
                  <div className="project-contribution-text mt-2.5 max-w-[580px] border-l-2 border-[#EAE6E3]/30 pl-3">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#A09B99]">
                      My Contribution
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-[1.42] text-[#D6D1CE]/86 sm:text-[12px] lg:text-[12.5px]">
                      {activeProject.contribution}
                    </p>
                  </div>

                  {/* Clean Typographic Tech Stack Metadata */}
                  <div className="project-tech-list mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-[#C8C3C0]/80">
                    {activeProject.technologies.slice(0, 3).map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-[#A09B99]/55">
                            ·
                          </span>
                        )}
                        <span>{tech}</span>
                      </span>
                    ))}
                    {activeProject.technologies.length > 3 && (
                      <span className="font-mono text-[10px] text-[#A09B99]">
                        +{activeProject.technologies.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Primary Action Row */}
                  <div className="project-spotlight-actions mt-3.5 flex flex-wrap items-center gap-2.5 sm:gap-3 min-[960px]:mt-4">
                    {hasLiveSite ? (
                      <a
                        href={activeProject.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 touch-manipulation items-center gap-2 whitespace-nowrap rounded-full bg-[#EAE6E3] px-5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#000000] shadow-[0_12px_28px_-10px_rgba(234,230,227,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] active:scale-[0.98]"
                      >
                        <span>{getLiveActionLabel(activeProject.website)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openProjectModal(activeProject)}
                        className="inline-flex h-11 touch-manipulation items-center gap-2 whitespace-nowrap rounded-full bg-[#EAE6E3] px-5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#000000] shadow-[0_12px_28px_-10px_rgba(234,230,227,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] active:scale-[0.98]"
                      >
                        <span>Inspect Build</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {hasLiveSite && (
                      <button
                        type="button"
                        onClick={() => openProjectModal(activeProject)}
                        className="inline-flex h-11 touch-manipulation items-center gap-2 whitespace-nowrap rounded-full border border-[#EAE6E3]/28 bg-[#0A0A0A]/55 px-4 text-[11.5px] font-medium text-[#EAE6E3] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EAE6E3]/55 hover:bg-[#EAE6E3]/14 active:scale-[0.98]"
                      >
                        <span>Project Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {hasSourceCode && (
                      <a
                        href={activeProject.sourceCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9.5 touch-manipulation items-center gap-2 whitespace-nowrap rounded-full border border-[#EAE6E3]/28 bg-[#0A0A0A]/55 px-4.5 text-[11.5px] font-medium text-[#EAE6E3] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EAE6E3]/55 hover:bg-[#EAE6E3]/14 active:scale-[0.98] sm:h-10"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Source Code</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Column: Tiny Browser Widget from Uiverse.io */}
                <div className="project-spotlight-preview flex min-w-0 justify-center min-[960px]:col-span-7 xl:col-span-7 min-[960px]:items-center min-[960px]:justify-end min-[960px]:min-h-0">
                  <TinyBrowserWidget
                    project={activeProject}
                    reducedMotion={reducedMotion}
                    onOpenDetails={openProjectModal}
                  />
                </div>
              </>
            ) : (
              <div className="min-[960px]:col-span-12">
                <h2
                  id="projects-heading"
                  className="font-display text-3xl font-bold text-[#F0ECE9]"
                >
                  Featured Security Builds
                </h2>
                <p className="mt-2 text-sm text-[#A09B99]">
                  No projects match the current filter.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Lower Dark Cinema Poster Shelf */}
        <div className="project-build-shelf relative z-20 shrink-0 border-t border-[#EAE6E3]/10 bg-[#060606] px-5 pb-3 pt-2 sm:px-8 sm:pb-3.5 sm:pt-2.5 min-[960px]:px-9 min-[960px]:pb-2.5 min-[960px]:pt-2 lg:px-11 lg:pb-3 lg:pt-2.5">
          <div className="mb-2 flex items-center justify-between gap-3 min-[960px]:mb-2.5">
            <div>
              <h3 className="font-display text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#F0ECE9] sm:text-[13px]">
                Featured Builds
              </h3>
              <p className="project-carousel-hint mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#8F8984] sm:hidden">
                Swipe to browse
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {projects.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepProject(-1)}
                    aria-label="Previous project"
                    className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-[#EAE6E3]/18 bg-[#0D0C0C] text-[#C8C3C0] transition-colors hover:border-[#EAE6E3]/45 hover:text-[#FFFFFF] active:scale-95 sm:h-10 sm:w-10"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepProject(1)}
                    aria-label="Next project"
                    className="inline-flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-[#EAE6E3]/18 bg-[#0D0C0C] text-[#C8C3C0] transition-colors hover:border-[#EAE6E3]/45 hover:text-[#FFFFFF] active:scale-95 sm:h-10 sm:w-10"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
              <span className="font-mono text-[11px] text-[#8F8984] tabular-nums">
                {projects.length > 0
                  ? `${String(activeIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`
                  : '00 / 00'}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3.5 min-[960px]:flex-row min-[960px]:items-stretch min-[960px]:justify-between min-[960px]:gap-5 lg:gap-6">
            <div className="project-poster-track -mx-4 flex flex-1 snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 py-1 scroll-px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 min-[960px]:flex-1 min-[960px]:max-w-[960px] xl:max-w-[1020px] lg:gap-5 [&::-webkit-scrollbar]:hidden">
              {projects.map((project) => {
                const isSelected = activeProject?.id === project.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    data-testid="project-card"
                    data-project-id={project.id}
                    data-active={isSelected ? 'true' : 'false'}
                    onClick={() => setActiveProjectId(project.id)}
                    aria-pressed={isSelected}
                    aria-label={`Spotlight ${project.name}`}
                    className={`project-poster-hover group relative flex aspect-[16/10] min-h-[120px] w-[68%] min-w-[210px] max-w-[260px] shrink-0 snap-start touch-manipulation flex-col justify-end overflow-hidden rounded-[14px] text-left active:scale-[0.98] sm:min-h-0 sm:w-full sm:min-w-0 sm:max-w-none min-[960px]:aspect-auto ${
                      isSelected
                        ? '-translate-y-0.5 border border-[#EAE6E3]/85 shadow-[inset_0_1px_0_rgba(248,245,242,0.4),0_0_24px_-6px_rgba(234,230,227,0.36),0_18px_36px_-14px_rgba(0,0,0,0.92)]'
                        : 'border border-[#EAE6E3]/16 hover:border-[#EAE6E3]/45'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover object-top opacity-80 transition-[opacity,transform] duration-500 ease-out group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(6,6,6,0.26) 0%, rgba(6,6,6,0.32) 30%, rgba(6,6,6,0.62) 58%, rgba(6,6,6,0.8) 100%)',
                      }}
                    />

                    {/* Subtle Cinematic Silver Rim Sheen on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[14px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(244,241,238,0.16) 0%, rgba(234,230,227,0.03) 34%, transparent 62%)',
                      }}
                    />

                    {/* Top-Left Index Mark */}
                    <span className="absolute left-2.5 top-2.5 z-10 rounded-md border border-[#EAE6E3]/22 bg-[#060606]/65 px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.12em] text-[#EAE6E3] backdrop-blur-md">
                      {project.index}
                    </span>

                    {/* Poster Title Lockup */}
                    <div className="project-poster-caption relative z-10 overflow-hidden rounded-b-[13px] border-t border-[#EAE6E3]/16 bg-[#060606]/80 px-3 py-2 backdrop-blur-sm sm:px-3.5 sm:py-2.5">
                      <p className="truncate font-display text-[12.5px] font-bold uppercase tracking-[0.02em] text-[#F4F1EE] sm:text-[13.5px]">
                        {project.name}
                      </p>
                      <p className="mt-0.5 truncate text-[10.5px] text-[#D6D1CE] sm:text-[11.5px]">
                        {getPosterTagline(project)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Balanced Right-Side Active Build Brief & Controls (Desktop) */}
            {activeProject && (
              <div className="hidden min-[960px]:flex min-[960px]:w-[310px] lg:w-[370px] xl:w-[420px] shrink-0 self-stretch flex-col justify-between rounded-[14px] border border-[#EAE6E3]/12 bg-[#0B0B0B]/85 p-3.5 lg:p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8F8984]">
                      Key Highlight · {activeProject.index}
                    </span>
                    <span className="font-mono text-[10px] text-[#8F8984]">
                      ← / → Keys
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-[1.45] text-[#D6D1CE]/95 font-normal">
                    {activeProject.features[0]}
                  </p>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-[#EAE6E3]/10 pt-2">
                  <span className="truncate font-mono text-[10.5px] text-[#A09B99]">
                    {activeProject.features.length} Features · {activeProject.technologies.length} Tech
                  </span>
                  <button
                    type="button"
                    onClick={() => openProjectModal(activeProject)}
                    className="inline-flex shrink-0 touch-manipulation items-center gap-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#EAE6E3] transition-colors hover:text-[#FFFFFF]"
                  >
                    <span>Breakdown</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/80 p-4 backdrop-blur-md overscroll-none"
            onClick={closeProjectModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent="true"
              className="project-glass-modal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-[28px] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#EAE6E3]/14 pb-5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A09B99]">
                    {selectedProject.index} · {selectedProject.category}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 font-display text-2xl font-bold text-[#F0ECE9] sm:text-3xl"
                  >
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  ref={modalCloseButtonRef}
                  type="button"
                  onClick={closeProjectModal}
                  aria-label="Close project details"
                  className="inline-flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border border-[#EAE6E3]/18 bg-[#EAE6E3]/[0.06] text-[#A09B99] transition-colors hover:border-[#EAE6E3]/40 hover:text-[#FFFFFF] sm:h-10 sm:w-10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div className="overflow-hidden rounded-2xl border border-[#EAE6E3]/18 bg-[#0D0D0D]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>

                <p className="text-sm leading-relaxed text-[#D6D1CE]/90">
                  {selectedProject.overview}
                </p>

                <div className="rounded-2xl border border-[#EAE6E3]/14 bg-[#070707]/65 p-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A09B99]">
                    Personal contribution
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#E2DDD9]/90">
                    {selectedProject.contribution}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {selectedProject.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2.5 rounded-xl border border-[#EAE6E3]/12 bg-[#070707]/60 px-3.5 py-2.5 text-xs text-[#D6D1CE]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#EAE6E3]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A09B99]">
                    Security tools & stack
                  </h4>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {selectedProject.securityTools.map((tool) => (
                      <div
                        key={tool.name}
                        className="rounded-2xl border border-[#EAE6E3]/12 bg-[#070707]/65 p-3.5"
                      >
                        <p className="font-display text-xs font-semibold text-[#F0ECE9]">
                          {tool.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#A09B99]">{tool.role}</p>
                        <p className="mt-2 text-[11px] leading-relaxed text-[#C8C3C0]/85">
                          {tool.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {(isSafeExternalUrl(selectedProject.website) ||
                  isSafeExternalUrl(selectedProject.sourceCode)) && (
                  <div className="flex flex-wrap justify-end gap-3 border-t border-[#EAE6E3]/14 pt-5">
                    {isSafeExternalUrl(selectedProject.sourceCode) && (
                      <a
                        href={selectedProject.sourceCode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-full border border-[#EAE6E3]/25 bg-[#0A0A0A]/60 px-5 py-2.5 text-xs font-semibold text-[#EAE6E3] hover:border-[#EAE6E3]/50 hover:bg-[#EAE6E3]/12 sm:min-h-10"
                      >
                        <Code2 className="h-4 w-4" aria-hidden="true" />
                        <span>View source</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    {isSafeExternalUrl(selectedProject.website) && (
                      <a
                        href={selectedProject.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-full bg-[#EAE6E3] px-5 py-2.5 text-xs font-semibold text-[#000000] hover:bg-[#FFFFFF] sm:min-h-10"
                      >
                        <span>
                          {selectedProject.website?.includes('cliq.zoho.com')
                            ? 'Open live app'
                            : 'Open live site'}
                        </span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
