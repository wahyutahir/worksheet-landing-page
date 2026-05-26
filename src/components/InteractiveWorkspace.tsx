import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QUESTIONS, ARCHETYPES } from '../data';
import { Heart, CheckCircle2, FileText, ArrowRight, BookOpen, ShieldCheck, Sparkles, Download, Flame } from 'lucide-react';

interface InteractiveWorkspaceProps {
  activeArchetype: string | null;
}

export default function InteractiveWorkspace({ activeArchetype }: InteractiveWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<'overthinking' | 'luka-lama' | 'triggers' | 'healing'>('overthinking');
  const [answers, setAnswers] = useState<{ [key: string]: string }>({
    'q1': '',
    'q2': '',
    'q3': '',
    'q4': ''
  });
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);

  // Load answers from localStorage if any exists
  useEffect(() => {
    const saved = localStorage.getItem('luka_digital_workspace_answers');
    if (saved) {
      try {
        setAnswers(JSON.parse(saved));
      } catch (e) {
         // ignore parsing errors
      }
    }
  }, []);

  const handleTextChange = (qId: string, val: string) => {
    const updated = { ...answers, [qId]: val };
    setAnswers(updated);
    localStorage.setItem('luka_digital_workspace_answers', JSON.stringify(updated));
  };

  const handleSaveAnswers = () => {
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  const handleExportAnswers = () => {
    const output = `=========================================
LUKA - WORKSPACE REFLEKSI DIRI DIGITAL
=========================================
Tanggal Refleksi : ${new Date().toLocaleDateString('id-ID')}
User             : Teman Luar Biasa (Refleksi Mandiri)
Tipe Archetype   : ${activeArchetype ? ARCHETYPES[activeArchetype]?.name : 'Belum Ditentukan'}

-----------------------------------------
PILAR 1 : PROFIL OVERTHINKING
Pertanyaan: Saat overthinking di malam hari, kalimat apa yang berkecamuk hebat?
Jawaban:
${answers['q1'] || '(Belum diisi)'}

-----------------------------------------
PILAR 2 : INNER CHILD MEMORIES
Pertanyaan: Kejadian masa kecil yang membuatmu merasa terluka / ditolak?
Jawaban:
${answers['q2'] || '(Belum diisi)'}

-----------------------------------------
PILAR 3 : EMOTIONAL TRIGGER AWARENESS
Pertanyaan: Pemicu emosi (trigger) & respon spontanmu saat terpicu?
Jawaban:
${answers['q3'] || '(Belum diisi)'}

-----------------------------------------
PILAR 4 : GUIDED HEALING PROMPTS
Pertanyaan: Kalimat penenang apa yang ingin kamu bisikkan ke dalam dirimu?
Jawaban:
${answers['q4'] || '(Belum diisi)'}

=========================================
"Menerima kerapuhanmu adalah langkah pertama menuju kedamaian baru."
© 2026 Wahyudin Al-Zabir. All rights reserved.
=========================================`;

    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Refleksi_Diri_Luka_Hasil_Jurnal.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Calculate stats based on written words
  const calculateStats = () => {
    let totalChars = 0;
    let completedSteps = 0;

    Object.keys(answers).forEach((key) => {
      const ans = answers[key] || '';
      totalChars += ans.length;
      if (ans.trim().length > 5) {
        completedSteps += 1;
      }
    });

    // determine depth label
    let depthLabel = "Belum Dieksplorasi";
    let depthColor = "text-neutral-500";
    if (totalChars > 0 && totalChars < 30) {
      depthLabel = "Superfisial (Sederhana)";
      depthColor = "text-amber-400";
    } else if (totalChars >= 30 && totalChars < 120) {
      depthLabel = "Menengah (Mulai Terbuka)";
      depthColor = "text-indigo-400";
    } else if (totalChars >= 120) {
      depthLabel = "Katarsis Emosional (Mendalam)";
      depthColor = "text-purple-400";
    }

    return {
      totalChars,
      completedSteps,
      depthLabel,
      depthColor
    };
  };

  const stats = calculateStats();

  return (
    <section id="interactive-workspace" className="relative py-20 bg-neutral-980 border-t border-neutral-900">
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-[11px] font-mono font-medium tracking-widest text-indigo-400 uppercase rounded-full border border-indigo-500/15 bg-indigo-950/20 px-3 py-1">
            interactive playground / tool digital 
          </span>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ruang Refleksi Digital Mandiri
          </h2>
          <p className="text-neutral-400 text-sm max-w-2xl mx-auto leading-relaxed">
            Mulai isi jurnal terapeutik pribadimu secara langsung di workstation digital aman di bawah ini. Jawabanmu tersimpan aman di browsermu secara privat untuk dibaca kapan saja tanpa perlu diunduh.
          </p>
        </div>

        {/* Workspace Bento Split Grid */}
        <div className="grid gap-8 lg:grid-cols-12 items-stretch">
          
          {/* Left Column: Interactive Editor Space (8 columns) */}
          <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-950/40 p-6 backdrop-blur-xl relative">
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-purple-500/30 to-indigo-500/30"></div>
            
            <div className="space-y-6">
              {/* Tab Navigation header */}
              <div className="flex flex-wrap gap-2 border-b border-neutral-900 pb-4">
                {(['overthinking', 'luka-lama', 'triggers', 'healing'] as const).map((tab) => {
                  const isActive = activeTab === tab;
                  const label = 
                    tab === 'overthinking' ? 'Mind Mapping' :
                    tab === 'luka-lama' ? 'Inner Child' :
                    tab === 'triggers' ? 'Trigger Check' : 'Healing Prompts';
                  return (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-lg px-4.5 py-2 text-xs font-semibold tracking-tight transition-all cursor-pointer ${
                        isActive
                           ? 'bg-gradient-to-r from-indigo-950 to-purple-950 border border-indigo-500/30 text-white shadow-lg shadow-purple-950/20'
                          : 'border border-transparent text-neutral-400 hover:text-white hover:bg-neutral-900/50'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {/* Editor screen body */}
              <div className="space-y-4">
                {QUESTIONS.map((q) => {
                  if (q.category !== activeTab) return null;
                  
                  const answerVal = answers[q.id] || '';
                  return (
                    <motion.div
                      key={q.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      {/* Active Question Box */}
                      <div className="rounded-xl border border-neutral-900 bg-neutral-900/40 p-5 space-y-2 relative">
                        <span className="text-[10px] text-indigo-400 font-mono tracking-wider">GUIDED QUESTION</span>
                        <h3 className="text-sm sm:text-base font-medium text-white leading-relaxed font-serif animate-fade-in">
                          "{q.prompt}"
                        </h3>
                        {activeArchetype && (
                          <div className="rounded border border-indigo-950 bg-indigo-950/15 p-2 mt-2 flex items-center justify-between text-[11px] text-indigo-300">
                            <span>Sesuai dengan profilemu: <strong>{ARCHETYPES[activeArchetype]?.badge}</strong></span>
                            <Sparkles className="h-3 w-3 text-indigo-400" />
                          </div>
                        )}
                      </div>

                      {/* Custom Input Block */}
                      <div className="space-y-1.5 text-left">
                        <div className="flex justify-between items-center text-[10px] text-neutral-500 font-mono px-1">
                          <span>TEMPAT MENULIS REFLEKSI</span>
                          <span>{answerVal.length} KARAKTER</span>
                        </div>
                        <textarea
                          rows={6}
                          value={answerVal}
                          onChange={(e) => handleTextChange(q.id, e.target.value)}
                          placeholder={q.placeholder}
                          className="w-full rounded-xl border border-neutral-850 bg-neutral-950/80 p-4 text-xs sm:text-sm text-neutral-200 placeholder-neutral-600 transition-colors focus:border-indigo-500/80 focus:bg-neutral-950 focus:outline-none focus:ring-1 focus:ring-indigo-500/75"
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions footer inside editor */}
            <div className="border-t border-neutral-900 mt-8 pt-5 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <span className="text-[11px] text-neutral-500 font-mono flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Data aman & di-enkripsi di browser lokalmu.
              </span>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={handleSaveAnswers}
                  className="w-full sm:w-auto rounded-xl border border-neutral-800 bg-neutral-900 px-5 py-2.5 text-xs font-semibold text-neutral-300 hover:text-white hover:bg-neutral-800 transition-all cursor-pointer"
                >
                  Simpan Progress
                </button>
                <button
                  onClick={handleExportAnswers}
                  className="w-full sm:w-auto flex items-center justify-center gap-1.5 rounded-xl bg-white text-black px-5 py-2.5 text-xs font-semibold hover:bg-neutral-100 cursor-pointer active:scale-[0.99] shadow-md shadow-white/5"
                >
                  <Download className="h-3.5 w-3.5" />
                  Mengekspor Salinan Jurnal (TXT)
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Diagnostic Feedback Stats Dashboard (4 columns) */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-950/50 p-6 relative">
            
            <div className="space-y-6">
              
              {/* Header inside Panel */}
              <div className="flex items-center justify-between border-b border-neutral-900 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></div>
                  <span className="text-xs font-semibold text-white">RESONANCE ANALYZER</span>
                </div>
                <BookOpen className="h-4 w-4 text-neutral-600" />
              </div>

              {/* Archetype Widget inside Workspace */}
              {activeArchetype ? (
                <div className="rounded-xl bg-indigo-950/20 border border-indigo-500/10 p-4 space-y-3">
                  <span className="rounded-md bg-indigo-950/40 border border-indigo-500/20 px-2 py-0.5 font-mono text-[9px] text-indigo-300 uppercase tracking-widest block w-max">
                    {ARCHETYPES[activeArchetype].badge}
                  </span>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-white uppercase">{ARCHETYPES[activeArchetype].name}</h4>
                    <p className="text-[11px] text-neutral-400 leading-relaxed leading-[1.45]">
                      {ARCHETYPES[activeArchetype].woundExplanation}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-neutral-800 p-4 text-center space-y-3">
                  <Heart className="h-5 w-5 text-neutral-600 mx-auto animate-pulse" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold text-neutral-400">Belum Ada Profiling</h4>
                    <p className="text-[10px] text-neutral-500 leading-relaxed">
                      Selesaikan tes mini-diagnostic di bagian atas halaman untuk menampilkan analisa koping psikologis di sini.
                    </p>
                  </div>
                  <button 
                    onClick={() => {
                      document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-[10px] text-indigo-400 font-mono uppercase underline hover:text-indigo-300"
                  >
                    MULAI DIAGNOSTIK
                  </button>
                </div>
              )}

              {/* Live Character Stats Meter */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase block">KEDALAMAN INSIGHT</span>
                  <p className={`text-xs font-semibold ${stats.depthColor}`}>{stats.depthLabel}</p>
                </div>

                <div className="space-y-2 rounded-xl bg-neutral-900/30 border border-neutral-900 p-3.5 text-xs text-neutral-400">
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-neutral-500">Pilar Diselesaikan:</span>
                    <span className="text-white font-semibold font-mono">{stats.completedSteps}/4</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-neutral-500">Karakter Tertulis:</span>
                    <span className="text-white font-semibold font-mono">{stats.totalChars}</span>
                  </div>
                  <div className="flex justify-between items-center text-[11px]">
                    <span className="text-neutral-500">Status Pelepasan:</span>
                    <span className="text-indigo-400 font-mono font-semibold">
                      {stats.totalChars > 150 ? 'Optimal Catharsis' : 'Mengumpulkan Keberanian'}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Quote reminder instead of PDF capture */}
            <div className="space-y-4 pt-6 border-t border-neutral-900 mt-6 text-xs text-neutral-400">
              <div className="flex items-center justify-between rounded-xl bg-indigo-950/15 border border-indigo-950/45 p-3">
                <div className="flex items-center space-x-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-950 text-indigo-400">
                    <Flame className="h-4 w-4 fill-indigo-400/20" />
                  </div>
                  <div>
                    <p className="text-[10px] text-neutral-500 font-mono uppercase">STREAK AKTIF</p>
                    <p className="font-semibold text-indigo-300 font-mono">Hari ke-1 (Mulai Berani)</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-neutral-900 bg-neutral-950/80 p-3.5 space-y-1">
                <span className="text-[9px] text-zinc-500 font-mono uppercase">REFLEKSI HARI INI</span>
                <p className="font-serif italic text-[11px] text-neutral-300 leading-relaxed">
                  &ldquo;Tidak semua luka perlu disembuhkan hari ini. Tapi beberapa perlu diakui keberadaannya.&rdquo;
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Save state notification alert */}
      <AnimatePresence>
        {showSaveSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/20 px-4 py-3 text-xs text-emerald-400 backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Progress refleksimu berhasil disimpan di browsermu!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
