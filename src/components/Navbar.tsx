import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { profile } from '../data/profile';
import { MOTION_EASE } from '../animations/motionConfig';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Skills' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const syncNavigationState = () => {
      setScrolled(window.scrollY > 80);

      const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (reachedBottom) {
        setActiveSection('contact');
        return;
      }

      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      const thresholdY = Math.min(window.innerHeight * 0.35, 280);
      let current = 'home';
      for (const item of NAV_ITEMS) {
        if (item.id === 'home') continue;
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    syncNavigationState();
    window.addEventListener('scroll', syncNavigationState, { passive: true });
    window.addEventListener('resize', syncNavigationState, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncNavigationState);
      window.removeEventListener('resize', syncNavigationState);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setMobileOpen(false);
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const notchFill = scrolled ? '#0D0C0C' : '#000000';

  return (
    <header
      data-testid="site-navbar"
      data-scrolled={scrolled ? 'true' : 'false'}
      data-active-section={activeSection}
      className="pointer-events-none fixed inset-x-0 top-0 z-40"
    >
      {/* Subtle top-edge gradient scrim on lower sections so content glides cleanly beneath the persistent notch */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#000000]/92 via-[#000000]/50 to-transparent transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Unified Persistent Hero-Style Top Frame Rail + Inverted-Corner Centered Notch */}
      <div
        className={`relative flex flex-col items-center transition-[filter] duration-300 ${
          scrolled
            ? 'drop-shadow-[0_1px_0_#232323] drop-shadow-[0_14px_28px_rgba(0,0,0,0.95)]'
            : ''
        }`}
      >
        {/* Continuous top bezel matching Hero's exact outer matte frame padding */}
        <div
          aria-hidden="true"
          className={`h-2.5 w-full transition-colors duration-300 sm:h-3.5 lg:h-4 ${
            scrolled ? 'bg-[#0D0C0C]' : 'bg-[#000000]'
          }`}
        />

        {/* Centered Signature Inverted-Corner Matte Notch */}
        <div className="pointer-events-auto -mt-px flex items-start justify-center px-3">
          {/* Left concave inverted fillet */}
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="hidden shrink-0 self-start md:block"
          >
            <path
              d="M24 0H0C13.255 0 24 10.745 24 24V0Z"
              fill={notchFill}
              className="transition-[fill] duration-300"
            />
          </svg>

          {/* Centered Matte Notch Body */}
          <div
            className={`flex h-12 items-center rounded-b-[20px] px-5 transition-colors duration-300 sm:h-[52px] sm:rounded-b-[24px] sm:px-8 lg:px-11 ${
              scrolled
                ? 'bg-[#0D0C0C]'
                : 'bg-[#000000] shadow-[inset_0_-1px_0_rgba(160,155,153,0.14)]'
            }`}
          >
            {/* Desktop Minimalist Editorial Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 md:flex lg:gap-9"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative py-1 text-[13px] font-medium tracking-[0.005em] transition-all duration-200 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#EAE6E3]'
                        : 'text-[#766F69] hover:-translate-y-[0.5px] hover:text-[#D6D1CE]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {!isActive && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-1 -bottom-1 h-[1.5px] origin-center scale-x-0 rounded-full bg-[#A09B99]/60 transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="notch-active-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        className="absolute inset-x-1 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-[#766F69] via-[#D6D1CE] to-[#766F69]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Mobile Compact Notch Controls */}
            <div className="flex items-center gap-4 md:hidden">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('home');
                }}
                className="font-display text-sm font-bold tracking-[-0.03em] text-[#FFFFFF]"
              >
                {profile.brandName}
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#0D0C0C]/90 text-[#FFFFFF] transition-all duration-200 hover:border-white/40 hover:bg-[#232323]"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Right concave inverted fillet */}
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="hidden shrink-0 self-start md:block"
          >
            <path
              d="M0 0H24C10.745 0 0 10.745 0 24V0Z"
              fill={notchFill}
              className="transition-[fill] duration-300"
            />
          </svg>
        </div>
      </div>

      {/* Responsive Mobile Floating Smoked-Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="pointer-events-auto relative isolate mx-4 mt-2.5 max-w-[1320px] overflow-hidden rounded-2xl p-5 md:hidden"
          >
            <span
              aria-hidden="true"
              className="mobile-nav-drawer-glass pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
            />
            <ul className="relative z-10 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.id);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2 font-display text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-white/10 text-[#FFFFFF]'
                          : 'text-white/75 hover:bg-white/[0.06] hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]" aria-hidden="true" />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
