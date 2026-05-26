import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Frown, ShieldAlert, TrendingDown, HeartOff, Sparkles, HelpCircle, Heart } from 'lucide-react';
import { PAIN_POINTS } from '../data';

// Helper to render dynamic icon
const getPainIcon = (iconName: string) => {
  switch (iconName) {
    case 'Brain':
      return <Brain className="h-6 w-6 text-purple-400" />;
    case 'Frown':
      return <Frown className="h-6 w-6 text-pink-400" />;
    case 'ShieldAlert':
      return <ShieldAlert className="h-6 w-6 text-indigo-400" />;
    case 'TrendingDown':
      return <TrendingDown className="h-6 w-6 text-cyan-400" />;
    case 'HeartOff':
      return <HeartOff className="h-6 w-6 text-rose-400" />;
    default:
      return <HelpCircle className="h-6 w-6 text-neutral-400" />;
  }
};

export default function PainCards() {
  const [selectedPains, setSelectedPains] = useState<string[]>([]);

  const togglePain = (id: string) => {
    if (selectedPains.includes(id)) {
      setSelectedPains(selectedPains.filter((pId) => pId !== id));
    } else {
      setSelectedPains([...selectedPains, id]);
    }
  };

  const selectedCount = selectedPains.length;

  return (
    <section id="relatable-pain" className="relative py-20 bg-neutral-950">
      {/* Background radial soft light */}
      <div className="absolute top-[30%] left-[50%] -translate-x-1/2 h-[450px] w-[450px] bg-purple-950/10 glow-orb pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-[11px] font-mono font-medium tracking-widest text-purple-400 uppercase rounded-full border border-purple-500/10 bg-purple-950/10 px-3 py-1">
            Reorientasi Diri
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            Coba Amati Jujur, Apakah Kamu Sering…
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Klik atau centang masalah yang sering kamu hadapi di bawah ini untuk melihat refleksi emosionalmu.
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PAIN_POINTS.map((pain) => {
            const isSelected = selectedPains.includes(pain.id);
            return (
              <motion.div
                key={pain.id}
                onClick={() => togglePain(pain.id)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`relative cursor-pointer rounded-2xl border p-6 transition-all text-left flex flex-col justify-between min-h-[220px] select-none ${
                  isSelected
                    ? 'border-purple-500 bg-purple-950/20 shadow-lg shadow-purple-500/10'
                    : 'border-neutral-900 bg-neutral-900/30 hover:bg-neutral-900/60 hover:border-neutral-800'
                }`}
              >
                {/* Glowing border effect for selected cards */}
                {isSelected && (
                  <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-r from-purple-500 to-indigo-500 opacity-40 blur-[2px]"></div>
                )}

                {/* Top line with Icon & state */}
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl ${isSelected ? 'bg-purple-500/15' : 'bg-neutral-950'}`}>
                    {getPainIcon(pain.icon)}
                  </div>
                  <div className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center transition-colors ${
                    isSelected ? 'border-purple-400 bg-purple-500' : 'border-neutral-800 bg-neutral-900/40'
                  }`}>
                    {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"></span>}
                  </div>
                </div>

                {/* Card details */}
                <div className="mt-6 space-y-2">
                  <h3 className="text-sm font-semibold text-white tracking-tight">
                    {pain.title}
                  </h3>
                  <p className="text-[11.5px] text-neutral-400 leading-relaxed leading-[1.42]">
                    {pain.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Calculator Feedback Area */}
        <AnimatePresence mode="wait">
          {selectedCount > 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-12 rounded-2xl border border-purple-500/20 bg-gradient-to-r from-neutral-950 via-purple-950/10 to-neutral-950 p-6 sm:p-8 max-w-4xl mx-auto shadow-2xl backdrop-blur-xl"
            >
              <div className="grid md:grid-cols-12 gap-6 items-center">
                
                {/* Score Dial Meter */}
                <div className="md:col-span-4 text-center md:text-left space-y-2">
                  <span className="text-[10px] font-mono text-purple-400 tracking-wider">BEBAN EMOSIONAL SAAT INI</span>
                  <div className="flex items-baseline justify-center md:justify-start space-x-1">
                    <span className="text-4xl font-display font-semibold text-white">{selectedCount * 20}%</span>
                    <span className="text-xs text-neutral-500">HEAVINESS INDEX</span>
                  </div>
                  <p className="text-[11px] text-neutral-500 font-mono">BERDASARKAN REAKSI PSIKOLOGISMU</p>
                </div>

                {/* Diagnostic feedback text */}
                <div className="md:col-span-8 space-y-3 text-left">
                  <div className="flex items-center gap-1.5 text-purple-400 font-semibold text-sm">
                    <Sparkles className="h-4 w-4" />
                    <span>Konfirmasi Refleksi Jiwa</span>
                  </div>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    "Kamu merasa lelah bukan karena hidupmu saat ini buruk, melainkan karena <strong className="text-white font-semibold">luka lama yang belum benar-benar selesai</strong> diam-diam menyerap 80% energi emosionalmu untuk terus defensif."
                  </p>
                  <p className="text-xs text-neutral-400">
                    Kamu tidak diciptakan untuk memikul semua kecemasan ini sendirian selamanya. Worksheet refleksi ini dirancang khusus untuk memotong pola ini secara perlahan.
                  </p>
                </div>

              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-12 text-center"
            >
              <p className="text-xs text-neutral-500 font-mono italic max-w-lg mx-auto leading-relaxed border-t border-neutral-950 pt-6">
                "Mungkin masalahnya bukan di hidupmu sekarang. Tapi ada luka lama yang belum benar-benar selesai."
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
