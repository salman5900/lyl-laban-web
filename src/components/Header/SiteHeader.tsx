import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import brandLogo from '@plates/brand-logo.webp';
import { ContactFillButton } from './ContactFillButton';
import { FssaiVegMark } from '../FssaiVegMark/FssaiVegMark';

const NAV_LINKS = [
  { to: '/desserts', label: 'DESSERTS', leftPct: '34.59%', widthPct: '9.08%' },
  { to: '/juices', label: 'JUICES', leftPct: '48.04%', widthPct: '6.69%' },
  { to: '/about', label: 'ABOUT', leftPct: '58.94%', widthPct: '6.61%' },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const isHomeTop = location.pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F8E9]/94 backdrop-blur-md border-b border-[#351C14]/14 shadow-[0_8px_24px_rgba(53,28,20,0.06)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Desktop aligned header matching Option B spec coordinates at home top, compact flex when scrolled */}
        <div
          className={`relative mx-auto w-full max-w-[1440px] transition-all duration-300 ${
            isHomeTop
              ? 'hidden md:block h-[16.2svh] min-h-[112px] max-h-[138px]'
              : 'hidden md:flex items-center justify-between px-8 lg:px-12 py-3'
          }`}
        >
          <Link
            to="/"
            aria-label="Lyl Laban Home"
            style={
              isHomeTop
                ? {
                    position: 'absolute',
                    left: '3.27%',
                    top: '9.6%',
                    width: '10.47%',
                    height: '85%',
                  }
                : undefined
            }
            className="inline-flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1866B7]"
          >
            <img
              src={brandLogo}
              alt="Lyl Laban logo"
              className={
                isHomeTop
                  ? 'h-full w-full object-cover select-none'
                  : 'h-16 w-auto object-contain select-none'
              }
              draggable={false}
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className={isHomeTop ? 'contents' : 'flex items-center gap-12'}
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={
                  isHomeTop
                    ? {
                        position: 'absolute',
                        left: item.leftPct,
                        top: '34%',
                        width: item.widthPct,
                        height: '27.5%',
                      }
                    : undefined
                }
                className={({ isActive }) =>
                  `group inline-flex items-center justify-center text-[20px] lg:text-[24px] font-bold tracking-[0.03em] uppercase transition-colors duration-200 ${
                    isActive
                      ? 'text-[#1866B7]'
                      : 'text-[#311C10] hover:text-[#1866B7]'
                  }`
                }
              >
                {({ isActive }) => (
                  <span className="relative inline-block whitespace-nowrap">
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-1 h-[2.5px] bg-[#1866B7] origin-left transition-transform duration-250 ease-out ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div
            style={
              isHomeTop
                ? {
                    position: 'absolute',
                    left: '84.5%',
                    top: '25%',
                    width: '12.0%',
                    height: '44%',
                  }
                : undefined
            }
            className="flex items-center justify-center"
          >
            <ContactFillButton compact={!isHomeTop} className={isHomeTop ? 'w-full h-full' : ''} />
          </div>
        </div>

        {/* Mobile header (< 768px): keeps logo + Contact CTA visible + drawer button */}
        <div className="flex md:hidden items-center justify-between px-4 py-2.5">
          <Link
            to="/"
            aria-label="Lyl Laban Home"
            className="inline-flex shrink-0 items-center"
          >
            <img
              src={brandLogo}
              alt="Lyl Laban logo"
              className="h-14 w-auto object-contain select-none"
              draggable={false}
            />
          </Link>

          <div className="flex items-center gap-2.5">
            <ContactFillButton compact />
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#351C14]/25 text-[#351C14] hover:border-[#1866B7] hover:text-[#1866B7] transition-colors"
            >
              {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F7F8E9] px-6 pt-28 pb-10 md:hidden"
          >
            <nav aria-label="Mobile links" className="flex flex-col gap-5">
              {[{ to: '/', label: 'HOME' }, ...NAV_LINKS, { to: '/contact', label: 'CONTACT' }].map(
                (item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `font-display-anton text-5xl tracking-[0.02em] transition-colors ${
                        isActive ? 'text-[#1866B7]' : 'text-[#351C14]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>

            <div className="flex items-center justify-between border-t border-[#351C14]/15 pt-5">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#351C14]">
                <FssaiVegMark size="sm" />
                <span>100% VEG · FRESH DAILY</span>
              </div>
              <span className="text-xs font-semibold text-[#5F4336]">Egypt&apos;s Milk Craft</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
