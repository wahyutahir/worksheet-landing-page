import React from 'react';
import { Sparkles, Heart, FileText, ArrowRight } from 'lucide-react';

interface HeaderProps {
  onScrollToCTA: () => void;
  onOpenWorkspace: () => void;
}

export default function Header({ onScrollToCTA, onOpenWorkspace }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo / Brand Name */}
        <div className="flex items-center space-x-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 p-[1px] shadow-lg shadow-purple-500/10">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-neutral-950">
              <Heart className="h-4.5 w-4.5 text-indigo-400 fill-indigo-400/20" />
            </div>
            <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 opacity-30 blur-xs"></div>
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            luka<span className="text-indigo-400">.</span>
          </span>
          <span className="hidden sm:inline-block rounded-full border border-neutral-800 bg-neutral-900/60 px-2.5 py-0.5 text-xs text-neutral-400 font-mono">
            v1.0.4 - beta
          </span>
        </div>

        {/* Navigation - Middle */}
        <nav className="hidden md:flex items-center space-x-6 text-sm text-neutral-400">
          <a href="#relatable-pain" className="transition-colors hover:text-white">
            Kenapa Kita?
          </a>
          <a href="#worksheet-inside" className="transition-colors hover:text-white">
            Isi Panduan
          </a>
          <a href="#interactive-workspace" className="flex items-center gap-1.5 transition-colors text-indigo-400 hover:text-indigo-300">
            <Sparkles className="h-3.5 w-3.5" />
            Workspace Refleksi
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <button 
            onClick={onOpenWorkspace}
            className="hidden sm:flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900/50 px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:bg-neutral-800 hover:text-white cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-indigo-400" />
            Mulai Refleksi Diri
          </button>
          
          <button
            onClick={onOpenWorkspace}
            className="flex items-center gap-1 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-white/5 hover:bg-neutral-100 cursor-pointer"
          >
            Lihat Isi Worksheet
            <ArrowRight className="h-3.5 w-3.5 text-black" />
          </button>
        </div>
      </div>
    </header>
  );
}
