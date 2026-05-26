import { Question, PainPoint, WorksheetFeature } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    category: 'overthinking',
    prompt: 'Saat kamu overthinking di malam hari, kalimat kritik apa dalam dirimu yang biasanya berputar paling keras?',
    placeholder: 'Contoh: "Kenapa tadi aku ngomong gitu ya? Harusnya aku bisa lebih pinter..."'
  },
  {
    id: 'q2',
    category: 'luka-lama',
    prompt: 'Coba ingat kenangan masa kecil di mana kamu merasa ditolak, tidak didengar atau harus berjuang sendirian. Apa kejadiannya?',
    placeholder: 'Contoh: "Waktu dapet nilai jelek terus dibanding-bandingin, atau waktu sedih tapi nggak ada tempat bersandar..."'
  },
  {
    id: 'q3',
    category: 'triggers',
    prompt: 'Kapan pemicu emosi (trigger) paling sering aktif? Apa tindakan spontan yang otomatis kamu lakukan saat terpicu?',
    placeholder: 'Contoh: "Melihat story sukses temen di Instagram. Spontan langsung mutusin medsos / memaki diri sendiri..."'
  },
  {
    id: 'q4',
    category: 'healing',
    prompt: 'Jika kamu bisa berbicara sebentar dengan dirimu yang dulu terluka, satu kalimat penenang apa yang ingin kamu bisikkan padanya?',
    placeholder: 'Contoh: "Kamu udah berjuang hebat banget. Kamu aman sekarang, nggak perlu nanggung semua beban ini sendirian..."'
  }
];

export const PAIN_POINTS: PainPoint[] = [
  {
    id: 'pain-1',
    title: 'Overthinking Tanpa Jeda',
    description: 'Selalu menganalisis percakapan lama, mencemaskan masa depan, dan terus mempertanyakan setiap keputusan kecil yang kamu ambil.',
    icon: 'Brain'
  },
  {
    id: 'pain-2',
    title: 'Merasa "Tidak Cukup Baik"',
    description: 'Meskipun sudah mencapai banyak hal, ada suara halus di dalam kepala yang selalu berkata kamu belum berbuat maksimal.',
    icon: 'Frown'
  },
  {
    id: 'pain-3',
    title: 'Capek Jadi "Kuat Terus"',
    description: 'Menolak terlihat lemah di depan orang lain, menampung semua masalah sendirian, tapi hancur berkeping-keping saat malam tiba.',
    icon: 'ShieldAlert'
  },
  {
    id: 'pain-4',
    title: 'Sulit Menaruh Keyakinan',
    description: 'Ragu pada potensi diri sendiri, cemas berlebihan akan kegagalan, dan merasa pencapaianmu hanyalah sebuah kebetulan semata.',
    icon: 'TrendingDown'
  },
  {
    id: 'pain-5',
    title: 'Takut Mengecewakan Orang',
    description: 'Sering berkata "ya" padahal ingin menolak, memprioritaskan perasaan orang lain demi menghindari konflik, hingga mengabaikan diri sendiri.',
    icon: 'HeartOff'
  }
];

export const WORKSHEET_FEATURES: WorksheetFeature[] = [
  {
    id: 'feat-1',
    title: 'Pemetaan Pola Overthinking',
    description: 'Mengurai benang kusut di otakmu menjadi pola rasional, sehingga kamu tahu mana kekhawatiran yang nyata dan mana yang sekadar delusi pikiran.',
    pillText: 'Pilar 01 — Mind Mapping',
    badgeColor: 'border-cyan-500/30 text-cyan-400 bg-cyan-950/20'
  },
  {
    id: 'feat-2',
    title: 'Navigasi Akar Luka Masa Lalu',
    description: 'Membantumu menelusuri secara perlahan memori masa kecil/remaja yang membentuk ketakutan terbesarmu hari ini tanpa membuatmu merasa tertekan.',
    pillText: 'Pilar 02 — Inner Child Journey',
    badgeColor: 'border-purple-500/30 text-purple-400 bg-purple-950/20'
  },
  {
    id: 'feat-3',
    title: 'Eksplorasi Trigger Emosional',
    description: 'Menuliskan situasi spesifik yang memicu rasa insecure-mu, mengenali respon fisik tubuhmu, dan menyusun rencana respon sehat baru.',
    pillText: 'Pilar 03 — Trigger Profiling',
    badgeColor: 'border-pink-500/30 text-pink-400 bg-pink-950/20'
  },
  {
    id: 'feat-4',
    title: 'Panduan Self Healing Prompts',
    description: 'Kumpulan 10+ pertanyaan terstruktur yang dirancang oleh psikolog terapan sebagai panduan jurnalisme harian untuk melepaskan beban emosi terpendam.',
    pillText: 'Pilar 04 — Interactive Prompts',
    badgeColor: 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20'
  }
];

