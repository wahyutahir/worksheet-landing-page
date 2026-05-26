import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

interface CtaSectionProps {
  onScrollToWorkspace: () => void;
}

export default function CtaSection({ onScrollToWorkspace }: CtaSectionProps) {
  return (
    <section id="cta-download" className="relative py-28 bg-neutral-950 overflow-hidden">
      
      {/* Decorative ambient background assets */}
      <div className="absolute top-[10%] left-[10%] h-[250px] w-[250px] bg-indigo-950/20 glow-orb pointer-events-none animate-float"></div>
      <div className="absolute bottom-[10%] right-[10%] h-[350px] w-[350px] bg-purple-950/15 glow-orb pointer-events-none animate-float-reversed"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Huge Glassmorphic Card container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl border border-neutral-800/80 bg-neutral-900/10 p-8 sm:p-12 md:p-16 text-center backdrop-blur-xl shadow-2xl shadow-indigo-950/10 overflow-hidden"
        >
          {/* Neon line overlay glow */}
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-80"></div>

          <div className="space-y-8 max-w-2xl mx-auto">
            
            {/* Visual small floating icon */}
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-550/20 shadow-md">
              <Heart className="h-5.5 w-5.5 text-indigo-400 fill-indigo-400/10" />
            </div>

            {/* Typography headlines */}
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl leading-[1.15]">
              Kadang kita tidak butuh jawaban.<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-blue-400">
                Kita cuma butuh jujur pada diri sendiri.
              </span>
            </h2>
            
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed md:px-6">
              Luangkan beberapa menit untuk memahami apa yang selama ini diam-diam kamu pendam.
            </p>

            {/* Subtle supportive quote in a high-contrast layout */}
            <div className="rounded-xl border border-neutral-900 bg-neutral-950/40 p-5 max-w-md mx-auto my-6">
              <p className="text-sm font-serif italic text-neutral-300">
                &ldquo;Tidak semua luka perlu disembuhkan hari ini. Tapi beberapa perlu diakui keberadaannya.&rdquo;
              </p>
            </div>

            {/* Button CTA */}
            <div className="pt-2">
              <button
                onClick={onScrollToWorkspace}
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:scale-[1.02] hover:shadow-indigo-500/30 active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="h-4.5 w-4.5 transition-transform group-hover:rotate-12" />
                <span>Mulai Refleksi</span>
                
                {/* Visual glow element */}
                <span className="absolute -inset-[1px] -z-10 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 opacity-60 blur-xs group-hover:opacity-100 transition-opacity"></span>
              </button>
            </div>

          </div>

          {/* Decorative glowing gradient backdrop */}
          <div className="absolute -bottom-10 -right-10 h-36 w-36 bg-gradient-to-br from-indigo-500 via-pink-500 to-purple-600 opacity-20 blur-xl pointer-events-none rounded-full"></div>
        </motion.div>

      </div>
    </section>
  );
}
