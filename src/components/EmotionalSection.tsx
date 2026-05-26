import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export default function EmotionalSection() {
  // We can split the sentence into words or letters to make a staggered reveal
  const sentence = "Banyak orang terlihat baik-baik saja… padahal setiap hari sedang berperang dengan dirinya sendiri.";
  const words = sentence.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 15, filter: 'blur(4px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] // sleek ease-out
      }
    }
  };

  return (
    <section className="relative py-28 md:py-36 bg-gradient-to-b from-neutral-950 to-neutral-950 overflow-hidden border-t border-b border-neutral-900">
      
      {/* Absolute background element mesh */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>

      {/* Extreme ambient backlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[450px] rounded-full bg-indigo-950/20 glow-orb pointer-events-none animate-pulse-subtle"></div>
      
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-8 z-10">
        
        {/* Soft floating quote icon decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-900 border border-neutral-800 shadow-xl"
        >
          <Quote className="h-6 w-6 text-indigo-400/80 fill-indigo-400/5 rotate-180" />
        </motion.div>

        {/* Big Staggered Quote Reveal */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-wrap justify-center gap-x-2.5 gap-y-3.5"
        >
          {words.map((word, index) => (
            <motion.span
              key={index}
              variants={wordVariants}
              className="font-display text-2xl font-medium tracking-tight text-neutral-100 sm:text-3xl md:text-4xl lg:text-4xl.5 leading-[1.3] text-center"
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

        {/* Subtitle / Whisper element */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-xs sm:text-sm text-neutral-500 font-mono tracking-wide max-w-md mx-auto leading-relaxed border-t border-neutral-900 pt-6"
        >
          TAK SEMUA LUKA TERLIHAT DARI LUAR. TERKADANG DIAM-DIAM IA MEMBENTUK CARAMU MEMANDANG KEKURANGANMU SENDIRI.
        </motion.p>

      </div>
    </section>
  );
}
