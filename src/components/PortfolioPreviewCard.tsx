import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Maximize2,
  X,
  ArrowUpRight,
  Sparkles,
  Award,
  Zap,
  Info
} from 'lucide-react';
import { Project } from '../types';

interface PortfolioPreviewCardProps {
  project: Project;
  onOpenCaseStudy: () => void;
}

export default function PortfolioPreviewCard({ project, onOpenCaseStudy }: PortfolioPreviewCardProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const images = project.gallery || [project.image];

  // Auto-play / Slideshow slideshow logic
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying, images.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIdx((prev) => (prev + 1) % images.length);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-[#0D0D0D] border border-[#262626] rounded-3xl overflow-hidden shadow-2xl p-6 lg:p-8 space-y-6 hover:border-[#FF7A1A]/30 transition-all duration-300"
    >
      {/* Upper bar: Title & Badge */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#1A1A1A] pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-[10px] tracking-widest text-[#FF7A1A] uppercase px-2.5 py-0.5 rounded bg-[#FF7A1A]/10 border border-[#FF7A1A]/20">
              {project.category}
            </span>
            <span className="font-mono text-[10px] text-neutral-500">{project.year}</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white hover:text-[#FF7A1A] transition-colors">
            {project.name}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {/* Slideshow button */}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 rounded-lg border font-mono text-[10px] uppercase font-semibold flex items-center gap-1.5 transition-all ${
              isPlaying
                ? 'bg-[#FF7A1A]/10 border-[#FF7A1A] text-[#FF7A1A] shadow-md shadow-[#FF7A1A]/10'
                : 'bg-[#111111] border-[#262626] text-neutral-400 hover:text-white hover:border-neutral-500'
            }`}
            title="Toggle slideshow autoplay"
          >
            {isPlaying ? (
              <>
                <Pause size={10} className="animate-pulse" /> Autoplay ON
              </>
            ) : (
              <>
                <Play size={10} /> Autoplay
              </>
            )}
          </button>
          
          <button
            onClick={onOpenCaseStudy}
            className="px-3.5 py-1.5 rounded-lg bg-[#111111] border border-[#262626] text-white hover:border-[#FF7A1A] font-mono text-[10px] uppercase font-semibold flex items-center gap-1 transition-all"
          >
            Full Case Study <ArrowUpRight size={10} />
          </button>
        </div>
      </div>

      {/* Main split display block */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Interactive Image Panel: lg:col-span-7 */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-[#262626] bg-[#050505] group">
            {/* Overlay gradient */}
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none" />

            {/* Custom high-conversion badge */}
            <div className="absolute top-4 left-4 z-20 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-lg">
              <Sparkles size={11} className="text-[#FF7A1A]" />
              <span className="font-mono text-[9px] text-[#B8B8B8] uppercase tracking-wider font-semibold">
                High-Converting GFX
              </span>
            </div>

            {/* Image display switcher with animation */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIdx}
                  src={images[activeIdx]}
                  alt={`${project.name} - slide ${activeIdx + 1}`}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
            </div>

            {/* Quick action buttons on hover */}
            <div className="absolute inset-0 z-20 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-black/75 hover:bg-[#FF7A1A] text-white border border-white/10 hover:border-transparent flex items-center justify-center transition-all shadow-lg active:scale-95"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-black/75 hover:bg-[#FF7A1A] text-white border border-white/10 hover:border-transparent flex items-center justify-center transition-all shadow-lg active:scale-95"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Maximize Lightbox button */}
            <button
              onClick={() => setIsLightboxOpen(true)}
              className="absolute bottom-4 right-4 z-20 w-8 h-8 rounded-lg bg-black/80 hover:bg-white text-white hover:text-black border border-white/10 flex items-center justify-center transition-all shadow-lg"
              title="Open full view"
            >
              <Maximize2 size={13} />
            </button>

            {/* Slideshow progress bar indicator */}
            {isPlaying && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1F1F1F] z-20">
                <motion.div
                  key={activeIdx}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 4, ease: "linear" }}
                  className="h-full bg-[#FF7A1A]"
                />
              </div>
            )}
          </div>

          {/* Miniature gallery grid selection strip */}
          <div className="flex items-center gap-3 overflow-x-auto py-1 scrollbar-thin">
            {images.map((img, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveIdx(idx);
                    setIsPlaying(false);
                  }}
                  className={`relative w-20 aspect-video rounded-lg overflow-hidden border transition-all duration-300 ${
                    isActive
                      ? 'border-[#FF7A1A] scale-[1.04] ring-1 ring-[#FF7A1A]/20'
                      : 'border-[#262626] opacity-60 hover:opacity-100 hover:border-neutral-500'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Preview slide thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <span className="absolute bottom-0.5 right-1 text-[8px] font-mono bg-black/75 px-1 rounded text-neutral-400">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content details and analytical parameters: lg:col-span-5 */}
        <div className="lg:col-span-5 space-y-5 lg:pl-4">
          <div className="space-y-2">
            <span className="font-mono text-[9px] tracking-wider text-neutral-500 uppercase block">
              Core Deliverable & Purpose
            </span>
            <p className="text-neutral-300 text-sm leading-relaxed font-sans">
              {project.description}
            </p>
          </div>

          {/* Quick specs list */}
          <div className="grid grid-cols-2 gap-4 bg-[#111111] border border-[#262626] rounded-2xl p-4">
            <div>
              <span className="block font-mono text-[9px] text-[#B8B8B8] uppercase mb-1">GFX Style</span>
              <span className="text-white text-xs font-semibold">{project.role}</span>
            </div>
            <div>
              <span className="block font-mono text-[9px] text-[#B8B8B8] uppercase mb-1">Primary Tools</span>
              <div className="flex flex-wrap gap-1">
                {project.tech.map((t) => (
                  <span key={t} className="text-white text-[10px] font-semibold bg-[#262626] px-1.5 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Showcase details from full spec */}
          <div className="space-y-3 pt-2">
            {project.results && (
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Award size={11} className="text-green-400" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-neutral-400 uppercase font-semibold">
                    Measurable Result
                  </span>
                  <span className="text-neutral-300 text-xs">{project.results}</span>
                </div>
              </div>
            )}

            {project.longDescription && (
              <div className="flex items-start gap-2.5">
                <div className="w-5 h-5 rounded bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Info size={11} className="text-blue-400" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-neutral-400 uppercase font-semibold">
                    Case Study Synopsis
                  </span>
                  <span className="text-neutral-300 text-xs line-clamp-2">{project.longDescription}</span>
                </div>
              </div>
            )}
          </div>

          {/* Mini guide instructions */}
          <div className="font-mono text-[9px] text-neutral-500 flex items-center gap-1.5 border-t border-[#1A1A1A] pt-4">
            <Zap size={10} className="text-[#FF7A1A]" />
            <span>Click any thumbnail image above or toggle Autoplay for high-resolution review.</span>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col justify-between p-4 md:p-8"
          >
            {/* Header */}
            <div className="flex justify-between items-center text-white z-10">
              <div>
                <span className="font-mono text-xs text-[#FF7A1A] tracking-wider uppercase">
                  {project.category}
                </span>
                <h4 className="font-display text-lg font-bold">{project.name}</h4>
              </div>
              <button
                onClick={() => setIsLightboxOpen(false)}
                className="w-10 h-10 rounded-full bg-[#111111] hover:bg-neutral-800 border border-[#262626] flex items-center justify-center transition-all text-neutral-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Main Interactive Slide container */}
            <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
              {/* Previous button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
                }}
                className="absolute left-4 z-10 w-12 h-12 rounded-full bg-black/50 hover:bg-[#FF7A1A] text-white flex items-center justify-center border border-white/10 transition-all active:scale-95"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Next button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx((prev) => (prev + 1) % images.length);
                }}
                className="absolute right-4 z-10 w-12 h-12 rounded-full bg-black/50 hover:bg-[#FF7A1A] text-white flex items-center justify-center border border-white/10 transition-all active:scale-95"
              >
                <ChevronRight size={24} />
              </button>

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIdx}
                  src={images[activeIdx]}
                  alt={`${project.name} - lightbox ${activeIdx + 1}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl border border-white/5"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
            </div>

            {/* Footer indicators */}
            <div className="flex flex-col items-center gap-3 z-10">
              <span className="font-mono text-xs text-neutral-400">
                Image {activeIdx + 1} of {images.length}
              </span>
              <div className="flex gap-2">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      idx === activeIdx ? 'bg-[#FF7A1A] w-6' : 'bg-neutral-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
