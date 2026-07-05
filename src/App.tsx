import { useState, useEffect, useRef, FormEvent, DragEvent, ChangeEvent } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Linkedin,
  Github,
  Check,
  MapPin,
  Sparkles,
  Layers,
  Globe,
  Award,
  Terminal,
  ChevronDown,
  ChevronUp,
  Upload,
  Play,
  Pause,
  Star,
  Download,
  Send,
  HelpCircle,
  Briefcase,
  ExternalLink
} from 'lucide-react';

import {
  HERO_IMAGE,
  ABOUT_IMAGE,
  BRAND_LOGOS,
  PROJECTS,
  SERVICES,
  PROCESS_STEPS,
  TESTIMONIALS,
  BLOG_POSTS,
  FAQS,
  TOOLS_SOFTWARE,
  GRAPHIC_PROJECTS
} from './data/portfolioData';
import { Project, Service, BlogPost } from './types';

// Importing Custom Sub-components
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import ProjectModal from './components/ProjectModal';
import PortfolioPreviewCard from './components/PortfolioPreviewCard';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'home' | 'portfolio'>('home');
  const [graphicFilter, setGraphicFilter] = useState<string>('All');
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [portfolioDisplayMode, setPortfolioDisplayMode] = useState<'grid' | 'preview'>('grid');

  // Accordion & Slider states
  const [expandedService, setExpandedService] = useState<string | null>('esports-graphics');
  const [expandedFaq, setExpandedFaq] = useState<string | null>('faq-1');
  const [currentTestimonialIdx, setCurrentTestimonialIdx] = useState(0);
  const [isSliderAutoplay, setIsSliderAutoplay] = useState(true);

  // Contact Form states
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: 'Under $50',
    projectType: 'Esports Graphics',
    timeline: '2–3 Days',
    message: ''
  });

  // Track page scroll for animations and back-to-top
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  // Refs for scroll intersection observer
  const homeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const blogRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Autoplay for testimonial carousel
    let sliderTimer: NodeJS.Timeout;
    if (isSliderAutoplay) {
      sliderTimer = setInterval(() => {
        setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
      }, 6000);
    }
    return () => clearInterval(sliderTimer);
  }, [isSliderAutoplay]);

  useEffect(() => {
    // Intersection Observer to highlight active Nav links
    const refs = [
      { name: 'home', ref: homeRef },
      { name: 'about', ref: aboutRef },
      { name: 'services', ref: servicesRef },
      { name: 'blog', ref: blogRef },
      { name: 'contact', ref: contactRef }
    ];

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const matched = refs.find((r) => r.ref.current === entry.target);
          if (matched) {
            setActiveSection(matched.name);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    refs.forEach((r) => {
      if (r.ref.current) observer.observe(r.ref.current);
    });

    return () => observer.disconnect();
  }, [loading]);

  // Handle local form submission
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        budget: '$5,000 - $10,000',
        projectType: 'UI/UX Design',
        timeline: '1-3 Months',
        message: ''
      });
      setUploadedFileName(null);
    }, 5000);
  };

  // Drag-and-drop handlers for file upload
  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDraggingFile(true);
  };

  const handleDragLeave = () => {
    setIsDraggingFile(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDraggingFile(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFileName(e.dataTransfer.files[0].name);
    }
  };

  const handleManualFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFileName(e.target.files[0].name);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-[#FF7A1A] selection:text-white noise-bg">
      {/* 1. Loader Screen */}
      <Loader onComplete={() => setLoading(false)} />

      {!loading && (
        <>
          {/* Custom Follower Cursor */}
          <Cursor />

          {/* Floating Glass Navigation */}
          <Navbar activeSection={activeSection} viewMode={viewMode} setViewMode={setViewMode} />

          {/* Scroll progress line at the very top of screen */}
          <motion.div
            id="scroll-progress-indicator"
            className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#FF7A1A] to-[#D4A017] origin-left z-50"
            style={{ scaleX: scrollYProgress }}
          />

          {/* BACKGROUND ANIMATION LIGHTS */}
          <div className="glow-orb" style={{ top: '-150px', right: '-100px' }} />
          <div className="glow-orb" style={{ bottom: '-200px', left: '-100px', opacity: 0.5 }} />
          <div className="absolute top-[40%] right-[-15%] w-[600px] h-[600px] rounded-full bg-[#D4A017]/3 blur-[140px] pointer-events-none" />
          <div className="absolute bottom-[10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-[#FF7A1A]/4 blur-[130px] pointer-events-none" />

          {viewMode === 'home' ? (
            <>
              {/* 2. HERO SECTION */}
              <section
                id="home"
                ref={homeRef}
            className="min-h-screen relative flex flex-col justify-center items-center px-6 md:px-12 py-24 overflow-hidden"
          >
            {/* Cinematic Background Grid Overlays */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#111111_1px,transparent_1px),linear-gradient(to_bottom,#111111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

            {/* Soft Ambient Light behind the Hero Portrait */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[500px] h-[350px] md:h-[500px] rounded-full bg-[#FF7A1A]/10 blur-[100px] pointer-events-none z-0" />

            <div className="w-full max-w-5xl flex flex-col items-center text-center relative z-10 space-y-8 mt-12">
              
              {/* Freelance Badge */}
              <motion.div
                id="freelance-status-badge"
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#111111] border border-[#262626] shadow-sm cursor-default"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="font-mono text-[11px] tracking-wider uppercase text-emerald-400">
                  Available for Freelance & Contract
                </span>
              </motion.div>

              {/* Large Portrait Image */}
              <motion.div
                id="hero-portrait-frame"
                className="relative w-44 h-44 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-[#262626] bg-[#0D0D0D] p-1.5"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8, type: 'spring' }}
              >
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <img
                    src={HERO_IMAGE}
                    alt="Vishu GFX Portrait"
                    className="w-full h-full object-cover grayscale brightness-95 contrast-105 hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle inner dark gradient shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </motion.div>

              {/* Introduction Header */}
              <div className="space-y-3">
                <motion.p
                  className="font-mono text-xs tracking-widest text-[#B8B8B8] uppercase"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  Hello, I’m
                </motion.p>
                
                <motion.h1
                  id="hero-main-name"
                  className="font-display text-6xl md:text-8xl font-bold tracking-tight text-white glow-text-orange cursor-default"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  VISHU GFX
                </motion.h1>

                <motion.div
                  className="flex flex-wrap items-center justify-center gap-3 text-base md:text-xl text-[#B8B8B8] font-mono"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <span>Graphic Designer</span>
                  <span className="text-[#FF7A1A]">✦</span>
                  <span>Sketch Artist</span>
                  <span className="text-[#D4A017]">✦</span>
                  <span>Thumbnail Designer</span>
                </motion.div>
              </div>

              {/* One Sentence Punchline */}
              <motion.p
                id="hero-pitch-paragraph"
                className="text-[#B8B8B8] text-sm md:text-lg max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                Crafting world-class luxury digital experiences that combine sophisticated minimalism with tactile, future-ready user interface technologies.
              </motion.p>

              {/* CTA Action Buttons */}
              <motion.div
                id="hero-cta-group"
                className="flex flex-wrap gap-4 justify-center items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <a
                  href="#portfolio"
                  onClick={(e) => {
                    e.preventDefault();
                    setViewMode('portfolio');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-full bg-[#FF7A1A] text-white hover:bg-[#FF7A1A]/80 font-mono text-xs font-semibold flex items-center gap-2 transition-all duration-300 shadow-lg shadow-[#FF7A1A]/10 active:scale-95"
                >
                  View Portfolio <ArrowRight size={14} />
                </a>
                
                <a
                  href="https://wa.me/917351521798"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 rounded-full bg-[#111111] border border-[#262626] hover:border-[#FF7A1A] hover:text-white text-[#B8B8B8] font-mono text-xs font-semibold flex items-center gap-2 transition-all duration-300 active:scale-95"
                >
                  Let's Talk <MessageSquareIcon size={14} />
                </a>

                <a
                  href="#about"
                  className="px-4 py-3 text-xs font-mono text-[#B8B8B8] hover:text-[#D4A017] flex items-center gap-1.5 transition-colors"
                >
                  Download Resume <Download size={13} />
                </a>
              </motion.div>

              {/* Social Link Badges */}
              <motion.div
                id="hero-social-links"
                className="flex items-center gap-5 pt-8 border-t border-[#111111] w-full max-w-xs justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
              >
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[#B8B8B8] hover:text-[#FF7A1A] transition-colors">
                  <Linkedin size={18} />
                </a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="text-[#B8B8B8] hover:text-[#FF7A1A] transition-colors">
                  <Github size={18} />
                </a>
                <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="text-[#B8B8B8] hover:text-[#FF7A1A] transition-colors">
                  <DribbbleIcon size={18} />
                </a>
                <a href="https://behance.net" target="_blank" rel="noreferrer" className="text-[#B8B8B8] hover:text-[#FF7A1A] transition-colors">
                  <BehanceIcon size={18} />
                </a>
              </motion.div>

            </div>

            {/* Subtle floating background elements */}
            <div className="absolute top-1/4 left-10 w-24 h-24 border border-[#262626]/20 rounded-full animate-pulse pointer-events-none" />
            <div className="absolute bottom-1/4 right-10 w-32 h-32 border border-[#262626]/10 rounded-xl rotate-12 pointer-events-none" />
          </section>

          {/* 3. BRAND TRUST SECTION */}
          <section
            id="brand-trust"
            className="py-12 bg-[#0D0D0D] border-y border-[#111111] overflow-hidden"
          >
            <div className="w-full max-w-5xl mx-auto px-6 mb-6 flex justify-between items-center">
              <span className="font-mono text-xs text-[#B8B8B8]/60 tracking-widest uppercase">
                TRUSTED BY TOP ESPORTS ORGANIZATIONS
              </span>
              <span className="h-[1px] flex-1 bg-[#262626] ml-6 hidden md:block opacity-50" />
            </div>

            {/* Marquee Container */}
            <div className="relative flex w-full overflow-x-hidden">
              <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4">
                {/* Looping set of logos */}
                {[...BRAND_LOGOS, ...BRAND_LOGOS].map((brand, i) => (
                  <div
                    key={`${brand.name}-${i}`}
                    className="inline-flex items-center gap-3 px-6 py-3 bg-[#111111]/80 border border-[#262626]/60 rounded-xl cursor-default hover:border-[#FF7A1A]/40 transition-all duration-300 group"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF7A1A] opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                    <span className="font-display text-lg font-bold text-white tracking-widest uppercase select-none">
                      {brand.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. ABOUT SECTION */}
          <section
            id="about"
            ref={aboutRef}
            className="py-24 px-6 md:px-12 max-w-5xl mx-auto space-y-16"
          >
            {/* Section Header */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#FF7A1A]" />
                <span className="font-mono text-xs tracking-widest text-[#FF7A1A] uppercase">WHO AM I</span>
              </div>
              <h2 id="about-heading" className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                About VISHU GFX
              </h2>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              {/* Left Column: Story narrative */}
              <div className="space-y-6 text-[#B8B8B8] text-base leading-relaxed">
                <p className="text-white text-lg font-medium font-display leading-relaxed">
                  I am a passionate Esports Graphic Designer, Thumbnail Designer, and Digital Artist dedicated to creating bold, eye-catching visuals that help gaming brands stand out. My focus is on delivering high-quality designs that combine creativity, strategy, and strong visual storytelling.
                </p>
                <p>
                  With <span className="text-white font-medium">4+ years of experience</span> in graphic design, I specialize in esports branding, tournament posters, YouTube thumbnails, logos, sketch art, and social media creatives. Every project is crafted with attention to detail to ensure a professional and memorable brand identity.
                </p>
                <p>
                  I believe great design is more than just aesthetics—it's about creating visuals that engage audiences, strengthen brands, and leave a lasting impression. My goal is to transform ideas into powerful designs that help clients grow in the competitive gaming industry.
                </p>

                {/* Location Badge */}
                <div className="flex items-center gap-2 pt-4">
                  <MapPin size={16} className="text-[#FF7A1A]" />
                  <span className="font-mono text-xs text-white">📍 India (Available Worldwide)</span>
                </div>

                {/* Tech Stack Horizontal Mini tags */}
                <div className="space-y-2 pt-4">
                  <span className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-widest block">Current Preferred Tools</span>
                  <div className="flex flex-wrap gap-2">
                    {['Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects', 'Figma', 'Canva', 'Premiere Pro', 'Blender'].map((tech) => (
                      <span key={tech} className="px-2.5 py-1 bg-[#111111] border border-[#262626] rounded font-mono text-[11px] text-white">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Editorial Portrait with spot lighting */}
              <div className="relative">
                {/* Backspot glowing shape */}
                <div className="absolute inset-0 bg-[#FF7A1A]/5 rounded-2xl blur-2xl transform rotate-6 pointer-events-none" />
                
                <div className="relative border border-[#262626] rounded-2xl overflow-hidden aspect-[3/4] bg-[#111111] group">
                  <img
                    src={ABOUT_IMAGE}
                    alt="Vishu GFX Studio Portrait"
                    className="w-full h-full object-cover grayscale brightness-95 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                  
                  {/* Floating credentials inside card */}
                  <div className="absolute bottom-6 left-6 right-6 space-y-2 text-left">
                    <span className="font-mono text-[10px] tracking-widest text-[#FF7A1A] uppercase">CREATIVE STATEMENT</span>
                    <p className="font-display text-sm text-white italic">
                      "Great design doesn't just look good—it creates impact, builds brands, and tells a powerful story."
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Animated Counters / Metrics Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-[#111111]">
              <div className="p-6 bg-[#0D0D0D] border border-[#262626] rounded-xl text-center space-y-2">
                <span className="font-display text-4xl md:text-5xl font-bold text-[#FF7A1A] block">4+</span>
                <span className="font-mono text-xs text-[#B8B8B8] uppercase tracking-widest">Years Experience</span>
              </div>
              <div className="p-6 bg-[#0D0D0D] border border-[#262626] rounded-xl text-center space-y-2">
                <span className="font-display text-4xl md:text-5xl font-bold text-[#D4A017] block">80+</span>
                <span className="font-mono text-xs text-[#B8B8B8] uppercase tracking-widest">Projects Completed</span>
              </div>
              <div className="p-6 bg-[#0D0D0D] border border-[#262626] rounded-xl text-center space-y-2">
                <span className="font-display text-4xl md:text-5xl font-bold text-white block">40+</span>
                <span className="font-mono text-xs text-[#B8B8B8] uppercase tracking-widest">Happy Clients</span>
              </div>
              <div className="p-6 bg-[#0D0D0D] border border-[#262626] rounded-xl text-center space-y-2">
                <span className="font-display text-4xl md:text-5xl font-bold text-[#FF7A1A] block">15+</span>
                <span className="font-mono text-xs text-[#B8B8B8] uppercase tracking-widest">Design Awards</span>
              </div>
            </div>
          </section>

          {/* 5. SKILLS SECTION */}
          <section
            id="skills"
            className="py-24 bg-[#0D0D0D] border-y border-[#111111] px-6 md:px-12"
          >
            <div className="max-w-5xl mx-auto space-y-16">
              {/* Section Header */}
              <div className="flex flex-col space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-[#D4A017]" />
                  <span className="font-mono text-xs tracking-widest text-[#D4A017] uppercase">CORE METRICS</span>
                </div>
                <h2 id="skills-heading" className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                  Skills & Expertise
                </h2>
              </div>

              {/* Skills Interactive Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'Brand Identity Design', desc: 'Creating memorable logos, brand identities, color systems, and visual guidelines that build a strong and recognizable brand presence.', rate: 98 },
                  { name: 'Thumbnail Design', desc: 'Designing high-converting YouTube and gaming thumbnails with bold typography, engaging compositions, and attention-grabbing visuals.', rate: 99 },
                  { name: 'Esports Graphics', desc: 'Professional esports logos, tournament posters, social media creatives, team branding, event banners, and gaming promotional designs.', rate: 98 },
                  { name: 'Sketch Art & Illustration', desc: 'Transforming photos into detailed digital sketch art, line art, vector illustrations, and custom artistic compositions.', rate: 95 },
                  { name: 'Social Media Design', desc: 'Creating premium Instagram posts, Facebook banners, promotional ads, carousels, stories, and marketing creatives that boost engagement.', rate: 96 },
                  { name: 'Print & Marketing Design', desc: 'Designing flyers, posters, business cards, brochures, packaging, and promotional materials with a clean and impactful visual style.', rate: 94 }
                ].map((skill, idx) => (
                  <div
                    key={skill.name}
                    className="p-6 bg-[#111111] border border-[#262626] rounded-2xl space-y-6 hover:border-[#FF7A1A]/40 hover:-translate-y-1.5 transition-all duration-300 group interactive-card"
                  >
                    <div className="flex justify-between items-start">
                      <span className="font-mono text-xs text-[#B8B8B8]/40">0{idx + 1}</span>
                      {/* Circular Progress Ring */}
                      <div className="relative w-12 h-12 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="24" cy="24" r="20" stroke="#262626" strokeWidth="2.5" fill="transparent" />
                          <motion.circle
                            cx="24"
                            cy="24"
                            r="20"
                            stroke="#FF7A1A"
                            strokeWidth="2.5"
                            fill="transparent"
                            strokeDasharray="125.6"
                            initial={{ strokeDashoffset: 125.6 }}
                            whileInView={{ strokeDashoffset: 125.6 - (125.6 * skill.rate) / 100 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: 'easeOut' }}
                          />
                        </svg>
                        <span className="absolute font-mono text-[10px] text-white font-bold">{skill.rate}%</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-white group-hover:text-[#FF7A1A] transition-colors">
                        {skill.name}
                      </h3>
                      <p className="text-[#B8B8B8] text-xs leading-relaxed">
                        {skill.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>



          {/* 7. SERVICES ACCORDION SECTION */}
          <section
            id="services"
            ref={servicesRef}
            className="py-24 bg-[#0D0D0D] border-y border-[#111111] px-6 md:px-12"
          >
            <div className="max-w-5xl mx-auto space-y-16">
              {/* Section Header */}
              <div className="flex flex-col space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-[#D4A017]" />
                  <span className="font-mono text-xs tracking-widest text-[#D4A017] uppercase">SERVICES</span>
                </div>
                <h2 id="services-heading" className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                  Design Solutions
                </h2>
              </div>

              {/* Accordion Layout with dynamic previews */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                {/* Accordions (Left columns) */}
                <div className="lg:col-span-3 space-y-4">
                  {SERVICES.map((service) => {
                    const isOpen = expandedService === service.id;
                    return (
                      <div
                        key={service.id}
                        className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                          isOpen ? 'border-[#FF7A1A] bg-[#111111]' : 'border-[#262626] bg-[#111111]/40'
                        }`}
                      >
                        {/* Header click bar */}
                        <button
                          onClick={() => setExpandedService(isOpen ? null : service.id)}
                          className="w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none"
                        >
                          <div className="flex items-center gap-4">
                            <span className="font-mono text-xs text-[#FF7A1A]">{service.number}</span>
                            <h3 className="font-display text-lg font-bold text-white">{service.title}</h3>
                          </div>
                          <span className={`text-white transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#FF7A1A]' : ''}`}>
                            <ChevronDown size={18} />
                          </span>
                        </button>

                        {/* Expandable Panel */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 pb-6 pt-2 space-y-4 border-t border-[#262626]/40">
                                <p className="text-[#B8B8B8] text-xs leading-relaxed">
                                  {service.description}
                                </p>
                                <div className="space-y-2 pt-2">
                                  <h4 className="font-mono text-[10px] text-[#FF7A1A] tracking-wider uppercase font-semibold">
                                    Services Included
                                  </h4>
                                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {service.details.map((detail) => (
                                      <li key={detail} className="flex items-center gap-2 font-mono text-[11px] text-white">
                                        <span className="text-[#FF7A1A]">✦</span> {detail}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                {/* Animated Background Preview image (Right columns) */}
                <div className="lg:col-span-2 hidden lg:flex">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#262626] bg-[#111111]">
                    <AnimatePresence mode="wait">
                      {SERVICES.map((s) => {
                        if (s.id !== expandedService) return null;
                        return (
                          <motion.div
                            key={s.id}
                            className="absolute inset-0"
                            initial={{ opacity: 0, scale: 1.05 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                          >
                            <img
                              src={s.bgImage}
                              alt={s.title}
                              className="w-full h-full object-cover brightness-50"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6 space-y-2">
                              <span className="font-mono text-[10px] text-[#FF7A1A] tracking-wider uppercase">PORTFOLIO HIGHLIGHT</span>
                              <h4 className="font-display text-lg font-bold text-white">{s.title}</h4>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 8. PROCESS TIMELINE SECTION */}
          <section
            id="process"
            className="py-24 px-6 md:px-12 max-w-5xl mx-auto space-y-16"
          >
            {/* Section Header */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#FF7A1A]" />
                <span className="font-mono text-xs tracking-widest text-[#FF7A1A] uppercase">WORKFLOW STRATEGY</span>
              </div>
              <h2 id="process-heading" className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                FROM CONCEPT TO CHAMPIONSHIP-READY DESIGNS
              </h2>
            </div>

            {/* Horizontal timeline cards with dynamic connection lines */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.phase}
                  className="p-6 bg-[#0D0D0D] border border-[#262626] rounded-2xl relative space-y-4 hover:border-[#FF7A1A]/30 transition-all group"
                >
                  <div className="flex justify-between items-center">
                    {/* Index marker */}
                    <span className="w-8 h-8 rounded-full bg-[#111111] border border-[#262626] flex items-center justify-center font-mono text-xs text-[#FF7A1A] font-bold">
                      {step.phase}
                    </span>
                    <span className="h-[1px] flex-1 bg-[#262626] ml-4 opacity-50 group-hover:bg-[#FF7A1A]/30 transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-[#FF7A1A] transition-all">
                      {step.title}
                    </h3>
                    <p className="text-[#B8B8B8] text-xs leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 9. TESTIMONIALS SLIDER SECTION */}
          <section
            id="testimonials"
            className="py-24 bg-[#0D0D0D] border-y border-[#111111] px-6 md:px-12"
          >
            <div className="max-w-4xl mx-auto space-y-12 text-center">
              {/* Header */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2">
                  <span className="font-mono text-xs text-[#FF7A1A] uppercase tracking-widest">CLIENT COMMENDATIONS</span>
                </div>
                <h2 id="testimonials-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
                  Kind Words from Elite Clients
                </h2>
              </div>

              {/* Testimonial Active Display Card */}
              <div className="relative min-h-[250px] p-8 md:p-12 bg-[#111111] border border-[#262626] rounded-2xl flex flex-col justify-between items-center text-center space-y-8 shadow-2xl relative">
                {/* Quote Indicator Icon decoration */}
                <span className="absolute top-4 left-6 text-7xl font-display font-semibold text-[#FF7A1A]/5 select-none">
                  “
                </span>

                {/* Rating */}
                <div className="flex gap-1 text-[#D4A017] z-10">
                  {Array.from({ length: TESTIMONIALS[currentTestimonialIdx].rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                {/* Narrative */}
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentTestimonialIdx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-white text-base md:text-xl italic leading-relaxed max-w-2xl font-display z-10"
                  >
                    "{TESTIMONIALS[currentTestimonialIdx].quote}"
                  </motion.p>
                </AnimatePresence>

                {/* Customer Bio */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonialIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-3 z-10"
                  >
                    <img
                      src={TESTIMONIALS[currentTestimonialIdx].avatar}
                      alt={TESTIMONIALS[currentTestimonialIdx].author}
                      className="w-10 h-10 rounded-full object-cover border border-[#262626]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="text-left">
                      <h4 className="font-display text-sm font-semibold text-white">
                        {TESTIMONIALS[currentTestimonialIdx].author}
                      </h4>
                      <p className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-wider">
                        {TESTIMONIALS[currentTestimonialIdx].company}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Manual navigation controls */}
              <div className="flex justify-center items-center gap-4">
                <button
                  onClick={() => {
                    setIsSliderAutoplay(false);
                    setCurrentTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
                  }}
                  className="w-10 h-10 rounded-full border border-[#262626] text-[#B8B8B8] hover:text-white hover:border-[#FF7A1A] transition-colors flex items-center justify-center font-mono text-sm"
                >
                  ←
                </button>

                {/* Indicator Dots */}
                <div className="flex gap-2">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setIsSliderAutoplay(false);
                        setCurrentTestimonialIdx(i);
                      }}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        currentTestimonialIdx === i ? 'bg-[#FF7A1A] w-6' : 'bg-[#262626]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => {
                    setIsSliderAutoplay(false);
                    setCurrentTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
                  }}
                  className="w-10 h-10 rounded-full border border-[#262626] text-[#B8B8B8] hover:text-white hover:border-[#FF7A1A] transition-colors flex items-center justify-center font-mono text-sm"
                >
                  →
                </button>

                {/* Autoplay Pause / Play indicator */}
                <button
                  onClick={() => setIsSliderAutoplay(!isSliderAutoplay)}
                  className="ml-2 w-8 h-8 rounded-full bg-[#111111] border border-[#262626] flex items-center justify-center text-[#B8B8B8] hover:text-white transition-colors"
                >
                  {isSliderAutoplay ? <Pause size={10} /> : <Play size={10} />}
                </button>
              </div>
            </div>
          </section>

          {/* 11. FEATURED PROJECTS SECTION (LATEST DESIGN PROJECTS) */}
          <section
            id="blog"
            ref={blogRef}
            className="py-24 bg-[#0D0D0D] border-y border-[#111111] px-6 md:px-12"
          >
            <div className="max-w-5xl mx-auto space-y-16">
              {/* Header */}
              <div className="flex items-end justify-between flex-wrap gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-[#FF7A1A]" />
                    <span className="font-mono text-xs tracking-widest text-[#FF7A1A] uppercase">FEATURED PROJECTS</span>
                  </div>
                  <h2 id="blog-heading" className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                    Latest Design Projects
                  </h2>
                </div>
                <p className="font-mono text-xs text-[#B8B8B8] max-w-sm leading-relaxed">
                  Showcasing premium esports graphics, tournament branding, YouTube thumbnails, and creative visual identities.
                </p>
              </div>

              {/* Blog layout cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {BLOG_POSTS.map((post) => (
                  <article
                    key={post.id}
                    className="group bg-[#111111] border border-[#262626] rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#FF7A1A]/40 transition-all duration-300"
                  >
                    <div>
                      {/* Image header */}
                      <div className="aspect-[16/10] overflow-hidden relative">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-4 left-4 px-2.5 py-1 bg-black/60 backdrop-blur-md border border-[#262626] rounded-full font-mono text-[9px] text-[#FF7A1A] tracking-wider uppercase font-bold">
                          {post.category}
                        </span>
                      </div>

                      {/* Summary contents */}
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between font-mono text-[10px] text-[#B8B8B8] uppercase tracking-wider">
                          <span className="text-[#FF7A1A] font-bold">{post.readTime}</span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-white group-hover:text-[#FF7A1A] transition-colors leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-[#B8B8B8] text-xs leading-relaxed">
                          {post.summary}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="h-[1px] bg-[#262626]/60 mb-4" />
                      <button
                        onClick={() => {
                          alert(`You requested to open: "${post.title}".`);
                        }}
                        className="font-mono text-xs text-white hover:text-[#FF7A1A] flex items-center gap-1.5 transition-colors focus:outline-none"
                      >
                        View Project <ArrowRight size={12} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 12. TOOLS & SOFTWARE SECTION */}
          <section
            id="tools"
            className="py-24 px-6 md:px-12 max-w-5xl mx-auto space-y-16"
          >
            {/* Header */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#FF7A1A]" />
                <span className="font-mono text-xs tracking-widest text-[#FF7A1A] uppercase">TOOLS I USE</span>
              </div>
              <h2 id="tools-heading" className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                Creative Toolkit
              </h2>
            </div>

            {/* Grid layout */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {TOOLS_SOFTWARE.map((tool) => (
                <div
                  key={tool.name}
                  className="p-5 bg-[#0D0D0D] border border-[#262626] rounded-xl flex flex-col items-center justify-center text-center space-y-3 hover:border-[#FF7A1A]/40 transition-all group cursor-default"
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform">{tool.icon}</span>
                  <div className="space-y-1">
                    <h4 className="font-display text-sm font-semibold text-white">{tool.name}</h4>
                    <span className="font-mono text-[9px] text-[#B8B8B8] uppercase tracking-wider block">
                      {tool.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 13. FAQ ACCORDION SECTION */}
          <section
            id="faqs"
            className="py-24 bg-[#0D0D0D] border-y border-[#111111] px-6 md:px-12"
          >
            <div className="max-w-4xl mx-auto space-y-16">
              {/* Header */}
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2">
                  <HelpCircle size={14} className="text-[#FF7A1A]" />
                  <span className="font-mono text-xs text-[#FF7A1A] uppercase tracking-widest">COMMON QUESTIONS</span>
                </div>
                <h2 id="faq-heading" className="font-display text-3xl md:text-4xl font-bold tracking-tight text-white">
                  Frequently Asked Questions
                </h2>
              </div>

              {/* Accordions */}
              <div className="space-y-4">
                {FAQS.map((faq) => {
                  const isFaqOpen = expandedFaq === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="border border-[#262626] rounded-xl overflow-hidden bg-[#111111]/40"
                    >
                      <button
                        onClick={() => setExpandedFaq(isFaqOpen ? null : faq.id)}
                        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                      >
                        <h3 className="font-display text-base md:text-lg font-bold text-white hover:text-[#FF7A1A] transition-colors">
                          {faq.question}
                        </h3>
                        <span className={`text-[#B8B8B8] transition-transform ${isFaqOpen ? 'rotate-180 text-[#FF7A1A]' : ''}`}>
                          <ChevronDown size={18} />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isFaqOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden border-t border-[#262626]/30"
                          >
                            <p className="p-6 text-[#B8B8B8] text-xs md:text-sm leading-relaxed">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
            </>
          ) : (
            <section
              id="portfolio"
              className="pt-32 pb-24 px-6 md:px-12 max-w-5xl mx-auto space-y-16 min-h-[75vh]"
            >
              {/* Back to Home Button & Breadcrumb */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    setViewMode('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group flex items-center gap-2 text-xs font-mono text-[#B8B8B8] hover:text-[#FF7A1A] transition-colors"
                >
                  <ArrowRight className="rotate-180 group-hover:-translate-x-1 transition-transform" size={14} />
                  <span>BACK TO HOME</span>
                </button>
                <div className="flex items-center gap-2 font-mono text-[10px] text-[#555]">
                  <span>VISHU GFX</span>
                  <span>✦</span>
                  <span className="text-[#FF7A1A]">GRAPHIC PORTFOLIO</span>
                </div>
              </div>

              {/* Title & Stats Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-end">
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-[1px] bg-[#FF7A1A]" />
                      <span className="font-mono text-xs tracking-widest text-[#FF7A1A] uppercase">CREATIVE ARCHIVE</span>
                    </div>
                    <span className="self-start sm:self-auto font-mono text-[10px] tracking-widest text-[#FF7A1A] border border-[#FF7A1A]/30 bg-[#FF7A1A]/5 px-3 py-1 rounded-full uppercase">
                      FEATURED THUMBNAIL COLLECTION
                    </span>
                  </div>
                  <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight">
                    CREATIVE PORTFOLIO
                  </h1>
                  <p className="text-sm text-neutral-400 font-semibold tracking-wide uppercase">
                    Graphic Design & Sketch Portfolio
                  </p>
                  <p className="text-[#B8B8B8] text-sm max-w-xl leading-relaxed">
                    Welcome to my dedicated workspace showcasing high-conversion assets, traditional handcrafted sketches, and pixel-perfect graphic designs. Showcasing premium YouTube thumbnails designed for gaming, esports, tournaments, and content creators with bold visuals, cinematic compositions, and high click-through performance.
                  </p>
                  <p className="text-[#FF7A1A] text-xs font-mono leading-relaxed border-l-2 border-[#FF7A1A] pl-3">
                    A curated collection of high-converting gaming and esports thumbnails crafted to maximize clicks, engagement, and brand visibility.
                  </p>
                </div>

                {/* Micro Stats telemetry dashboard */}
                <div className="bg-[#0D0D0D] border border-[#262626] rounded-2xl p-6 grid grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <span className="block font-display text-2xl font-bold text-white">1000+</span>
                    <span className="block font-mono text-[9px] text-[#B8B8B8] uppercase">Thumbnails Designed</span>
                  </div>
                  <div className="space-y-1 border-l border-[#262626] pl-4">
                    <span className="block font-display text-2xl font-bold text-[#FF7A1A]">+60% CTR</span>
                    <span className="block font-mono text-[9px] text-[#B8B8B8] uppercase">Average Performance Boost</span>
                  </div>
                  <div className="space-y-1 border-l border-[#262626] pl-4">
                    <span className="block font-display text-2xl font-bold text-[#D4A017]">800+ Hours</span>
                    <span className="block font-mono text-[9px] text-[#B8B8B8] uppercase">Creative Experience</span>
                  </div>
                </div>
              </div>

              {/* Filtering bar and search category */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1A1A] pb-6">
                <div className="flex flex-wrap gap-2">
                  {['All', 'Gaming', 'Esports', 'BGMI', 'Tournament Poster'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setGraphicFilter(cat)}
                      className={`px-4 py-2 rounded-full font-mono text-xs transition-all duration-300 relative ${
                        graphicFilter === cat
                          ? 'text-white bg-[#FF7A1A] font-semibold shadow-lg shadow-[#FF7A1A]/10'
                          : 'text-[#B8B8B8] bg-[#0D0D0D] border border-[#262626] hover:border-[#FF7A1A]/40'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-4 flex-wrap sm:flex-nowrap">
                  <div className="flex items-center gap-2 bg-[#0D0D0D] border border-[#262626] p-1 rounded-xl">
                    <button
                      onClick={() => setPortfolioDisplayMode('grid')}
                      className={`px-3 py-1.5 rounded-lg font-mono text-[10px] uppercase font-bold flex items-center gap-1.5 transition-all ${
                        portfolioDisplayMode === 'grid'
                          ? 'bg-[#FF7A1A]/10 border border-[#FF7A1A]/30 text-[#FF7A1A]'
                          : 'text-neutral-400 border border-transparent hover:text-white'
                      }`}
                    >
                      <Layers size={11} /> Case Studies
                    </button>
                    <button
                      onClick={() => setPortfolioDisplayMode('preview')}
                      className={`px-3 py-1.5 rounded-lg font-mono text-[10px] uppercase font-bold flex items-center gap-1.5 transition-all ${
                        portfolioDisplayMode === 'preview'
                          ? 'bg-[#FF7A1A]/10 border border-[#FF7A1A]/30 text-[#FF7A1A]'
                          : 'text-neutral-400 border border-transparent hover:text-white'
                      }`}
                    >
                      <Play size={11} /> Full Previews
                    </button>
                  </div>

                  <span className="font-mono text-[10px] text-[#B8B8B8] hidden sm:inline">
                    SHOWING {GRAPHIC_PROJECTS.filter((p) => {
                      if (graphicFilter === 'All') return true;
                      if (graphicFilter === 'Gaming') return p.id === 'g-bgmi' || p.id === 'g-velorant' || p.id === 'g-banner';
                      if (graphicFilter === 'Esports') return p.id === 'g-bgmi' || p.id === 'g-velorant' || p.id === 'g-logo';
                      if (graphicFilter === 'BGMI') return p.id === 'g-bgmi';
                      if (graphicFilter === 'Tournament Poster') return p.id === 'g-velorant' || p.id === 'g-banner';
                      return false;
                    }).length} OF {GRAPHIC_PROJECTS.length} HIGH-VALUE CREATIVES
                  </span>
                </div>
              </div>

              {/* Graphic Design Grid with Animating View Modes */}
              <AnimatePresence mode="wait">
                {portfolioDisplayMode === 'grid' ? (
                  <motion.div
                    key="grid"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  >
                    {GRAPHIC_PROJECTS.filter((p) => {
                      if (graphicFilter === 'All') return true;
                      if (graphicFilter === 'Gaming') return p.id === 'g-bgmi' || p.id === 'g-velorant' || p.id === 'g-banner';
                      if (graphicFilter === 'Esports') return p.id === 'g-bgmi' || p.id === 'g-velorant' || p.id === 'g-logo';
                      if (graphicFilter === 'BGMI') return p.id === 'g-bgmi';
                      if (graphicFilter === 'Tournament Poster') return p.id === 'g-velorant' || p.id === 'g-banner';
                      return false;
                    }).map((project) => (
                      <motion.div
                        key={project.id}
                        onClick={() => setSelectedProject(project)}
                        className="group bg-[#0D0D0D] border border-[#262626] rounded-2xl overflow-hidden cursor-pointer hover:border-[#FF7A1A]/40 hover:shadow-2xl hover:shadow-[#FF7A1A]/5 transition-all duration-300 flex flex-col justify-between h-full relative"
                        layout
                      >
                        <div className="space-y-4">
                          {/* Project Image Panel */}
                          <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#262626]">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-60 group-hover:opacity-20 transition-opacity" />
                            <img
                              src={project.image}
                              alt={project.name}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            {/* Interactive View Case Study Indicator */}
                            <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="px-4 py-2 bg-[#FF7A1A] rounded-full text-white font-mono text-[10px] uppercase font-bold tracking-wider shadow-lg flex items-center gap-1.5 transform translate-y-3 group-hover:translate-y-0 transition-transform">
                                Open Case Study <ArrowUpRight size={12} />
                              </div>
                            </div>
                          </div>

                          {/* Metadata */}
                          <div className="px-6 space-y-2">
                            <div className="flex items-center justify-between text-[#B8B8B8] font-mono text-[11px]">
                              <span className="text-[#FF7A1A]">{project.category}</span>
                              <span>{project.year}</span>
                            </div>
                            <h3 className="font-display text-xl font-bold text-white group-hover:text-[#FF7A1A] transition-colors">
                              {project.name}
                            </h3>
                          </div>
                        </div>

                        {/* Description Summary Block */}
                        <div className="p-6 pt-4 space-y-4">
                          <p className="text-[#B8B8B8] text-xs leading-relaxed line-clamp-2">
                            {project.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.map((t) => (
                              <span key={t} className="px-2 py-0.5 bg-[#111111] border border-[#262626] rounded font-mono text-[9px] text-[#B8B8B8]">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="previews"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-12"
                  >
                    {GRAPHIC_PROJECTS.filter((p) => {
                      if (graphicFilter === 'All') return true;
                      if (graphicFilter === 'Gaming') return p.id === 'g-bgmi' || p.id === 'g-velorant' || p.id === 'g-banner';
                      if (graphicFilter === 'Esports') return p.id === 'g-bgmi' || p.id === 'g-velorant' || p.id === 'g-logo';
                      if (graphicFilter === 'BGMI') return p.id === 'g-bgmi';
                      if (graphicFilter === 'Tournament Poster') return p.id === 'g-velorant' || p.id === 'g-banner';
                      return false;
                    }).map((project) => (
                      <div key={project.id}>
                        <PortfolioPreviewCard
                          project={project}
                          onOpenCaseStudy={() => setSelectedProject(project)}
                        />
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Call to Action at Bottom */}
              <div className="bg-[#0D0D0D] border border-[#262626] rounded-3xl p-8 md:p-12 text-center relative overflow-hidden space-y-6">
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF7A1A]/5 to-transparent pointer-events-none" />
                <div className="relative z-10 max-w-xl mx-auto space-y-4">
                  <span className="font-mono text-xs tracking-widest text-[#FF7A1A] uppercase">LET'S CO-CREATE</span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold">Need Premium Thumbnails, Hand-drawn Sketches, or Custom Branding?</h3>
                  <p className="text-[#B8B8B8] text-xs leading-relaxed">
                    Let's collaborate to build stunning visual systems for your channel, business, or exhibition. Custom sizes, dynamic lighting, and guaranteed satisfaction.
                  </p>
                  <div className="flex justify-center gap-4 pt-4">
                    <button
                      onClick={() => {
                        const contactSec = document.getElementById('contact');
                        if (contactSec) {
                          contactSec.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="px-6 py-3 rounded-full bg-[#FF7A1A] text-white hover:bg-[#FF7A1A]/80 font-mono text-xs font-semibold flex items-center gap-2 transition-all"
                    >
                      Request a Custom Design <ArrowUpRight size={14} />
                    </button>
                    <button
                      onClick={() => {
                        setViewMode('home');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-6 py-3 rounded-full bg-[#111111] border border-[#262626] text-[#B8B8B8] hover:text-white hover:border-[#FF7A1A] font-mono text-xs font-semibold transition-all"
                    >
                      Return Home
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* 14. LUXURY CONTACT SECTION */}
          <section
            id="contact"
            ref={contactRef}
            className="py-24 px-6 md:px-12 max-w-5xl mx-auto space-y-16 relative"
          >
            {/* Back soft spotlight spotlight gradient */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#FF7A1A]/5 blur-[120px] pointer-events-none" />

            {/* Header */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#FF7A1A]" />
                <span className="font-mono text-xs tracking-widest text-[#FF7A1A] uppercase">LET'S CONNECT</span>
              </div>
              <h2 id="contact-heading" className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                Let's Build Your Next Winning Design
              </h2>
            </div>

            {/* Dual Grid: Contact info cards + Contact Form */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 relative z-10">
              
              {/* Left sidebar: Direct contacts */}
              <div className="lg:col-span-2 space-y-8">
                <div className="space-y-4">
                  <p className="text-white text-base font-semibold leading-relaxed">
                    Looking for premium esports graphics, YouTube thumbnails, logos, sketch art, or complete branding? Let's collaborate and create visuals that make your brand stand out in the gaming world.
                  </p>
                  <p className="text-[#B8B8B8] text-sm leading-relaxed">
                    Whether you need esports graphics, tournament posters, YouTube thumbnails, logo design, or complete brand identity, I'm here to turn your ideas into premium visuals that stand out.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Email Card */}
                  <div className="p-5 bg-[#0D0D0D] border border-[#262626] rounded-xl space-y-2">
                    <span className="font-mono text-[9px] text-[#FF7A1A] uppercase tracking-widest block font-bold">📧 EMAIL</span>
                    <a href="mailto:vp4022993@gmail.com" className="font-display text-sm md:text-base text-white hover:text-[#FF7A1A] transition-all font-bold">
                      vp4022993@gmail.com
                    </a>
                  </div>

                  {/* WhatsApp Card */}
                  <div className="p-5 bg-[#0D0D0D] border border-[#262626] rounded-xl space-y-2">
                    <span className="font-mono text-[9px] text-[#FF7A1A] uppercase tracking-widest block font-bold">📱 WHATSAPP</span>
                    <a href="https://wa.me/917351521798" target="_blank" rel="noreferrer" className="font-mono text-sm text-white hover:text-[#FF7A1A] transition-all font-bold block">
                      +917351521798
                    </a>
                  </div>

                  {/* Location Card */}
                  <div className="p-5 bg-[#0D0D0D] border border-[#262626] rounded-xl space-y-2">
                    <span className="font-mono text-[9px] text-[#FF7A1A] uppercase tracking-widest block font-bold">📍 LOCATION</span>
                    <span className="font-display text-sm text-white font-medium block">India</span>
                    <span className="font-mono text-[10px] text-[#B8B8B8] block">Available Worldwide 🌍</span>
                  </div>

                  {/* Available For Card */}
                  <div className="p-6 bg-gradient-to-tr from-[#111111] to-[#0A0A0A] border border-[#262626] rounded-xl space-y-4">
                    <h4 className="font-mono text-[10px] text-[#FF7A1A] uppercase tracking-widest font-bold flex items-center gap-2">
                      💬 AVAILABLE FOR
                    </h4>
                    <ul className="grid grid-cols-1 gap-2 font-mono text-xs text-[#B8B8B8]">
                      <li className="flex items-center gap-2"><span className="text-[#FF7A1A]">✦</span> Esports Graphics</li>
                      <li className="flex items-center gap-2"><span className="text-[#FF7A1A]">✦</span> Tournament Posters</li>
                      <li className="flex items-center gap-2"><span className="text-[#FF7A1A]">✦</span> YouTube Thumbnails</li>
                      <li className="flex items-center gap-2"><span className="text-[#FF7A1A]">✦</span> Logo Design</li>
                      <li className="flex items-center gap-2"><span className="text-[#FF7A1A]">✦</span> Sketch Art</li>
                      <li className="flex items-center gap-2"><span className="text-[#FF7A1A]">✦</span> Social Media Design</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right panel: Premium Contact form */}
              <div className="lg:col-span-3">
                <form
                  id="collaboration-form"
                  onSubmit={handleFormSubmit}
                  className="p-8 bg-[#0D0D0D] border border-[#262626] rounded-2xl space-y-6"
                >
                  <AnimatePresence mode="wait">
                    {formSubmitted ? (
                      <motion.div
                        key="success-prompt"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center py-12 space-y-4"
                      >
                        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
                          <Check size={28} />
                        </div>
                        <h3 className="font-display text-2xl font-bold text-white">Inquiry Sheet Submitted</h3>
                        <p className="text-[#B8B8B8] text-sm max-w-md mx-auto leading-relaxed">
                          Thank you for reaching out, <span className="text-white font-semibold">{formData.name}</span>! Your request was received successfully. I will review your project details and get back to you at <span className="text-white font-semibold">{formData.email}</span> within 24 hours.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div key="form-inputs" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-widest font-semibold block">FULL NAME *</label>
                            <input
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="Enter your full name"
                              className="w-full px-4 py-3 bg-[#050505] border border-[#262626] rounded-xl focus:border-[#FF7A1A] focus:outline-none font-mono text-sm text-white transition-all"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-widest font-semibold block">EMAIL ADDRESS *</label>
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="Enter your email"
                              className="w-full px-4 py-3 bg-[#050505] border border-[#262626] rounded-xl focus:border-[#FF7A1A] focus:outline-none font-mono text-sm text-white transition-all"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-widest font-semibold block">ORGANIZATION / BRAND</label>
                            <input
                              type="text"
                              value={formData.company}
                              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                              placeholder="Your Team or Company Name"
                              className="w-full px-4 py-3 bg-[#050505] border border-[#262626] rounded-xl focus:border-[#FF7A1A] focus:outline-none font-mono text-sm text-white transition-all"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-widest font-semibold block">PROJECT BUDGET</label>
                            <select
                              value={formData.budget}
                              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                              className="w-full px-4 py-3 bg-[#050505] border border-[#262626] rounded-xl focus:border-[#FF7A1A] focus:outline-none font-mono text-sm text-white transition-all appearance-none"
                            >
                              <option>Under $50</option>
                              <option>$50–100</option>
                              <option>$100–250</option>
                              <option>$250–500</option>
                              <option>$500+</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-widest font-semibold block">PROJECT TYPE</label>
                            <select
                              value={formData.projectType}
                              onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                              className="w-full px-4 py-3 bg-[#050505] border border-[#262626] rounded-xl focus:border-[#FF7A1A] focus:outline-none font-mono text-sm text-white transition-all"
                            >
                              <option>Esports Graphics</option>
                              <option>Tournament Poster</option>
                              <option>YouTube Thumbnail</option>
                              <option>Logo Design</option>
                              <option>Sketch Art</option>
                              <option>Social Media Design</option>
                              <option>Brand Identity</option>
                            </select>
                          </div>

                          <div className="space-y-2">
                            <label className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-widest font-semibold block">DELIVERY TIME</label>
                            <select
                              value={formData.timeline}
                              onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                              className="w-full px-4 py-3 bg-[#050505] border border-[#262626] rounded-xl focus:border-[#FF7A1A] focus:outline-none font-mono text-sm text-white transition-all"
                            >
                              <option>24 Hours</option>
                              <option>2–3 Days</option>
                              <option>1 Week</option>
                              <option>Flexible</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-widest font-semibold block">PROJECT DETAILS</label>
                          <textarea
                            rows={4}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="Tell me about your project, design style, references, deadline, and any specific requirements..."
                            className="w-full px-4 py-3 bg-[#050505] border border-[#262626] rounded-xl focus:border-[#FF7A1A] focus:outline-none font-mono text-sm text-white transition-all resize-none"
                          />
                        </div>

                        {/* Drag and Drop File Upload target as per guidelines */}
                        <div className="space-y-2">
                          <label className="font-mono text-[10px] text-[#B8B8B8] uppercase tracking-widest font-semibold block">FILE UPLOAD</label>
                          <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`border-2 border-dashed rounded-xl p-5 text-center transition-all ${
                              isDraggingFile
                                ? 'border-[#FF7A1A] bg-[#FF7A1A]/5'
                                : 'border-[#262626] hover:border-[#FF7A1A]/50 bg-[#050505]'
                            }`}
                          >
                            <input
                              type="file"
                              id="brief-file-input"
                              onChange={handleManualFileSelect}
                              className="hidden"
                            />
                            <label htmlFor="brief-file-input" className="cursor-pointer space-y-2 block">
                              <div className="flex justify-center text-[#B8B8B8]">
                                <Upload size={24} className="group-hover:animate-bounce" />
                              </div>
                              <p className="font-mono text-xs text-white">
                                {uploadedFileName ? (
                                  <span className="text-emerald-400 font-bold">{uploadedFileName} selected</span>
                                ) : (
                                  <span>Upload your logo, references, screenshots, or project brief.</span>
                                )}
                              </p>
                              <p className="font-mono text-[9px] text-[#B8B8B8]">Max file size: 10MB (PDF, DOCX, PNG)</p>
                            </label>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full py-4 bg-[#FF7A1A] hover:bg-[#FF7A1A]/80 text-white font-mono text-sm font-bold rounded-xl text-center transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF7A1A]/10 cursor-pointer"
                        >
                          Let's Work Together 🚀 <Send size={14} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>

            </div>
          </section>

          {/* 15. FOOTER */}
          <footer className="bg-[#050505] border-t border-[#111111] pt-24 pb-12 px-6 md:px-12">
            <div className="max-w-5xl mx-auto space-y-16">
              
              {/* Huge Typography callout */}
              <div className="text-center space-y-6">
                <h2 className="font-display text-4xl md:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-none uppercase">
                  LET'S CREATE SOMETHING EPIC TOGETHER
                </h2>
                <div className="h-[2px] w-24 bg-gradient-to-r from-[#FF7A1A] to-[#D4A017] mx-auto" />
              </div>

              {/* Layout links */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-8 border-t border-[#111111]/80 text-left">
                {/* Brand */}
                <div className="space-y-4">
                  <span className="font-display text-xl font-bold text-white tracking-widest uppercase">VISHU GFX</span>
                  <p className="font-mono text-xs text-[#B8B8B8] leading-relaxed">
                    Creating bold, high-impact esports graphics, logos, YouTube thumbnails, tournament branding, and social media designs that help gaming brands stand out worldwide.
                  </p>
                </div>

                {/* Directory */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] text-[#FF7A1A] uppercase tracking-widest font-bold">Directory</h4>
                  <ul className="space-y-2 font-mono text-xs text-[#B8B8B8]">
                    <li><a href="#home" className="hover:text-white transition-colors">01 / Home</a></li>
                    <li><a href="#about" className="hover:text-white transition-colors">02 / About</a></li>
                    <li><a href="#portfolio" className="hover:text-white transition-colors">03 / Portfolio</a></li>
                    <li><a href="#services" className="hover:text-white transition-colors">04 / Services</a></li>
                    <li><a href="#testimonials" className="hover:text-white transition-colors">05 / Testimonials</a></li>
                    <li><a href="#contact" className="hover:text-white transition-colors">06 / Contact</a></li>
                  </ul>
                </div>

                {/* Services */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] text-[#FF7A1A] uppercase tracking-widest font-bold">SERVICES</h4>
                  <ul className="space-y-2 font-mono text-xs text-[#B8B8B8]">
                    <li>Esports Graphics</li>
                    <li>Tournament Posters</li>
                    <li>YouTube Thumbnails</li>
                    <li>Logo & Brand Identity</li>
                    <li>Sketch Art</li>
                    <li>Social Media Design</li>
                  </ul>
                </div>

                {/* Contact quick links */}
                <div className="space-y-4">
                  <h4 className="font-mono text-[10px] text-[#FF7A1A] uppercase tracking-widest font-bold">CONTACT</h4>
                  <div className="font-mono text-xs text-[#B8B8B8] space-y-1">
                    <p>📧 vp4822993@gmail.com</p>
                    <p>INSTAGRAM ID - VISHU GFX</p>
                    <p>🌍 India</p>
                  </div>
                  <p className="font-mono text-xs text-[#FF7A1A] font-semibold pt-1">
                    💬 Available for Freelance Projects
                  </p>
                  <button
                    onClick={scrollToTop}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#D4A017] hover:text-[#FF7A1A] transition-colors bg-transparent border-0 focus:outline-none cursor-pointer pt-2"
                  >
                    ⬆ Back To Top
                  </button>
                </div>
              </div>

              {/* Bottom Copyright and telemetries */}
              <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#111111]/80 gap-4">
                <span className="font-mono text-[10px] text-[#B8B8B8]">
                  © 2026 VISHU GFX . All Rights Reserved.
                </span>

                <span className="font-mono text-[10px] text-[#B8B8B8]">
                  Designed & Developed by VISHU GFX
                </span>
              </div>

            </div>
          </footer>
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </>
      )}
    </div>
  );
}

// Simple local duplicate definitions for un-installed icons to stay robust, self-contained, and performant
function MessageSquareIcon(props: any) {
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
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function DribbbleIcon(props: any) {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.49-11.05 1-11.6 8.56" />
    </svg>
  );
}

function BehanceIcon(props: any) {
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
      <path d="M12 12a3 3 0 1 0 0-6H3v12h9a3 3 0 1 0 0-6Z" />
      <path d="M3 12h9" />
      <path d="M16 8h6" />
      <path d="M16 12a3 3 0 1 0 6 0" />
    </svg>
  );
}
