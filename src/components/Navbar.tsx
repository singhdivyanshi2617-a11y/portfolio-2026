import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_META } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 w-full transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F4EBDD]/95 backdrop-blur-md border-b border-[#292522]/12'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 sm:h-[78px] sm:px-10 lg:px-14">
        {/* Top-left DS Monogram matching approved reference */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          aria-label={`${SITE_META.wordmark} — Back to top`}
          className="group inline-flex items-center whitespace-nowrap shrink-0 transition-opacity hover:opacity-80"
        >
          <svg
            width="52"
            height="42"
            viewBox="0 0 64 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="h-10 w-auto text-[#641E24]"
          >
            {/* High-contrast italic editorial D */}
            <path
              d="M15.5 7.5L10 38.5M8.5 7.5H23.5C32.5 7.5 37.2 13.4 35.4 23C33.6 32.6 26.2 38.5 16.5 38.5H6.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M18.2 7.5L12.7 38.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeOpacity="0.45"
            />
            {/* Interlocking high-contrast S */}
            <path
              d="M47.8 20.5C46.5 17.8 43.7 16.5 39.8 16.5C35.1 16.5 31.8 19.1 31.3 22.8C30.8 26.6 34.4 28.4 39.4 30C44.5 31.6 47.6 33.7 46.9 38.2C46.2 42.6 42.1 45.2 36.8 45.2C32.3 45.2 28.9 43.4 27.5 40.3"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* 4-point editorial star accents inside D & S */}
            <path
              d="M23 19L24.1 21.9L27 23L24.1 24.1L23 27L21.9 24.1L19 23L21.9 21.9L23 19Z"
              fill="#A66C52"
            />
            <path
              d="M39 33.5L39.8 35.7L42 36.5L39.8 37.3L39 39.5L38.2 37.3L36 36.5L38.2 35.7L39 33.5Z"
              fill="#A66C52"
            />
          </svg>
        </a>

        {/* Minimal serif top-right navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-10 md:flex"
        >
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className={`editorial-underline py-1 font-serif text-[18px] font-normal tracking-[0.02em] text-[#292522] transition-colors hover:text-[#641E24] whitespace-nowrap shrink-0 ${
                idx === 0 && !scrolled
                  ? 'border-b border-[#641E24]'
                  : ''
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center text-[#292522] transition-colors hover:text-[#641E24] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile Navigation"
          className="border-t border-[#292522]/12 bg-[#F4EBDD] px-6 py-6 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex min-h-[44px] items-center justify-between border-b border-[#292522]/10 py-3 font-serif text-2xl text-[#292522] transition-colors hover:text-[#641E24]"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-sm font-sans text-[#641E24]">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
