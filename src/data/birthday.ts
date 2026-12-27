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
  age: 17,
  birthdayDate: "22 Desember",

  couple: {
    // Daftar catatan manis alasan kamu mengagumi / suka sama Hasya
    reasonsILoveYou: [
      "Senyum kamu yang selalu berhasil bikin hariku langsung lebih baik.",
      "Cara kamu perhatian sama hal-hal kecil yang sering orang lain lewati.",
      "Obrolan random kita yang selalu nyambung sampai lupa waktu.",
      "Ketawa kamu yang nular dan selalu bikin suasana jadi hangat.",
      "Main Roblox bareng kamu selalu jadi bagian favorit di hariku.",
      "Every time I talk to you, my day automatically feels a little brighter.",
    ],
  },

  countdown: {
    // Ubah ke true jika ingin melewati countdown langsung ke Choose the Surprise
    demoFinished: false,
    targetYear: 2026,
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
    title: "Besok Kita Pergi Makan",
    artist: "Sal Priadi",
    audioSrc: "/music/besok-kita-pergi-makan.ogg",
  },

  cake: {
    sectionTitle: "Make a Wish ✨",
    sectionSubtitle:
      "Pejamkan mata sebentar, buat satu harapan terbaikmu tahun ini, lalu klik tombol di bawah untuk meniup lilinnya.",
    wishMessage:
      "Semoga semua hal baik yang kamu impikan pelan-pelan jadi nyata, dan semoga kita bisa terus bikin banyak momen seru bareng. Happy birthday, Hasya! 🤍",
  },

  loveLetter: {
    sectionTitle: "A Letter for You",
    sectionSubtitle: "Klik amplopnya untuk membuka pesan kecil dariku.",
    greeting: "Dear Hasya,",
    paragraphs: [
      "Happy birthday! Terima kasih sudah jadi seseorang yang kehadirannya selalu bikin hari-hariku terasa lebih hangat dan berwarna. Jujur, aku bersyukur banget bisa kenal dan dekat sama kamu sejauh ini.",
      "Aku selalu kagum sama cara kamu menghadapi banyak hal, cara kamu peduli sama orang-orang di sekitarmu, dan senyum kamu yang entah kenapa selalu berhasil bikin capekku hilang—termasuk waktu kita ngobrol atau mabar Roblox bareng.",
      "Di umur yang baru ini, aku cuma berharap kamu selalu sehat, selalu dikelilingi hal-hal baik, dan nggak pernah lupa kalau kamu sangat berharga.",
      "Dan di hari spesialmu ini, aku juga mau jujur tentang satu hal yang udah lama aku simpan: aku suka sama kamu, Hasya. Aku pengen bisa terus ada di dekatmu, mengenal kamu lebih jauh, dan kalau kamu juga nyaman—aku pengen kita melangkah lebih dari sekadar teman.",
    ],
    closing: "Semoga hari ini sehangat senyummu,",
    signature: "- David",
  },

  confession: {
    // Opsional: isi nomor WhatsApp kamu tanpa '+' (contoh: "6281234567890")
    // Jika dikosongkan, Hasya tetap bisa memilih kontak kamu langsung di WhatsApp.
    whatsappNumber: "6281239780665",
    question: "Jadi... mau nggak kita jalanin ini lebih dari sekadar teman?",
    yesLabel: "Mau 🤍",
    thinkLabel: "Pikir-pikir dulu",
    yesTitle: "Makasih ya, Hasya! ✨",
    yesMessage:
      "Jujur ini bikin aku senyum-senyum sendiri. Can’t wait to make more memories together — dari jauh dulu, nanti suatu saat ketemu langsung 🤍",
    yesWhatsappText:
      "Hai David! Aku udah baca surat ulang tahunnya... dan iya, aku mau 🤍",
    thinkTitle: "No pressure ya, Hasya 🤍",
    thinkMessage:
      "Nggak apa-apa banget kok, take your time! Aku tetap senang banget bisa kenal dekat dan ngerayain ulang tahun kamu hari ini ✨",
    thinkWhatsappText:
      "Hai David! Makasih banyak ya buat web dan surat ulang tahunnya. Aku baca dan pikirin pelan-pelan dulu ya ✨",
  },

  memories: [
    {
      id: "hasya-1",
      category: "hasya",
      title: "My Favorite Girl",
      date: "Hasya",
      caption: "Selalu manis setiap saat 🤍",
      story:
        "Salah satu foto favoritku dari kamu. Entah kenapa tiap lihat foto ini selalu langsung bikin senyum sendiri.",
      image: "/images/hasya1.webp",
      gradient: "from-rose-200 via-pink-100 to-amber-100",
      emoji: "🤍",
      rotation: "-rotate-2",
    },
    {
      id: "hasya-2",
      category: "hasya",
      title: "Pretty Smile",
      date: "Hasya",
      caption: "Senyum yang bikin tenang 🌸",
      story:
        "Senyum kamu yang selalu berhasil bikin hariku terasa lebih ringan dan hangat, bahkan dari jauh.",
      image: "/images/hasya2.webp",
      gradient: "from-pink-200 via-rose-100 to-amber-50",
      emoji: "🌸",
      rotation: "rotate-2",
    },
    {
      id: "hasya-3",
      category: "hasya",
      title: "Cutest Moments",
      date: "Hasya",
      caption: "Momen gemasnya Hasya ✨",
      story:
        "Momen-momen random kamu yang selalu sukses bikin aku senyum sendiri tiap kali lihat.",
      image: "/images/hasya3.jpg",
      gradient: "from-amber-100 via-rose-100 to-pink-200",
      emoji: "✨",
      rotation: "-rotate-1",
    },
    {
      id: "hasya-4",
      category: "hasya",
      title: "Always Gorgeous",
      date: "Hasya",
      caption: "My prettiest view 💕",
      story:
        "Cantik terus ya, semoga kamu selalu tahu betapa spesialnya kamu.",
      image: "/images/hasya4.jpg",
      gradient: "from-rose-100 via-amber-50 to-pink-200",
      emoji: "💕",
      rotation: "rotate-1",
    },
    {
      id: "roblox-1",
      category: "roblox",
      title: "Roblox Time #1",
      date: "Roblox Together",
      caption: "Main Roblox bareng sampai lupa waktu 🎮",
      story:
        "Salah satu momen paling seru itu waktu jalan-jalan dan eksplor map Roblox bareng kamu!",
      image: "/images/roblox1.webp",
      gradient: "from-purple-200 via-pink-100 to-rose-100",
      emoji: "🎮",
      rotation: "rotate-2",
    },
    {
      id: "roblox-2",
      category: "roblox",
      title: "Matching Moments",
      date: "Roblox Together",
      caption: "Seru-seruan bareng di Roblox 🕹️",
      story:
        "Foto bareng dulu di Roblox sebelum lanjut eksplor map berikutnya sama kamu.",
      image: "/images/roblox2.webp",
      gradient: "from-rose-100 via-purple-100 to-pink-200",
      emoji: "🕹️",
      rotation: "-rotate-2",
    },
    {
      id: "roblox-3",
      category: "roblox",
      title: "Late Night Roblox",
      date: "Roblox Together",
      caption: "Mabar malam sambil cerita & ketawa 🌙",
      story:
        "Bagian paling seru bukan cuma gamenya, tapi ngobrol dan ketawa bareng kamu meski lagi LDR.",
      image: "/images/roblox3.webp",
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
      title: "Finally Meet Soon",
      emoji: "✈️",
      message:
        "Meski sekarang kita lagi dipisahkan jarak, semoga suatu saat kita bisa segera ketemu langsung dan menebus semua rindu yang selama ini cuma lewat layar.",
    },
    {
      id: "w5",
      title: "Always Here for You",
      emoji: "🌙",
      message:
        "Kalau kamu lagi capek atau butuh teman cerita, ingat ya aku selalu siap dengerin kamu kapan aja.",
    },
    {
      id: "w6",
      title: "Special Birthday Wish",
      emoji: "🎂",
      message:
        "Happy birthday, Hasya! Wishing you the brightest, gentlest, and happiest chapter yet. Glad I get to celebrate this day with you — David.",
    },
  ],
};
