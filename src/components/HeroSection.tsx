import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Download, ArrowRight, Play, Heart, RefreshCw, BarChart2 } from 'lucide-react';
import { QUIZ_QUESTIONS, ARCHETYPES } from '../data';

interface HeroSectionProps {
  onScrollToCTA: () => void;
  onOpenWorkspace: () => void;
  onSelectArchetype: (archetypeId: string) => void;
}

export default function HeroSection({ onScrollToCTA, onOpenWorkspace, onSelectArchetype }: HeroSectionProps) {
  const [currentStep, setCurrentStep] = useState<number>(-1); // -1 = landing screen, 0,1,2 = questions, 3 = result screen
  const [answers, setAnswers] = useState<string[]>([]);
  const [calculatedArchetype, setCalculatedArchetype] = useState<string | null>(null);

  const startQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setCalculatedArchetype(null);
  };

  const handleSelectOption = (archetype: string) => {
    const nextAnswers = [...answers, archetype];
    setAnswers(nextAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate majority archetype or last selected
      const counts: { [key: string]: number } = {};
      let maxCount = 0;
      let dominant = nextAnswers[0];

      nextAnswers.forEach((ans) => {
        counts[ans] = (counts[ans] || 0) + 1;
        if (counts[ans] > maxCount) {
          maxCount = counts[ans];
          dominant = ans;
        }
      });

      setCalculatedArchetype(dominant);
      setCurrentStep(3);
      onSelectArchetype(dominant);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(-1);
    setAnswers([]);
    setCalculatedArchetype(null);
  };

  return (
    <section id="hero" className="relative overflow-hidden pt-12 pb-20 md:py-28 lg:py-32">
      {/* Absolute background element mesh and lighting decor */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
      
      {/* Blur gradients / orb glow */}
      <div className="absolute top-[10%] left-[8%] h-[300px] w-[300px] rounded-full bg-indigo-600/10 glow-orb pointer-events-none animate-pulse-subtle"></div>
      <div className="absolute bottom-[15%] right-[5%] h-[400px] w-[400px] rounded-full bg-purple-700/10 glow-orb pointer-events-none animate-pulse-subtle" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-purple-900/5 glow-orb pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Main Copywriting Area (Left Column) */}
          <div className="text-center lg:col-span-7 lg:text-left">
            
            {/* Small Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-500/35 bg-indigo-950/20 px-3.5 py-1 text-xs font-medium text-indigo-300 backdrop-blur-md mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span>Interactive Emotional Experience • Jurnal Refleksi Mandiri</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-5xl lg:text-6xl"
            >
              Kadang yang paling <span className="text-zinc-500 italic font-serif">melelahkan</span><br />
              bukan hidupnya. <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-blue-400">
                Tapi luka lama yang belum selesai.
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base text-neutral-400 sm:text-lg leading-relaxed mx-auto lg:mx-0"
            >
              Worksheet refleksi diri untuk membantumu memetakan overthinking, merawat inner child yang lelah, dan memahami akar luka emosional yang diam-diam mempengaruhi caramu mengambil keputusan hari ini.
            </motion.p>

            {/* CTA Group */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={onScrollToCTA}
                className="group relative flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:scale-[1.02] hover:shadow-indigo-500/30 active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="h-4.5 w-4.5 transition-transform group-hover:rotate-12 text-indigo-200" />
                <span>Lihat Isi Worksheet</span>
                
                {/* Visual glow element */}
                <span className="absolute -inset-[1px] -z-10 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 opacity-60 blur-xs group-hover:opacity-100 transition-opacity"></span>
              </button>

              <button
                onClick={onOpenWorkspace}
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/40 px-6 py-3.5 text-sm font-semibold text-neutral-300 transition-colors hover:bg-neutral-800 hover:text-white cursor-pointer backdrop-blur-md"
              >
                <Play className="h-4 w-4 text-indigo-400 fill-indigo-400/20" />
                <span>Mulai Refleksi Diri</span>
              </button>
            </motion.div>

            {/* Trust Stat Bar (Minimal & Real) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 flex items-center justify-center lg:justify-start space-x-8 border-t border-neutral-900 pt-8"
            >
              <div>
                <p className="font-display text-2xl font-bold text-white">4.9<span className="text-purple-500">/5</span></p>
                <p className="text-xs text-neutral-500 font-mono mt-1">EVALUASI PSIKOLOGI</p>
              </div>
              <div className="h-8 w-[1px] bg-neutral-900"></div>
              <div>
                <p className="font-display text-2xl font-bold text-white">100%</p>
                <p className="text-xs text-neutral-500 font-mono mt-1">ANONIM & MANDIRI</p>
              </div>
              <div className="h-8 w-[1px] bg-neutral-900"></div>
              <div>
                <p className="font-display text-2xl font-bold text-white">12,400+</p>
                <p className="text-xs text-neutral-500 font-mono mt-1">GENERASI MUDA HEALED</p>
              </div>
            </motion.div>

          </div>

          {/* Interactive Floating Dashboard Mockup (Right Column) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto max-w-[450px] rounded-2xl border border-neutral-800/80 bg-neutral-950/70 p-5 shadow-2xl backdrop-blur-xl shadow-purple-950/20 md:p-6 animate-float"
            >
              {/* Sleek Browser Frame Top Bar */}
              <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-4">
                <div className="flex items-center space-x-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-neutral-800"></div>
                  <div className="h-2.5 w-2.5 rounded-full bg-neutral-800"></div>
                  <div className="h-2.5 w-2.5 rounded-full bg-neutral-800"></div>
                  <span className="text-xs text-neutral-500 font-mono pl-2">reflex-tool-app.io</span>
                </div>
                <div className="flex items-center space-x-1.5 rounded bg-neutral-900/60 px-2 py-0.5 border border-purple-500/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse"></span>
                  <span className="font-mono text-[9px] text-purple-300">DIAGNOSTIC CORE</span>
                </div>
              </div>

              {/* Dynamic State Engine Panel */}
              <AnimatePresence mode="wait">
                {currentStep === -1 && (
                  <motion.div
                    key="landing"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="space-y-2">
                      <p className="text-[10px] text-purple-400 font-mono uppercase tracking-wider">AI DIAGNOSTIC PREVIEW</p>
                      <h3 className="text-lg font-semibold text-white tracking-tight">Ketahui Akar Luka Emosionalmu Dalam 3 Detik</h3>
                      <p className="text-sm text-neutral-400 leading-relaxed">
                        Coba simulator pemindai respon trauma berikut untuk memetakan jenis worksheet yang paling sesuai dengan kebutuhan jiwamu saat ini.
                      </p>
                    </div>

                    <div className="rounded-xl border border-neutral-900 bg-neutral-900/30 p-3.5 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                        <span>ESTIMATED DURATION:</span>
                        <span className="text-neutral-300">30 DETIK</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-neutral-500 font-mono">
                        <span>ACCURACY LEVEL:</span>
                        <span className="text-purple-400 font-semibold text-xs">HIGH</span>
                      </div>
                      <div className="border-t border-neutral-900 pt-2.5 flex items-center gap-2">
                        <div className="h-1 w-full bg-neutral-900 rounded-full overflow-hidden">
                          <div className="h-full bg-purple-500 w-1/3"></div>
                        </div>
                        <span className="text-[10px] font-mono text-purple-400">READY</span>
                      </div>
                    </div>

                    <button
                      onClick={startQuiz}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 py-3 text-xs font-semibold text-white border border-neutral-800 transition-colors hover:bg-neutral-800 hover:border-neutral-700 cursor-pointer"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                      <span>Mulai Tes Respon Trauma</span>
                    </button>
                  </motion.div>
                )}

                {currentStep >= 0 && currentStep <= 2 && (
                  <motion.div
                    key={`q-${currentStep}`}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono">
                      <span>REFLEKSI AKAR LUKA</span>
                      <span className="text-purple-400">PERTANYAAN {currentStep + 1} DARI 3</span>
                    </div>

                    <div className="h-1 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-purple-500 to-indigo-500"
                        style={{ width: `${((currentStep + 1) / 3) * 100}%` }}
                        layout
                      />
                    </div>

                    <p className="text-sm font-medium text-white min-h-[50px] leading-relaxed">
                      {QUIZ_QUESTIONS[currentStep].text}
                    </p>

                    <div className="space-y-2 pt-2">
                      {QUIZ_QUESTIONS[currentStep].options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSelectOption(opt.archetype)}
                          className="w-full text-left rounded-xl border border-neutral-850 bg-neutral-900/30 p-3 text-xs text-neutral-300 transition-all hover:bg-neutral-900/90 hover:border-purple-500/45 hover:text-white cursor-pointer active:scale-[0.99]"
                        >
                          {opt.text}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && calculatedArchetype && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-4"
                  >
                    <div className="text-center py-2">
                      <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-500/25 mb-3 animate-pulse">
                        <Heart className="h-5 w-5 text-purple-400 fill-purple-400/20" />
                      </div>
                      <span className="rounded-full border border-purple-500/20 bg-purple-950/30 px-2.5 py-0.5 text-[9px] font-mono text-purple-300 uppercase tracking-wider">
                        {ARCHETYPES[calculatedArchetype].badge}
                      </span>
                      <h4 className="text-md font-semibold text-white mt-2">
                        {ARCHETYPES[calculatedArchetype].name}
                      </h4>
                    </div>

                    <div className="rounded-xl border border-neutral-900 bg-neutral-900/30 p-3 space-y-2.5 text-xs text-neutral-400">
                      <p className="leading-relaxed">
                        {ARCHETYPES[calculatedArchetype].description}
                      </p>
                      <p className="border-t border-neutral-900 pt-2 text-[11px] text-neutral-500 font-serif italic">
                        {ARCHETYPES[calculatedArchetype].quote}
                      </p>
                      <div className="rounded border border-purple-950 bg-purple-950/10 p-2 text-[11px] text-indigo-300">
                        <span className="font-semibold block text-indigo-200 mb-0.5">Rekomendasi Utama:</span>
                        {ARCHETYPES[calculatedArchetype].recommendedFocus}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={resetQuiz}
                        className="flex items-center justify-center gap-1.5 rounded-xl border border-neutral-900 bg-neutral-950 py-2.5 text-xs font-semibold text-neutral-400 hover:bg-neutral-900 hover:text-white transition-colors cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Ulang Tes
                      </button>
                      <button
                        onClick={onScrollToCTA}
                        className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-2.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity cursor-pointer shadow-lg shadow-indigo-500/15"
                      >
                        Mulai Refleksi
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom Decorative Wireframe Stats */}
              <div className="border-t border-neutral-900 mt-5 pt-3 flex items-center justify-between text-[10px] text-neutral-600 font-mono">
                <span className="flex items-center gap-1">
                  <BarChart2 className="h-3 w-3" />
                  EMOTIONAL BALANCE: 78%
                </span>
                <span>SECURE REFLECTION</span>
              </div>
              
              {/* Outer soft glowing halo behind card */}
              <div className="absolute -inset-0.5 -z-10 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-pink-500/10 opacity-60 blur-md"></div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