export interface Archetype {
  id: string;
  name: string;
  badge: string;
  description: string;
  woundExplanation: string;
  quote: string;
  recommendedFocus: string;
}

export const ARCHETYPES: { [key: string]: Archetype } = {
  'hyper-independent': {
    id: 'hyper-independent',
    name: 'The Hyper-Independent (Sang Mandiri Berlebih)',
    badge: 'Fortress Mindset',
    description: 'Kamu terbiasa melakukan segala hal sendirian karena percaya bahwa mengandalkan orang lain hanya akan berujung pada kekecewaan atau rasa terbebani.',
    woundExplanation: 'Dulu mungkin ada masa di mana kamu sangat membutuhkan bantuan atau validasi emosional, namun tidak ada yang hadir. Otak kecilmu berkesimpulan: "Aku hanya bisa mengandalkan diriku sendiri."',
    quote: '"Capek ya, harus selalu kuat sendirian? Nggak apa-apa kok sesekali let down your guard."',
    recommendedFocus: 'Pilar 02: Memulihkan kepercayaan pada relasi emosional dan belajar menerima uluran tangan.'
  },
  'perfectionist-pleaser': {
    id: 'perfectionist-pleaser',
    name: 'The Perfectionist Pleaser (Pengejar Validasi Ekspektasi)',
    badge: 'Approval Seeker',
    description: 'Kamu selalu berusaha menjadi sempurna, tidak membuat kesalahan, dan mengutamakan kenyamanan orang lain di atas kebutuhan pribadimu.',
    woundExplanation: 'Kamu mungkin dibesarkan dengan standar cinta bersyarat: hanya diapresiasi ketika mendapat peringkat tinggi, berperilaku tanpa cacat, atau membantu orang lain.',
    quote: '"Kamu layak dicintai karena siapa dirimu, bukan karena apa yang bisa kamu lakukan untuk mereka."',
    recommendedFocus: 'Pilar 01 & 03: Melatih asertivitas, membuat batasan sehat (boundaries), dan mengurangi kritik diri.'
  },
  'hidden-overthinker': {
    id: 'hidden-overthinker',
    name: 'The Hidden Overthinker (Pengamat Sunyi Cemas)',
    badge: 'Anxious Analyst',
    description: 'Kamu terlihat tenang di luar, tapi isi kepalamu adalah mesin badai simulasi skenario terburuk yang tak pernah berhenti memproses kemungkinan.',
    woundExplanation: 'Ketidakpastian di masa lalu atau kegagalan yang traumatis membuat tubuhmu selalu bersiap menghadapi bahaya (hyper-vigilance) dengan menebak segala hal.',
    quote: '"Tidak semua skenario buruk di kepalamu adalah kenyataan yang akan terjadi. Nafas dulu, lepaskan."',
    recommendedFocus: 'Pilar 03 & 04: Grounding teknik penenang pikiran dan jurnalisme pelepasan kecemasan.'
  }
};

export const QUIZ_QUESTIONS = [
  {
    text: "Saat menghadapi kritik atau kesalahan kecil di tempat kerja/kuliah, apa reaksi pertamamu?",
    options: [
      { text: "Menyalahkan diri habis-habisan di dalam hati, merasa bodoh dan gagal.", archetype: "perfectionist-pleaser" },
      { text: "Cemas berlebihan, menganalisis arti kata kritik itu berjam-jam bahkan berhari-hari.", archetype: "hidden-overthinker" },
      { text: "Langsung mengambil alih, bertekad kerja gila-gilaan sendirian untuk membuktikan kemampuan.", archetype: "hyper-independent" }
    ]
  },
  {
    text: "Pikiran apa yang paling sering mengganggu kedamaianmu di malam hari?",
    options: [
      { text: "Apakah orang lain sebenarnya tidak menyukaiku atau menganggapku membosankan?", archetype: "perfectionist-pleaser" },
      { text: "Kekhawatiran tentang masa depan, hal buruk apa yang mungkin terjadi besok.", archetype: "hidden-overthinker" },
      { text: "Beban tugas esok hari yang menuntutku harus tampil tanpa cela dan mandiri.", archetype: "hyper-independent" }
    ]
  },
  {
    text: "Bagaimana caramu bersikap saat menghadapi situasi emosional yang sangat berat?",
    options: [
      { text: "Menyembunyikan kesedihan, memilih pura-pura sibuk agar tidak ada waktu untuk merasakan sakit.", archetype: "hyper-independent" },
      { text: "Mencari orang lain untuk ditenangkan, takut sekali ditinggal sendirian dalam sunyi.", archetype: "perfectionist-pleaser" },
      { text: "Melamun sendirian, mengunci emosi di dalam kotak rapat-rapat sambil overthinking.", archetype: "hidden-overthinker" }
    ]
  }
];
