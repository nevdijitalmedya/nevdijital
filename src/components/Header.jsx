import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import EraLogo from './EraLogo';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Çözümler', href: '/#cozumler', isRoute: false },
    { name: 'Sektörler', href: '/#sektorel-cozumler', isRoute: false },
    { name: 'Örnek Sistemler', href: '/#ornek-isler', isRoute: false },
    { name: 'Süreç', href: '/#surec', isRoute: false },
    { name: 'Hizmetler', href: '/hizmetler', isRoute: true },
    { name: 'Blog', href: '/blog', isRoute: true },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 pointer-events-none transition-all duration-200">
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between gap-4">
        <Link
          to="/"
          className="pointer-events-auto shrink-0 flex items-center group py-1"
          aria-label="NEV DİJİTAL Ana Sayfa"
        >
          <EraLogo size="header" />
        </Link>

        <div
          className={`pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 md:flex-1 md:max-w-4xl py-2 px-3.5 sm:px-5 lg:px-6 rounded-full border transition-all duration-200 ${
            scrolled
              ? 'bg-white/95 dark:bg-[#0F172A]/95 border-[#E2E8F0] dark:border-white/15 backdrop-blur-md shadow-lg'
              : 'bg-white/85 dark:bg-[#0F172A]/85 border-[#E2E8F0] dark:border-white/10 backdrop-blur-md shadow-xs'
          }`}
        >
          <nav className="hidden md:flex items-center justify-between flex-1 gap-1.5 sm:gap-2.5 lg:gap-3 text-xs lg:text-[13px] mr-2">
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="px-2.5 lg:px-3 py-1.5 rounded-full text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors font-medium whitespace-nowrap"
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-2.5 lg:px-3 py-1.5 rounded-full text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors font-medium whitespace-nowrap"
                >
                  {link.name}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              onClick={toggleTheme}
              aria-label="Tema Değiştir"
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5 text-[#FFD23F]" /> : <Moon className="w-3.5 h-3.5 text-slate-700" />}
            </button>

            <a
              href="/#durum-tespiti"
              className="btn-yellow text-xs py-2 px-3.5 sm:px-4 shrink-0 cursor-pointer group"
            >
              <span>Ücretsiz Sistem Analizi</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menüyü Aç/Kapat"
              className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden fixed inset-x-0 top-20 bg-white dark:bg-[#0F172A] border-b border-[#E2E8F0] dark:border-white/10 shadow-xl p-6 space-y-4">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) =>
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base text-slate-800 dark:text-slate-200 font-semibold py-2 px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base text-slate-800 dark:text-slate-200 font-semibold py-2 px-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                >
                  {link.name}
                </a>
              )
            )}
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] dark:border-white/10">
            <a
              href="/#durum-tespiti"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-yellow py-3 px-4 justify-center text-xs group flex items-center gap-1.5"
            >
              <span>Ücretsiz Sistem Analizi</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
