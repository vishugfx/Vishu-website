import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Award, FolderGit, Cpu, Briefcase, Mail, BookOpen } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  viewMode?: 'home' | 'portfolio';
  setViewMode?: (mode: 'home' | 'portfolio') => void;
}

export default function Navbar({ activeSection, viewMode = 'home', setViewMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', icon: <Cpu size={16} /> },
    { name: 'About', href: '#about', icon: <Award size={16} /> },
    { name: 'Portfolio', href: '#portfolio', icon: <FolderGit size={16} /> },
    { name: 'Services', href: '#services', icon: <Briefcase size={16} /> },
    { name: 'Blog', href: '#blog', icon: <BookOpen size={16} /> },
    { name: 'Contact', href: '#contact', icon: <Mail size={16} /> },
  ];

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    
    if (href === '#portfolio' && setViewMode) {
      setViewMode('portfolio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (setViewMode) {
      setViewMode('home');
    }

    setTimeout(() => {
      const targetId = href.startsWith('#') ? href.slice(1) : href;
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 80);
  };

  return (
    <>
      {/* Floating Glass Navbar */}
      <motion.nav
        id="main-navigation"
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-5xl rounded-full transition-all duration-500 ${
          scrolled
            ? 'bg-[#0D0D0D]/75 backdrop-blur-md border border-[#262626]/80 py-3 px-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent border border-transparent py-5 px-6'
        }`}
        initial={{ y: -100, x: '-50%', opacity: 0 }}
        animate={{ y: 0, x: '-50%', opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-center justify-between w-full">
          {/* Logo Brand Title */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="flex items-center gap-2 font-display text-lg font-bold text-white tracking-widest uppercase hover:text-[#FF7A1A] transition-colors"
          >
            <span className="text-[#FF7A1A]">✦</span> VISHU GFX
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1 bg-[#111111]/30 border border-[#262626]/40 px-1.5 py-1 rounded-full">
            {navLinks.map((link) => {
              const isActive = link.href === '#portfolio'
                ? viewMode === 'portfolio'
                : viewMode === 'home' && activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`relative px-4 py-1.5 rounded-full font-mono text-[13px] tracking-wide transition-all duration-300 ${
                    isActive ? 'text-[#FF7A1A] font-medium' : 'text-[#B8B8B8] hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-[#FF7A1A]/5 border border-[#FF7A1A]/25 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* CTA Let's Collaborate Trigger */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className="px-5 py-2 rounded-full bg-[#FF7A1A] text-white font-mono text-xs font-semibold flex items-center gap-1.5 hover:bg-[#FF7A1A]/80 transition-all duration-300"
            >
              Let's Collaborate <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex md:hidden w-10 h-10 rounded-full border border-[#262626] bg-[#0D0D0D]/40 items-center justify-center text-white hover:text-[#FF7A1A] hover:border-[#FF7A1A] transition-colors"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Navigation Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-overlay"
            className="fixed inset-0 z-30 bg-[#050505] flex flex-col justify-between p-8 pt-32"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="absolute inset-0 noise-bg pointer-events-none opacity-20" />
            
            {/* Spotlight Glow in Background */}
            <div className="absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-[#FF7A1A]/10 blur-3xl pointer-events-none" />

            {/* Nav List */}
            <div className="flex flex-col gap-6 relative z-10">
              <span className="font-mono text-xs tracking-widest text-[#B8B8B8] uppercase border-b border-[#262626] pb-2">
                INDEX / DIRECTORY
              </span>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="font-display text-4xl font-bold tracking-tight text-white hover:text-[#FF7A1A] flex items-center gap-4 transition-colors"
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * idx, duration: 0.4 }}
                >
                  <span className="font-mono text-xs text-[#B8B8B8]/40">0{idx + 1}</span>
                  {link.name}
                </motion.a>
              ))}
            </div>

            {/* Social Links and Meta */}
            <div className="relative z-10 flex flex-col gap-6 border-t border-[#262626] pt-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#B8B8B8]">CONNECT WITH ME</span>
                <span className="font-mono text-xs text-[#FF7A1A] animate-pulse">● Available for Work</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-[#0D0D0D] border border-[#262626] rounded-xl font-mono text-xs text-[#B8B8B8] hover:text-white hover:border-[#FF7A1A] text-center transition-all"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-[#0D0D0D] border border-[#262626] rounded-xl font-mono text-xs text-[#B8B8B8] hover:text-white hover:border-[#FF7A1A] text-center transition-all"
                >
                  GitHub
                </a>
              </div>
              <button
                onClick={() => handleLinkClick('#contact')}
                className="w-full py-4 bg-[#FF7A1A] hover:bg-[#FF7A1A]/80 text-white font-mono text-sm font-semibold rounded-xl text-center transition-colors flex items-center justify-center gap-2"
              >
                Let's Build Together <ArrowUpRight size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// Simple BookOpen icon duplicate helper for mobile list to keep it local and compact
function BookOpenIcon(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.size || 24}
      height={props.size || 24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
