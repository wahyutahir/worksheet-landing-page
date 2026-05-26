import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WORKSHEET_FEATURES, QUESTIONS } from '../data';
import { Check, Columns, Eye, Calendar, Sparkles, BookOpen, Quote } from 'lucide-react';

export default function WorksheetPreview() {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState<number>(0);
  const activeFeature = WORKSHEET_FEATURES[activeFeatureIndex];

  // Helper lists of visual worksheet items inside for rich rendering
  const getSimulatedInnerPage = (index: number) => {
    switch (index) {
      case 0:
        return {
          title: "Pilar 1: Mind Mapping & Overthinking",
          tag: "ANALISIS POLA PIKIR",
          status: "DIAGNOSED",
          chartLabel: "Cerebral Load State",
          chartValue: "Moderate to Ultra High",
          question: QUESTIONS[0].prompt,
          exampleAnswers: [
            "Paling sering mikirin ketakutan kalo besok gagal ngerjain tugas, ato kepikiran omongan temen pas makan siang tadi.",
            "Rasionalisir: 90% ketakutan ini nggak kejadian, cuma simulasi buruk otak karena capek emosional."
          ]
        };
      case 1:
        return {
          title: "Pilar 2: Inner Child & Memories",
          tag: "PENGAKURAN AKAR TRAUMA",
          status: "HEALING SESSION ACTIVE",
          chartLabel: "Vulnerability Connection",
          chartValue: "Deep (Level 4/5)",
          question: QUESTIONS[1].prompt,
          exampleAnswers: [
            "Inget banget pas umur 8 tahun pengen cerita gambar buatan sendiri tapi diabaikan karena rumah lagi sibuk konflik.",
            "Defensif dewasa: Sekarang jadi gila apresiasi tapi takut menyusahkan orang lain."
          ]
        };
      case 2:
        return {
          title: "Pilar 3: Trigger & Boundaries",
          tag: "DETEKSI PEMICU INSECURE",
          status: "PROFILING STAGE",
          chartLabel: "Trigger Resiliency Index",
          chartValue: "42% Self-Protection Rate",
          question: QUESTIONS[2].prompt,
          exampleAnswers: [
            "Trigger: Pesan di WhatsApp cuma dibaca (R-read) doang tapi nggak dibales dalam 1 jam.",
            "Respon sehat baru: Tarik napas, ingatkan diri bahwa orang punya kesibukannya sendiri."
          ]
        };
      case 3:
        return {
          title: "Pilar 4: Healing & Reconciliation",
          tag: "REKONSILIASI DIRI",
          status: "TRANSFORMATION COMPLETE",
          chartLabel: "Compassion Output Rate",
          chartValue: "Balanced (Growth Mode)",
          question: QUESTIONS[3].prompt,
          exampleAnswers: [
            "Halo kecilku, maaf ya dulu kamu harus jadi sekuat ini sendirian. Kamu udah aman sekarang, gapapa nangis.",
            "Afirmasi malam: Aku memaafkan masa laluku, dan berdamai dengan ketidaksempurnaanku."
          ]
        };
      default:
        return {
          title: "Pilar 1: Mind Mapping",
          tag: "ANALISIS POLA PIKIR",
          status: "DIAGNOSED",
          chartLabel: "Cerebral Load State",
          chartValue: "High",
          question: QUESTIONS[0].prompt,
          exampleAnswers: []
        };
    }
  };

  const previewData = getSimulatedInnerPage(activeFeatureIndex);

  return (
    <section id="worksheet-inside" className="relative py-20 bg-neutral-950 border-t border-neutral-900">
      
      {/* Decorative gradients */}
      <div className="absolute top-[20%] right-[0%] h-[350px] w-[350px] bg-indigo-950/20 glow-orb pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[5%] h-[350px] w-[350px] bg-pink-950/10 glow-orb pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl text-left space-y-4">
            <span className="text-[11px] font-mono font-medium tracking-widest text-indigo-400 uppercase rounded-full border border-indigo-500/10 bg-indigo-950/10 px-3 py-1">
              BEDAH ISI INSTRUMEN
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Panduan Terstruktur untuk <br />
              <span className="bg-gradient-to-r from-indigo-400 to-blue-400 bg-clip-text text-transparent">
                Menghadapi Badai di Kepala.
              </span>
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Worksheet ini dirancang agar kamu tidak merasa sendirian tersesat dalam kebingungan emosi. Di dalamnya terdapat 4 pilar integratif utama:
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 bg-neutral-900/30 border border-neutral-800/60 p-2.5 rounded-lg">
            <BookOpen className="h-4 w-4 text-indigo-400" />
            <span>Format: Interactive Emotional Journey</span>
          </div>
        </div>

        {/* Dynamic Interactive Showdown Split Grid */}
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          
          {/* Left: Reactive Selection menu list (5 columns) */}
          <div className="lg:col-span-5 space-y-3">
            {WORKSHEET_FEATURES.map((feat, index) => {
              const isActive = activeFeatureIndex === index;
              return (
                <div
                  key={feat.id}
                  onClick={() => setActiveFeatureIndex(index)}
                  className={`group relative cursor-pointer rounded-2xl border p-5 text-left transition-all ${
                    isActive
                      ? 'border-indigo-500/50 bg-neutral-900/50 shadow-md shadow-indigo-950/15'
                      : 'border-neutral-900 bg-neutral-900/10 hover:bg-neutral-900/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2">
                      <span className={`inline-block rounded-md border px-2 py-0.5 text-[9px] font-mono ${feat.badgeColor}`}>
                        {feat.pillText}
                      </span>
                      <h3 className={`text-md font-semibold tracking-tight transition-colors ${
                        isActive ? 'text-white' : 'text-neutral-300 group-hover:text-white'
                      }`}>
                        {feat.title}
                      </h3>
                      <p className="text-xs text-neutral-400 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                    
                    {/* Circle Indicators */}
                    <div className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isActive ? 'border-indigo-400 bg-indigo-500/15 text-indigo-400' : 'border-neutral-800 text-neutral-600'
                    }`}>
                      <Check className="h-3 w-3" />
                    </div>
                  </div>

                  {/* Soft Gradient Overlay behind the selected item */}
                  {isActive && (
                    <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-indigo-500/5 to-transparent opacity-100"></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Gorgeous simulated digital workspace tablet mockup (7 columns) */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl border border-neutral-800 bg-neutral-950 p-6 shadow-2xl shadow-indigo-950/15 overflow-hidden">
              <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-indigo-500/5 glow-orb pointer-events-none"></div>

              {/* Decorative Document Binder / Paper simulation */}
              <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-5">
                <div className="flex items-center space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 border border-neutral-800">
                    <Columns className="h-4.5 w-4.5 text-indigo-400" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white tracking-tight">{previewData.title}</h4>
                    <span className="text-[9px] text-neutral-500 font-mono tracking-wider">{previewData.tag}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="rounded bg-neutral-900 border border-neutral-800 px-2 py-0.5 font-mono text-[9px] text-neutral-400">
                    Pilar {activeFeatureIndex + 1} dari 4
                  </span>
                  <span className="rounded-full bg-emerald-950/40 border border-emerald-500/20 px-2.5 py-0.5 font-mono text-[8px] text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                    <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse"></span>
                    {previewData.status}
                  </span>
                </div>
              </div>

              {/* Simulated Stats Bar Dashboard Style */}
              <div className="grid grid-cols-2 gap-4 mb-6 rounded-xl border border-neutral-900 bg-neutral-900/20 p-3 text-xs">
                <div>
                  <span className="text-[10px] text-neutral-500 font-mono uppercase">{previewData.chartLabel}</span>
                  <p className="font-semibold text-white mt-0.5">{previewData.chartValue}</p>
                </div>
                <div className="flex flex-col justify-end">
                  <span className="text-[10px] text-neutral-500 font-mono uppercase">COMPLIANCE RATIO</span>
                  <div className="flex items-center gap-2 mt-[3px]">
                    <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-indigo-500 to-blue-500" style={{ width: `${(activeFeatureIndex + 2) * 22}%` }}></div>
                    </div>
                    <span className="text-[10px] text-indigo-400 font-mono font-bold">{(activeFeatureIndex + 2) * 22}%</span>
                  </div>
                </div>
              </div>

              {/* Inside Reflection Worksheet Pages Prompt Box */}
              <div className="space-y-4">
                <div className="rounded-xl border border-neutral-900/80 bg-neutral-900/30 p-4 space-y-2 relative">
                  <div className="absolute top-2.5 right-3">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-400/40" />
                  </div>
                  <span className="text-[9px] text-indigo-400 font-mono font-medium tracking-wide">GUIDED PROMPT QUESTION</span>
                  <p className="text-sm font-medium text-neutral-100 leading-relaxed font-serif">
                    "{previewData.question}"
                  </p>
                </div>

                {/* Live Answer Simulation box with blinking cursor */}
                <div className="rounded-xl border border-neutral-900 bg-neutral-950/90 p-4 space-y-3.5">
                  <div className="flex items-center justify-between text-[9px] text-neutral-500 font-mono">
                    <span>SIMULATED_USER_REFLECTIONS.LOG</span>
                    <span className="text-neutral-500">AUTOSAVED</span>
                  </div>
                  
                  <div className="space-y-3 font-mono text-xs">
                    {previewData.exampleAnswers.map((ans, aIdx) => (
                      <div key={aIdx} className="flex gap-2 text-neutral-400 border-l border-neutral-800 pl-3 leading-relaxed">
                        <span className="text-indigo-500/50 select-none">0{aIdx + 1}</span>
                        <p>{ans}</p>
                      </div>
                    ))}
                    
                    {/* Interactive typing effect mock cursor */}
                    <div className="flex items-center gap-1 text-[11px] text-indigo-400">
                      <span className="text-indigo-500/50 select-none mr-1.5">0{previewData.exampleAnswers.length + 1}</span>
                      <span className="italic text-neutral-500">Mulai ketik refleksimu di worksheet sesungguhnya...</span>
                      <span className="h-3.5 w-1 bg-indigo-400 animate-pulse"></span>
                    </div>
                  </div>
                </div>
                
                {/* Mental health psychological advice banner inside */}
                <div className="flex items-start gap-2.5 rounded-lg bg-indigo-950/15 border border-indigo-950 p-3 text-xs text-indigo-300">
                  <Quote className="h-4 w-4 shrink-0 text-indigo-400 rotate-180" />
                  <p className="leading-relaxed leading-[1.42]">
                    <strong className="text-indigo-200">Refleksi Terbimbing:</strong> Jangan buru-buru menjawab. Tarik napas, biarkan memori melintas lambat, lalu tembusi rasa sakitnya dengan welas asih. Air mata yang menetes adalah tanda jiwamu mulai melepaskan beban lamanya.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
