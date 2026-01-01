// GANTI SELURUH BLOK INTERFACE LAMA ANDA DENGAN INI
export interface Project {
  image: string;
  title: string;
  category: string;
  description: string;
  features: string[]; // <-- Properti baru untuk fitur sudah ditambahkan
  techStack: string[];
  liveDemoUrl: string;
  repoUrl: {
    frontend?: string;
    backend?: string;
    main?: string;
  };
  collectionUrl?: string;
  // --- PERHATIKAN TANDA '?' DI BAWAH INI ---
  caseStudy?: {
    story: string;                  // Cerita wajib ada
    videoDemoUrl?: string;          // <-- '?' ditambahkan
    videoTestimoniUrl?: string;   // <-- '?' ditambahkan
    graphImageUrl?: string;         // <-- '?' ditambahkan
    ihtPhotoUrls?: string[];        // <-- '?' ditambahkan
    journalUrl?: string;            // <-- '?' ditambahkan
    announcementImageUrl?: string;  // <-- '?' ditambahkan
    eventPhotoUrls?: string[];      // <-- '?' ditambahkan
    officialDocUrl?: string;        // <-- '?' ditambahkan
  };
}
// Daftar semua proyek Anda
export const projects: Project[] = [

  {
    image: "/projects/cipta-ajar.jpg",
    title: "Cipta Ajar AI - AI Document Automation System",
    category: "Studi Kasus: System Implementation & Operational Efficiency",
    description: "Mengembangkan solusi otomatisasi berbasis AI untuk mengatasi inefisiensi operasional dalam proses administrasi internal yang repetitive dan memakan waktu. Fokus pada memastikan solusi tidak hanya berfungsi secara teknis, tetapi benar-benar digunakan dan memberi dampak nyata bagi pengguna.",
    features: [
      "High Impact Automation: Terbukti memangkas waktu kerja manual sebesar >95% (efisiensi dari rata-rata 4 jam menjadi <10 menit per dokumen) melalui otomatisasi cerdas.",
      "Change Management & Adoption: Memimpin sesi pelatihan internal (In-House Training) dan pendampingan pengguna untuk memastikan solusi mudah dipahami dan digunakan secara optimal.",
      "Full-Cycle Implementation: Mengelola seluruh proses mulai dari analisis kebutuhan, perancangan logika sistem, implementasi solusi, hingga validasi dampak pada pengguna aktif."
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "Gemini API"],
    liveDemoUrl: "https://ciptaajar-denasurya.vercel.app/",
    repoUrl: {
      main: "https://github.com/denasurya/Cita-Ajar-demo-01",
    },
    caseStudy: {
      story: `
        <h2>The Why</h2>
        <p>Dalam analisis proses operasional, saya menemukan bahwa tim menghabiskan lebih dari 4 jam untuk tugas rutin yang repetitif. Untuk mengatasi hal ini, saya memimpin pengembangan Cipta Ajar AI, sebuah solusi otomatisasi berbasis AI yang terbukti memangkas waktu kerja manual hingga >95% (4 jam → <10 menit).</p>
        
        <h2>The How</h2>
        <p>Sebagai IT Solution Analyst, saya menangani seluruh proses pengembangan solusi secara mandiri, mulai dari analisis kebutuhan, perancangan solusi, hingga validasi penggunaan. Saya memastikan solusi dapat digunakan secara efektif dan memberikan dampak nyata bagi pengguna melalui pendekatan yang terstruktur dan berorientasi pada kebutuhan.</p>
        
        <h2>The Impact</h2>
        <p>Produk ini berhasil diadopsi secara efektif oleh tim, dengan pelatihan internal yang saya pimpin memastikan pengguna dapat menggunakan sistem dengan lancar. Validasi data lapangan menunjukkan pengurangan waktu kerja manual hingga >95%, menciptakan efisiensi yang nyata dan terukur.</p>
    
      `,
      videoDemoUrl: "https://youtu.be/FiDwBXWBfXU", // <-- Ganti dengan URL video demo
       // <-- Ganti dengan URL video guru [cite: user]
      graphImageUrl: "/projects/cipta-ajar-grafik.jpg", // <-- Ganti dengan path/nama screenshot grafik Google Form
      ihtPhotoUrls: [
        "/projects/foto-iht-1.jpg", // <-- Ganti dengan path foto Anda saat IHT [cite: user]
        "/projects/foto-jadwal.jpg" // <-- Ganti dengan path foto jadwal IHT [cite: user]
      ]
    }
  },
  {
    image: "/projects/vocality.jpg",
    title: "VOCALITY - AI Voice Analysis System",
    category: "Studi Kasus: AI Speech Analysis & Automated Feedback System",
    description: "Berdasarkan riset stakeholder (Kepala Sekolah) yang mengungkap tingginya Performance Anxiety (84% pengguna) dan keterbatasan feedback personal, saya memimpin pengembangan sistem analisis suara berbasis AI yang menyediakan pelatihan mandiri dengan umpan balik objektif secara otomatis (Real-time Feedback), membantu pengguna meningkatkan kepercayaan diri dan kemampuan berbicara secara terukur.",
    features: [
      "Hasil Validasi (32 Siswa): Terbukti secara statistik (p<0.05) menaikkan skor rata-rata kemampuan siswa dari 62.50 menjadi 78.75.",
      "Kredensial: Makalah terpilih dan dipresentasikan di The 16th Annual International Symposium of Foreign Language Learning (AISOFOLL).",
      "Manajemen Produk (Peran): Menerjemahkan visi stakeholder (Kepala Sekolah) dengan merancang UI/UX dan memimpin eksekusi teknis dalam sebuah kolaborasi R&D model 4D."
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Vercel Serverless", "Gemini API"],
    liveDemoUrl: "https://vocality-training.vercel.app/",
    repoUrl: {
      main: "https://github.com/denasurya/vocaliti-final",
    },
    caseStudy: {
      story: `
      <h2>The Why</h2>
      <p>Proyek ini lahir dari kolaborasi strategis dengan Stakeholder Utama (Domain Expert) yang membawa problem statement krusial: 84% pengguna mengalami kecemasan berbicara (speaking anxiety) dan keterbatasan sumber daya manusia untuk memberikan umpan balik personal secara konsisten. Dibutuhkan solusi teknologi yang scalable untuk mengatasi masalah ini.</p>

      <h2>The How</h2>
      <p>Peran saya adalah sebagai <strong>Technical Product Lead</strong> yang menerjemahkan visi tersebut menjadi produk nyata. Saya bertanggung jawab atas:</p>
    <ul>
    <li><strong>Menerjemahkan Visi Stakeholder:</strong> Saya merancang alur aplikasi berdasarkan kebutuhan spesifik Kepala Sekolah.</li>
    <li><strong>Me-manage Eksekusi Teknis:</strong> Saya 'me-manage eksekusi teknis' dengan berkolaborasi intensif dengan Google Gemini untuk membangun fitur analisis suara dan gambar (multimodal).</li>
    <li><strong>Menjelaskan Solusi Teknis:</strong> Saya fokus pada pengembangan produk dan menjelaskannya secara teknis kepada *stakeholder*.</li>
    </ul>

    <h2>The Impact</h2>
    <p>Kami berkolaborasi erat dengan pembagian peran yang jelas:</p>
    <ul>
    <li><strong>Saya (Product Lead)</strong> fokus pada eksekusi teknis hingga produk siap divalidasi.</li>
    <li><strong>Bapak Kepala Sekolah (Domain Expert)</strong> fokus mengurus sisi **Validasi Akademis (R&D)**, termasuk perhitungan statistik dan presentasi di AISOFOLL.</li>
    </ul>
    <p>Hasil kolaborasi tim ini terbukti sukses:</p>
    <ul>
    <li><strong>Validasi Metrik (32 Siswa):</strong> Hasil <em>pre-test/post-test</em> membuktikan produk ini <strong>meningkatkan nilai kemahiran siswa secara signifikan (p<0.05)</strong>, menaikkan skor rata-rata dari <strong>62.50 menjadi 78.75</strong>.</li>
    <li><strong>Validasi Akademis:</strong> Makalah hasil R&D ini <strong>terpilih dan dipresentasikan</strong> di <strong>The 16th Annual International Symposium of Foreign Language Learning (AISOFOLL)</strong>.</li>
    </ul>
      `,
      
      videoTestimoniUrl: "https://youtu.be/nGpwnGeez0Y", // <-- Ganti dengan link YouTube "Unlisted" video Anda [cite: WhatsApp Video 2025-11-05 at 22.57.41.mp4]
      
      // --- SEMUA PATH FILE SEKARANG MENGGUNAKAN /projects/ ---
      journalUrl: "/projects/AISOFOLL_DenaSurya.pdf", // <-- Masukkan PDF Jurnal ke /public/projects/
      announcementImageUrl: "/projects/vocality-aisofoll-badge.jpg", // <-- Masukkan foto badge AISOFOLL ke /public/projects/
      officialDocUrl: "/projects/surat-dinas-vocality.pdf", // <-- Masukkan PDF Surat Dinas ke /public/projects/
      eventPhotoUrls: [
        "/projects/vocality-aisofoll-dena.jpg", 
        "/projects/aisofoll-grup.jpg"
      ]
    }
    // --- SAMPAI SINI ---
  },
  {
    image: "/projects/profile.jpg", // <-- (Lihat Catatan di bawah)
    title: "Web Profile Portofolio",
    category: "Studi Kasus: Modern Web Development & AI-Augmented Workflow",
    description: "Merancang dan membangun aplikasi web responsif berbasis Next.js yang berfungsi sebagai pusat portofolio profesional. Proyek ini mendemonstrasikan kemampuan teknis dalam membangun antarmuka modern serta strategi penyajian informasi yang terstruktur bagi audiens bisnis.",
    
    features: [
      "Strategic UX Design: Dirancang bukan sekadar galeri, melainkan sebagai platform visual storytelling untuk menyajikan studi kasus bisnis dan metrik dampak secara efektif kepada rekruter.",
      "AI-Augmented Execution: Mengadopsi alur kerja pengembangan modern (Modern Workflow) dengan memanfaatkan Generative AI (Gemini) untuk mempercepat penulisan kode dan optimalisasi fitur.",
      "Professional Consistency: Sinkronisasi penuh narasi antara CV dan Website untuk membangun identitas digital yang kohesif sebagai IT Solution Analyst | System Implementation."
    ],
    
    techStack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    liveDemoUrl: "https://denasuryagumilah.vercel.app/",
    repoUrl: {
      main: "https://github.com/denasurya/PORTFOLIO-TERAKHIR", // (Saya asumsikan ini link repo Anda dari)
    },

    // ==========================================================
    // INI ADALAH NARASI MODAL POP-UP UNTUK WEB PROFILE
    // ==========================================================
    caseStudy: {
      story: `
        <h2>The Why</h2>
        <p>Dalam era transformasi digital, dokumen statis (CV) seringkali tidak cukup untuk menggambarkan kedalaman kompetensi teknis dan strategis. Saya membangun platform ini sebagai Digital Portfolio untuk memvisualisasikan studi kasus bisnis secara komprehensif, membuktikan bahwa saya tidak hanya bisa merencanakan produk, tetapi juga mampu mengeksekusi pembangunan produk digital modern.</p>

        <h2>The How</h2>
        <p>Bertindak sebagai Product Owner & Lead Developer, saya menerapkan pendekatan AI-Augmented Workflow.</p>
        <ul>
          <li>Strategic Design: Merancang arsitektur informasi yang berfokus pada 'Business Impact' daripada sekadar fitur.</li>
          <li>Modern Tech Stack: Menggunakan Next.js dan Tailwind CSS untuk performa tinggi, dengan bantuan Generative AI (Gemini) untuk mempercepat proses coding hingga 2x lipat.</li>
          <li>DevOps: Mengelola pipeline deployment mandiri melalui Vercel untuk memastikan ketersediaan tinggi (high availability).</li>
        </ul>
        
        <h2>The Impact</h2>
        <p>Hasilnya adalah platform yang sedang Anda lihat ini:</p>
        <ul>
          <li>Bukti Eksekusi: Bukti nyata kemampuan saya mengeksekusi visi produk dari 0 (konsep) hingga 1 (<em>deployment</em> live).</li>
          <li>Bukti Sinkronisasi: Sebuah platform yang sinkron dengan narasi CV saya, sebagai seorang IT Solution Analyst | System Implementation.</li>
        </ul>
      `,
      // Kita bisa pakai screenshot halaman 'About' atau 'Hero' Anda
      graphImageUrl: "/projects/profile.jpg", 
    }
    // ==========================================================
    // AKHIR DARI PROYEK WEB PROFILE
    // ==========================================================
  }
];