import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowUpRight, Github, CheckCircle2, Star, Layers, Sparkles, BookOpen } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);
  const [activeImageState, setActiveImageState] = useState<string | null>(null);

  if (!project) return null;

  const currentImage = activeImageState || project.image;

  const handleCopyColor = (color: string) => {
    navigator.clipboard.writeText(color);
    setCopiedColor(color);
    setTimeout(() => setCopiedColor(null), 1500);
  };

  return (
    <AnimatePresence>
      <motion.div
        id="project-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-end bg-black/80 backdrop-blur-xl overflow-y-auto p-0 md:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Modal Outer Container */}
        <motion.div
          id="project-modal-container"
          className="relative w-full max-w-5xl min-h-screen md:min-h-[90vh] bg-[#0D0D0D] border-0 md:border border-[#262626] rounded-none md:rounded-2xl overflow-hidden shadow-2xl flex flex-col mx-auto"
          initial={{ y: 100, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 100, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        >
          {/* Glowing accent border top */}
          <div className="h-[2px] w-full bg-gradient-to-r from-[#FF7A1A] to-[#D4A017] sticky top-0 z-30" />

          {/* Sticky Header */}
          <div className="sticky top-[2px] z-20 flex items-center justify-between bg-[#0D0D0D]/90 backdrop-blur-md px-6 py-4 border-b border-[#262626]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-[#FF7A1A] uppercase">
                {project.year} Case Study
              </span>
              <span className="text-[#262626]">|</span>
              <span className="font-mono text-xs text-[#B8B8B8]">{project.category}</span>
            </div>
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="w-10 h-10 rounded-full border border-[#262626] flex items-center justify-center text-white hover:bg-[#FF7A1A]/10 hover:text-[#FF7A1A] hover:border-[#FF7A1A] transition-all duration-300"
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-6 md:px-12 py-8 space-y-12">
            {/* Project Hero Title */}
            <div className="space-y-4">
              <h2 id="modal-project-title" className="font-display text-4xl md:text-6xl font-bold tracking-tight text-white">
                {project.name}
              </h2>
              <p className="font-mono text-sm text-[#B8B8B8] max-w-xl">
                Role: <span className="text-[#FF7A1A]">{project.role}</span>
              </p>
            </div>

            {/* Main Visual Image Showcase */}
            <div className="relative aspect-video rounded-xl overflow-hidden border border-[#262626] group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
              <img
                src={currentImage}
                alt={project.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 z-10 flex gap-3">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-black/60 backdrop-blur-md border border-[#262626] rounded-full font-mono text-[10px] text-[#B8B8B8]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Gallery Images Selection if available */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A1A]" />
                  <span className="font-mono text-xs text-[#B8B8B8] uppercase tracking-wider font-semibold">
                    Interactive Portfolio Gallery ({project.gallery.length} Images)
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {project.gallery.map((imgUrl, idx) => {
                    const isActive = currentImage === imgUrl;
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveImageState(imgUrl)}
                        className={`relative aspect-video rounded-lg overflow-hidden border bg-[#111111] transition-all duration-300 group/thumb ${
                          isActive
                            ? 'border-[#FF7A1A] ring-1 ring-[#FF7A1A]/30 scale-[1.02]'
                            : 'border-[#262626] opacity-70 hover:opacity-100 hover:border-white/50'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`Gallery item ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover/thumb:bg-transparent transition-colors" />
                        <div className="absolute bottom-1 right-2 bg-black/75 px-1.5 py-0.5 rounded text-[9px] font-mono text-[#B8B8B8]">
                          0{idx + 1}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Split Content: Project Overview & Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
              {/* Detailed Description */}
              <div className="lg:col-span-2 space-y-4">
                <h3 className="font-display text-xl font-medium text-[#FF7A1A] flex items-center gap-2">
                  <BookOpen size={18} /> Deep Narrative
                </h3>
                <p className="text-[#B8B8B8] text-base leading-relaxed whitespace-pre-line">
                  {project.longDescription}
                </p>
              </div>

              {/* Sidebar: Meta info */}
              <div className="p-6 bg-[#111111] border border-[#262626] rounded-xl h-fit space-y-6">
                <div>
                  <h4 className="font-mono text-xs text-[#B8B8B8] uppercase tracking-widest mb-2">Core Deliverables</h4>
                  <ul className="space-y-2 text-sm text-white">
                    <li className="flex items-center gap-2">
                      <span className="text-[#FF7A1A]">✦</span> Interaction Architecture
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#FF7A1A]">✦</span> Custom Design System
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#FF7A1A]">✦</span> High-Fidelity UI Screens
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-[#FF7A1A]">✦</span> Animated Prototypes
                    </li>
                  </ul>
                </div>

                <div className="h-[1px] bg-[#262626]" />

                <div className="flex gap-4">
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="flex-1 px-4 py-2 bg-[#FF7A1A] hover:bg-[#FF7A1A]/80 text-white font-mono text-xs rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Live Demo <ArrowUpRight size={14} />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-[#050505] border border-[#262626] hover:border-[#FF7A1A] text-[#B8B8B8] hover:text-white font-mono text-xs rounded-lg flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Github size={14} /> Repository
                  </a>
                </div>
              </div>
            </div>

            <div className="h-[1px] bg-[#262626]" />

            {/* Design Process Walkthrough */}
            <div className="space-y-6">
              <h3 className="font-display text-2xl font-semibold text-white flex items-center gap-2">
                <Layers className="text-[#FF7A1A]" size={22} /> Systemic Design Process
              </h3>
              <p className="text-[#B8B8B8] leading-relaxed max-w-3xl">
                {project.process}
              </p>

              {/* Wireframe Dynamic Showcase Block */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="p-5 bg-[#111111] border border-[#262626] rounded-xl space-y-4">
                  <div className="flex justify-between items-center text-[#B8B8B8] font-mono text-xs">
                    <span>Wireframe Module</span>
                    <span>v1.0</span>
                  </div>
                  {/* Visual skeletal box representing wireframe */}
                  <div className="border border-dashed border-[#262626] rounded-lg p-4 space-y-3 bg-[#050505]">
                    <div className="h-6 w-1/3 bg-[#111111] rounded" />
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-10 bg-[#111111] rounded col-span-2" />
                      <div className="h-10 bg-[#111111] rounded" />
                    </div>
                    <div className="h-3 w-full bg-[#111111] rounded" />
                    <div className="h-3 w-4/5 bg-[#111111] rounded" />
                  </div>
                  <p className="font-mono text-[11px] text-[#B8B8B8]">
                    Structuring dynamic page grids with optimized spacing tokens.
                  </p>
                </div>

                <div className="p-5 bg-[#111111] border border-[#262626] rounded-xl space-y-4">
                  <div className="flex justify-between items-center text-[#B8B8B8] font-mono text-xs">
                    <span>Tactile Flow Mapping</span>
                    <span>UX-2.4</span>
                  </div>
                  <div className="border border-dashed border-[#262626] rounded-lg p-4 space-y-3 bg-[#050505] flex flex-col justify-center items-center h-28">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full border border-[#FF7A1A]/30 flex items-center justify-center text-[#FF7A1A] font-mono text-xs">1</div>
                      <div className="w-8 h-[1px] bg-[#262626]" />
                      <div className="w-8 h-8 rounded-full border border-[#D4A017]/30 flex items-center justify-center text-[#D4A017] font-mono text-xs">2</div>
                    </div>
                  </div>
                  <p className="font-mono text-[11px] text-[#B8B8B8]">
                    Friction point analysis during multi-step customer checkout.
                  </p>
                </div>

                <div className="p-5 bg-[#111111] border border-[#262626] rounded-xl space-y-4">
                  <div className="flex justify-between items-center text-[#B8B8B8] font-mono text-xs">
                    <span>Responsive Adaptation</span>
                    <span>12-Col</span>
                  </div>
                  <div className="border border-dashed border-[#262626] rounded-lg p-4 space-y-2 bg-[#050505]">
                    <div className="grid grid-cols-4 gap-1.5">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="h-8 bg-[#111111] rounded border border-[#262626]" />
                      ))}
                    </div>
                  </div>
                  <p className="font-mono text-[11px] text-[#B8B8B8]">
                    Figma grid alignment configured for ultra-wide displays and laptops.
                  </p>
                </div>
              </div>
            </div>

            <div className="h-[1px] bg-[#262626]" />

            {/* Typography & Color Palette Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h4 className="font-display text-xl font-medium text-white flex items-center gap-2">
                  <Sparkles className="text-[#D4A017]" size={18} /> Typographic Pairings
                </h4>
                <div className="p-6 bg-[#111111] border border-[#262626] rounded-xl space-y-4">
                  <div>
                    <span className="font-mono text-[10px] text-[#B8B8B8] uppercase block mb-1">Display Headings</span>
                    <p className="font-display text-2xl font-bold tracking-tight text-white">Space Grotesk</p>
                  </div>
                  <div className="h-[1px] bg-[#262626]" />
                  <div>
                    <span className="font-mono text-[10px] text-[#B8B8B8] uppercase block mb-1">Functional Body Text</span>
                    <p className="font-sans text-lg text-[#B8B8B8]">Inter</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-display text-xl font-medium text-white flex items-center gap-2">
                  <span className="text-[#FF7A1A]">✦</span> Color Palette Tokens
                </h4>
                <div className="p-6 bg-[#111111] border border-[#262626] rounded-xl">
                  <div className="flex items-center gap-4 flex-wrap">
                    {project.colorPalette.map((color) => (
                      <button
                        key={color}
                        onClick={() => handleCopyColor(color)}
                        className="group flex flex-col items-center gap-2 focus:outline-none"
                      >
                        <div
                          className="w-12 h-12 rounded-lg border border-[#262626] group-hover:scale-105 transition-transform relative"
                          style={{ backgroundColor: color }}
                        >
                          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                        </div>
                        <span className="font-mono text-[10px] text-[#B8B8B8] uppercase group-hover:text-white transition-colors">
                          {copiedColor === color ? 'Copied' : color}
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="font-mono text-[10px] text-[#B8B8B8] mt-4">
                    Click swatch token to copy HEX values directly to clipboard.
                  </p>
                </div>
              </div>
            </div>

            <div className="h-[1px] bg-[#262626]" />

            {/* Results Column */}
            <div className="p-6 bg-[#111111] border border-[#262626] rounded-xl space-y-4">
              <h4 className="font-display text-lg font-medium text-white flex items-center gap-2">
                <CheckCircle2 className="text-[#FF7A1A]" size={20} /> Measurable Impact & Achievements
              </h4>
              <p className="text-[#B8B8B8] text-sm leading-relaxed">
                {project.results}
              </p>
            </div>

            {/* Testimonial Card */}
            {project.testimonial && (
              <div className="p-8 rounded-xl bg-gradient-to-tr from-[#111111] to-[#0A0A0A] border border-[#262626] relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 p-8 text-7xl font-display font-semibold text-[#FF7A1A]/5 select-none pointer-events-none">
                  “
                </div>
                <div className="flex gap-1 text-[#D4A017]">
                  {Array.from({ length: project.testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="text-white text-lg italic leading-relaxed">
                  "{project.testimonial.quote}"
                </blockquote>
                <div className="flex items-center gap-4">
                  <img
                    src={project.testimonial.avatar}
                    alt={project.testimonial.author}
                    className="w-10 h-10 rounded-full object-cover border border-[#262626]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="font-display text-sm font-semibold text-white">{project.testimonial.author}</h5>
                    <p className="font-mono text-xs text-[#B8B8B8]">{project.testimonial.company}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sticky footer close triggers */}
          <div className="p-6 border-t border-[#262626] bg-[#050505] flex justify-end gap-4">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-[#0D0D0D] border border-[#262626] hover:border-[#FF7A1A] hover:text-[#FF7A1A] text-white font-mono text-xs rounded-lg transition-all"
            >
              Close Sheet
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
