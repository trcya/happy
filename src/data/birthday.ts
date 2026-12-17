export interface MemoryItem {
  id: string;
  category: "hasya" | "roblox";
  title: string;
  date: string;
  caption: string;
  story: string;
  /** Optional path under /public, e.g. "/images/hasya-1.jpg" or "/images/roblox-1.jpg" */
  image?: string;
  /** Pastel gradient fallback when no photo is set yet */
  gradient: string;
  emoji: string;
  rotation: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  funNote: string;
}

export interface BirthdayVoucher {
  id: string;
  title: string;
  description: string;
  emoji: string;
}

export const birthdayConfig = {
  // ✨ Ubah nama, usia, dan tanggal sesuai keinginan kamu
  recipientName: "Hasya",
  recipientFullName: "Hasya",
  senderName: "David",
  age: 22,
  birthdayDate: "22 Desember",

  couple: {
    // Ubah ke tanggal jadian kalian (format: YYYY-MM-DDTHH:mm:ss+08:00)
    anniversaryDate: "2024-06-15T00:00:00+08:00",
    reasonsILoveYou: [
      "Senyum kamu yang selalu berhasil bikin capekku langsung hilang.",
      "Cara kamu perhatian sama hal-hal kecil yang sering orang lain lewati.",
      "Obrolan random kita yang selalu nyambung sampai lupa waktu.",
      "Ketawa kamu yang nular dan selalu bikin suasana jadi hangat.",
      "Sabar dan lembutnya kamu saat aku lagi banyak pikiran.",
      "Every ordinary day feels like my favorite memory whenever I'm with you.",
    ],
  },

  countdown: {
    // Ubah ke true jika ingin melewati countdown langsung ke Choose the Surprise
    demoFinished: false,
    targetMonth: 12, // Desember
    targetDay: 22, // Tanggal 22
    timezoneOffset: "+08:00", // Selangor, Malaysia (MYT / UTC+8)
    timezoneLabel: "Waktu Selangor, Malaysia (MYT • UTC+8)",
    badge: "Counting Down to Your Special Day",
    titlePrefix: "Menuju Hari Spesial",
    subtitle:
      "Sebentar lagi tanggal 22 Desember! Sambil nunggu jam 00:00 waktu Selangor, Malaysia, ini sedikit ruang kecil yang aku buat khusus buat kamu.",
    completedTitle: "It’s 22 December! Happy Birthday,",
    completedSubtitle:
      "Akhirnya hari yang ditunggu tiba! Selamat ulang tahun untuk seseorang yang selalu bikin hari-hariku terasa lebih hangat dan penuh warna.",
  },

  hero: {
    badge: "A Little Corner of the Internet, Just for You",
    headline: "Happy Birthday,",
    subheadline:
      "Selamat ulang tahun untuk seseorang yang selalu bikin hari-hariku terasa lebih hangat, lebih tenang, dan penuh warna.",
    ctaPrimary: "Tiup Lilin Dulu 🎂",
    ctaSecondary: "Buka Surat Cinta 💌",
  },

  music: {
    title: "Our Little Melody",
    artist: "Music Box Edition",
    /**
     * Jika ingin pakai lagu MP3 sendiri, taruh file di public/music/song.mp3
     * dan ubah audioSrc menjadi "/music/song.mp3".
     * Jika kosong (""), website otomatis memutar melodi kotak musik romantis!
     */
    audioSrc: "",
  },

  cake: {
    sectionTitle: "Make a Wish ✨",
    sectionSubtitle:
      "Pejamkan mata sebentar, buat satu harapan terbaikmu tahun ini, lalu klik tombol di bawah untuk meniup lilinnya.",
    wishMessage:
      "Semoga semua hal baik yang kamu impikan pelan-pelan jadi nyata, dan semoga aku selalu ada di setiap langkahmu. Happy birthday, love! 🤍",
  },

  loveLetter: {
    sectionTitle: "A Letter for You",
    sectionSubtitle: "Klik amplopnya untuk membuka pesan kecil dariku.",
    greeting: "Dear Hasya,",
    paragraphs: [
      "Happy birthday! Terima kasih sudah hadir dan jadi bagian paling hangat di hidupku sejauh ini. Nggak kerasa ya, sudah banyak banget momen yang kita lewati bareng—dari hal-hal kecil yang receh sampai hari-hari yang bikin kita tumbuh bareng.",
      "Aku selalu kagum sama cara kamu menghadapi banyak hal, cara kamu peduli sama orang-orang di sekitarmu, dan senyum kamu yang entah kenapa selalu berhasil bikin capekku hilang.",
      "Di umur yang baru ini, aku cuma berharap kamu selalu sehat, selalu dikelilingi hal-hal baik, dan nggak pernah lupa kalau kamu sangat berharga dan dicintai.",
      "Thank you for being you. Here’s to more late-night talks, random dates, and countless memories together.",
    ],
    closing: "With all my love,",
    signature: "- David",
  },

  memories: [
    {
      id: "hasya-1",
      category: "hasya",
      title: "My Favorite Girl",
      date: "Hasya",
      caption: "Mirror selfie yang selalu bikin senyum",
      story:
        "Salah satu foto favoritku dari kamu. Entah kenapa tiap lihat foto ini selalu langsung keingat betapa manisnya kamu.",
      image: "/icons/hasya.png",
      gradient: "from-rose-200 via-pink-100 to-amber-100",
      emoji: "🤍",
      rotation: "-rotate-2",
    },
    {
      id: "hasya-2",
      category: "hasya",
      title: "Pretty Smile",
      date: "Hasya",
      caption: "Taruh foto Hasya di public/images/hasya-2.jpg",
      story:
        "Senyum kamu yang selalu bikin hariku terasa lebih ringan dan hangat.",
      gradient: "from-pink-200 via-rose-100 to-amber-50",
      emoji: "🌸",
      rotation: "rotate-2",
    },
    {
      id: "hasya-3",
      category: "hasya",
      title: "Cutest Moments",
      date: "Hasya",
      caption: "Taruh foto Hasya di public/images/hasya-3.jpg",
      story:
        "Momen-momen random kamu yang selalu sukses bikin aku makin sayang setiap hari.",
      gradient: "from-amber-100 via-rose-100 to-pink-200",
      emoji: "✨",
      rotation: "-rotate-1",
    },
    {
      id: "roblox-1",
      category: "roblox",
      title: "Roblox Date #1",
      date: "Roblox Together",
      caption: "Main Roblox bareng sampai lupa waktu",
      story:
        "Taruh screenshot Roblox kalian di public/images/roblox-1.jpg. Jalan-jalan di map bareng kamu rasanya selalu kayak date beneran!",
      gradient: "from-purple-200 via-pink-100 to-rose-100",
      emoji: "🎮",
      rotation: "rotate-2",
    },
    {
      id: "roblox-2",
      category: "roblox",
      title: "Matching Avatars",
      date: "Roblox Together",
      caption: "Avatar kita yang paling gemas",
      story:
        "Taruh screenshot Roblox kalian di public/images/roblox-2.jpg. Foto bareng di Roblox sebelum lanjut main map berikutnya.",
      gradient: "from-rose-100 via-purple-100 to-pink-200",
      emoji: "🕹️",
      rotation: "-rotate-2",
    },
    {
      id: "roblox-3",
      category: "roblox",
      title: "Late Night Roblox",
      date: "Roblox Together",
      caption: "Mabar malam sambil cerita & ketawa",
      story:
        "Taruh screenshot Roblox kalian di public/images/roblox-3.jpg. Bagian paling seru bukan cuma gamenya, tapi ngobrolnya sama kamu.",
      gradient: "from-pink-100 via-amber-100 to-rose-200",
      emoji: "🌙",
      rotation: "rotate-1",
    },
  ] as MemoryItem[],

  quiz: {
    sectionTitle: "Mini Quiz: Seberapa Kenal Kita?",
    sectionSubtitle:
      "Jawab 4 pertanyaan kecil ini buat ngebuka hadiah ulang tahun spesialmu!",
    questions: [
      {
        id: "q1",
        question: "Apa hal yang paling sering bikin kita lupa waktu kalau lagi bareng?",
        options: [
          "Ngobrol random & ketawa bareng",
          "Scroll HP masing-masing",
          "Bingung mau makan di mana selama 2 jam",
          "Semua benar kecuali nomor 2 😋",
        ],
        correctIndex: 3,
        funNote: "Haha valid banget, apalagi pas nentuin mau makan apa!",
      },
      {
        id: "q2",
        question: "Siapa yang paling gampang kangen duluan kalau lagi jauh?",
        options: [
          "Kamu dong",
          "Aku pastinya",
          "Dua-duanya, cuma gengsi aja 💕",
          "Nggak ada yang kangen",
        ],
        correctIndex: 2,
        funNote: "Mengaku sajalah, kita berdua sama-sama gampang kangen!",
      },
      {
        id: "q3",
        question: "Date ideal versi kita yang paling nyaman tuh kayak gimana?",
        options: [
          "Makan enak + jalan santai + foto-foto",
          "Nonton film & jajan camilan favorit",
          "Kopi sore sambil cerita hari ini",
          "Semua yang dilakuin bareng kamu ✨",
        ],
        correctIndex: 3,
        funNote: "Best answer! Tempatnya nomor dua, yang penting orangnya.",
      },
      {
        id: "q4",
        question: "Seberapa besar rasa sayangku ke kamu hari ini?",
        options: [
          "100%",
          "1000%",
          "Infinity & beyond ♾️",
          "Cuma 10% (bohong)",
        ],
        correctIndex: 2,
        funNote: "Infinity & beyond, hari ini dan seterusnya!",
      },
    ] as QuizQuestion[],
  },

  vouchers: [
    {
      id: "v1",
      title: "Free Dinner Date",
      description: "Bebas pilih tempat makan favorit kamu, aku yang traktir!",
      emoji: "🍝",
    },
    {
      id: "v2",
      title: "Unlimited Hugs & Cuddles",
      description: "Berlaku seumur hidup, kapan pun kamu lagi butuh.",
      emoji: "🤍",
    },
    {
      id: "v3",
      title: "Movie & Snack Night",
      description: "Kamu yang pilih filmnya, aku yang siapin camilannya.",
      emoji: "🍿",
    },
  ] as BirthdayVoucher[],

  wishes: [
    {
      id: "w1",
      title: "Always Happy & Healthy",
      emoji: "🌸",
      message:
        "Semoga di umur yang baru ini kamu selalu sehat, hatinya tenang, dan selalu dikelilingi hal-hal baik yang bikin kamu tersenyum setiap hari.",
    },
    {
      id: "w2",
      title: "Dreams Come True",
      emoji: "✨",
      message:
        "Semoga semua mimpi, rencana, dan hal-hal yang lagi kamu perjuangkan pelan-pelan dimudahkan dan terwujud satu per satu.",
    },
    {
      id: "w3",
      title: "Stay Soft & Kind",
      emoji: "🤍",
      message:
        "Terima kasih sudah jadi Hasya yang hangat, sabar, dan tulus. Jangan pernah lupa betapa berharganya dirimu.",
    },
    {
      id: "w4",
      title: "More Dates Together",
      emoji: "🍓",
      message:
        "Semoga tahun ini kita punya lebih banyak waktu buat jalan bareng, makan enak, ketawa hal-hal receh, dan bikin kenangan baru.",
    },
    {
      id: "w5",
      title: "Never Alone",
      emoji: "🌙",
      message:
        "Kalau lagi capek atau harinya berat, ingat ya kamu selalu punya aku buat cerita, bersandar, dan pulang.",
    },
    {
      id: "w6",
      title: "Special Birthday Wish",
      emoji: "🎂",
      message:
        "Happy birthday, Hasya! May this year be your brightest, gentlest, and happiest chapter yet. Love you always — David.",
    },
  ],
};
