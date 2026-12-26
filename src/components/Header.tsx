import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/business';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? 'bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#292B28]/10'
            : 'bg-[#FAF7F2]/85 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 md:h-[76px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          {/* Zone 1: Brand Logo */}
          <a
            href="#pradzia"
            aria-label={`${BUSINESS.name} – pradžia`}
            className="inline-flex items-center whitespace-nowrap shrink-0"
          >
            <BrandLogo variant="dark" />
          </a>

          {/* Zone 2: Navigation links */}
          <nav
            aria-label="Pagrindinė navigacija"
            className="hidden lg:flex items-center gap-7 text-[0.9rem] font-medium text-[#292B28]/80"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#34483D] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#34483D] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA + Mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#registracija"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#34483D] px-6 py-2.5 text-sm font-medium text-[#FAF7F2] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#293A30]"
            >
              Registruotis
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full text-[#292B28] transition-colors hover:bg-[#F1E8DA]"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#FAF7F2]"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilioji navigacija"
        >
          <div className="flex h-14 items-center justify-between px-5 border-b border-[#292B28]/10">
            <a
              href="#pradzia"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center"
            >
              <BrandLogo variant="dark" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Uždaryti meniu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#292B28] hover:bg-[#F1E8DA]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Mobiliosios nuorodos"
            className="flex flex-1 flex-col justify-center gap-2 px-6 py-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#292B28]/8 py-3.5 font-serif text-3xl font-medium text-[#292B28] transition-colors hover:text-[#34483D]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="px-6 pb-10 pt-4 space-y-3 border-t border-[#292B28]/10 bg-[#F1E8DA]/55">
            <a
              href="#registracija"
              onClick={() => setMenuOpen(false)}
              className="flex h-12 w-full items-center justify-center rounded-full bg-[#34483D] text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#293A30]"
            >
              Registruotis vizitui
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="flex h-12 w-full items-center justify-center rounded-full border border-[#34483D]/30 bg-[#FAF7F2] text-sm font-medium text-[#34483D] tabular-nums"
            >
              Skambinti: {BUSINESS.phoneDisplay}
            </a>
            <p className="pt-1 text-center text-xs text-[#292B28]/65">{BUSINESS.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
