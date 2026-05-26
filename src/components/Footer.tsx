import React from 'react';
import { Heart, ShieldCheck, Moon, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 py-12 md:py-16 relative overflow-hidden">
      
      {/* Background soft ambient lighting */}
      <div className="absolute bottom-0 left-[20%] h-[150px] w-[150px] bg-purple-950/10 glow-orb pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        
        {/* Core metaphorical line */}
        <p className="text-zinc-500 font-serif italic text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
          "Tidak semua luka bisa terlihat, terkadang diam-diam membentuk cara kita memandang diri sendiri."
        </p>

        <div className="h-[1px] w-12 bg-neutral-900 mx-auto"></div>

        {/* Navigation bottom deck */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-neutral-500 font-mono">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-4 w-4 text-emerald-400/80" />
            100% Anonymous Workspace
          </span>
          <span className="hidden sm:inline text-neutral-800">|</span>
          <span className="flex items-center gap-1">
            <Moon className="h-3.5 w-3.5 text-indigo-400" />
            Designed for Overthinkers
          </span>
          <span className="hidden sm:inline text-neutral-800">|</span>
          <span className="flex items-center gap-1">
            <Globe className="h-3.5 w-3.5 text-indigo-400" />
            Made for Global Youth
          </span>
        </div>

        {/* Legal credentials and author footprint */}
        <div className="space-y-2 text-center text-xs text-neutral-600">
          <p className="font-mono">
            &copy; 2026 Wahyudin Al-Zabir. All rights reserved.
          </p>
          <p className="text-[10px] text-neutral-700 flex items-center justify-center gap-1 font-mono">
            Crafted for healing with <Heart className="h-3 w-3 text-red-500 fill-red-500/20" /> in Google AI Studio.
          </p>
        </div>

      </div>
    </footer>
  );
}
