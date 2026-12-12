export interface ModuleItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  phase: 'Fondasi' | 'Perancangan' | 'Eksekusi' | 'Pelaporan';
  summary: string;
  canvaUrl: string;
  docsUrl?: string;
  docsLabel?: string;
  keyTopics: string[];
  checklist: string[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
  categoryCode: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  topic: 'Dasar' | 'Metode & Sampel' | 'Penulisan & Sitasi';
}

export interface JournalItem {
  name: string;
  url: string;
  scope: string;
  description: string;
}

export interface QuizQuestion {
  id: string;
  moduleRef: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SITE_INFO = {
  brand: 'METOPEN SMA PJ',
  fullTitle: 'Metodologi Penelitian — SMA Plus Pembangunan Jaya Bintaro',
  tagline: 'Dari rasa ingin tahu menjadi karya ilmiah yang bermakna.',
  description:
    'Panduan terstruktur belajar metodologi penelitian untuk SMA Plus Pembangunan Jaya Bintaro. Dari merumuskan rasa ingin tahu menjadi karya ilmiah yang bermakna.',
  school: 'SMA Plus Pembangunan Jaya Bintaro',
  email: 'info.smapjbintaro@spj.sch.id',
  phone: '(021) 7455835',
  guidebookUrl: 'https://s.id/PanduanKaryaTulisSMAPJ26',
  quizUrl: 'https://www.jotform.com/build/262601040902039',
  originalSiteUrl: 'https://sites.google.com/guru.sma.belajar.id/metopen-sma-pj1/beranda',
};

export const KATA_PENGANTAR = {
  title: 'Kata Pengantar',
  author: 'Tim Penyusun · SMA Plus Pembangunan Jaya, Bintaro',
  paragraphs: [
    'Dengan memanjatkan puji syukur kehadirat Tuhan Yang Maha Esa, kami telah menyusun panduan Pelajaran Metodologi Penelitian SMA Plus Pembangunan Jaya. Melalui panduan sederhana ini, diharapkan Murid memiliki pegangan yang jelas dalam menempuh pelajaran Metodologi Penelitian di lingkungan SMA Plus Pembangunan Jaya.',
    'Pada dasarnya, proses pendidikan pada jenjang Sekolah Menengah Atas di SMA Plus Pembangunan Jaya Bintaro melengkapi Murid dengan pelajaran Metodologi Penelitian, yang mengajak Murid untuk menyusun sebuah karya tulis sebagai bagian dari proses belajar. Tujuan dari pelajaran ini adalah sebagai sarana latihan bagi Murid dalam menulis karya ilmiah di level yang lebih tinggi. Untuk mengukur pemahaman dan capaian belajar Murid, karya tulis yang disusun akan dipresentasikan dan didiskusikan bersama guru pembimbing sebagai bagian dari proses pembelajaran, bukan sebagai ujian akhir.',
    'Kualitas karya tulis tidak hanya ditentukan oleh substansi atau materi tulisan saja, akan tetapi juga ditentukan oleh tata cara penulisannya. Oleh karena itu, untuk menjamin tercapainya kualitas belajar tersebut maka diperlukan panduan penulisan karya tulis yang selaras dengan tahapan pelajaran Metodologi Penelitian.',
    'Panduan ini disusun untuk membantu memperlancar proses belajar-mengajar dalam pelajaran Metodologi Penelitian, termasuk proses penulisan dan pembimbingan karya tulis Murid. Menyadari bahwa panduan ini masih jauh dari sempurna, maka saran dan kritik akan sangat bermanfaat untuk melengkapi kekurangan tersebut. Namun, kami berharap semua pihak yang terkait dengan proses pembelajaran, penyusunan, dan pembimbingan karya tulis memanfaatkan panduan ini dengan baik.',
  ],
};

export const PENGANTAR_GURU = {
  title: 'Sebuah Pengantar: Memicu Insting Peneliti',
  author: 'Tim Guru Metodologi Penelitian',
  paragraphs: [
    'Selamat datang di kelas Metodologi Penelitian! Kita sering kali berpikir bahwa penelitian itu kegiatan berat yang hanya dilakukan oleh ilmuwan berjas putih di laboratorium atau profesor dengan kacamata tebal di perpustakaan. Anggapan itu tidak sepenuhnya salah, tapi juga tidak sepenuhnya benar.',
    'Pada dasarnya, penelitian adalah soal rasa ingin tahu. Ketika kamu melihat sebuah fenomena di sekolah, di media sosial, atau di lingkungan sekitarmu lalu bertanya "Mengapa ini bisa terjadi?" atau "Bagaimana cara menyelesaikannya?", di titik itulah kamu sudah memicu insting seorang peneliti.',
    'Di bangku SMA ini, kelas Metodologi Penelitian tidak dirancang untuk menuntutmu menemukan teori baru yang mengubah dunia. Kelas ini dirancang sebagai wadah latihan. Kita akan berlatih bagaimana cara bertanya yang baik, bagaimana mencari tahu jawaban dari pertanyaan tersebut dengan cara yang masuk akal dan jujur (ilmiah), lalu bagaimana menceritakan temuan kita kepada orang lain.',
    'Sepanjang semester, jangan takut salah, jangan takut tulisanmu dicoret-coret, dan jangan takut idemu dianggap sepele. Setiap perbaikan adalah bukti bahwa kamu sedang belajar. Mari nikmati proses mencari tahu ini. Jadikan penelitian bukan sekadar tugas akhir yang memberatkan, melainkan alat untuk memahami duniamu dengan lebih tajam dan bijaksana.',
  ],
};

export const PENDEKATAN_BELAJAR = [
  {
    number: '01',
    title: 'Latihan, Bukan Penilaian Akhir',
    subtitle: 'Menghargai proses eksplorasi',
    description:
      'Fokus pada proses belajar metodologi. Kesalahan adalah bagian dari eksperimen, bukan vonis nilai mutlak. Kami menghargai usaha mencoba.',
  },
  {
    number: '02',
    title: 'Bimbingan Berkelanjutan',
    subtitle: 'Pendampingan tiap tahap',
    description:
      'Guru berfungsi sebagai mentor. Ada ruang untuk revisi dan perbaikan terus-menerus di setiap tahap, dari judul hingga kesimpulan.',
  },
  {
    number: '03',
    title: 'Diskusi, Bukan Sidang',
    subtitle: 'Forum berbagi gagasan',
    description:
      'Presentasi dirancang sebagai forum berbagi ide dan masukan konstruktif, bukan momen untuk menjatuhkan atau mencari kelemahan semata.',
  },
];

export const MODULES: ModuleItem[] = [
  {
    id: 'bab-01',
    number: '01',
    title: 'Pengantar & Jenis Penelitian dalam Penulisan Karya Tulis Ilmiah',
    shortTitle: 'Pengantar & Jenis Penelitian',
    phase: 'Fondasi',
    summary:
      'Memahami hakikat penelitian ilmiah, membedakan penelitian kuantitatif, kualitatif, dan campuran, serta menentukan paradigma penelitian sejak awal.',
    canvaUrl: 'https://canva.link/7ehhltbbsltgh62',
    docsUrl: 'https://docs.google.com/document/d/1oyvdsx-ZRIDzeS9mAgKqmAsewnhIf9zVwii69QQOol0/preview',
    docsLabel: '01 Pengantar & Jenis Penelitian (Google Docs)',
    keyTopics: [
      'Definisi dan tujuan penelitian ilmiah di jenjang SMA',
      'Perbedaan pendekatan kuantitatif, kualitatif, dan mixed methods',
      'Identifikasi fenomena dari lingkungan sekitar & minat pribadi',
    ],
    checklist: [
      'Menentukan 1 fenomena menarik di sekolah atau keseharian',
      'Memilih jenis pendekatan penelitian yang paling sesuai',
    ],
  },
  {
    id: 'bab-02',
    number: '02',
    title: 'Variabel dan Definisi Operasional dalam Karya Tulis Ilmiah',
    shortTitle: 'Variabel & Definisi Operasional',
    phase: 'Fondasi',
    summary:
      'Memetakan variabel bebas (independen), terikat (dependen), dan kontrol, lalu merumuskan definisi operasional agar variabel abstrak dapat diukur.',
    canvaUrl: 'https://canva.link/byiu02eeie8eakt',
    docsUrl: 'https://docs.google.com/document/d/1MQ6pk0w35mB6mj_Q0N96zJa5hEVhbJsqMQHRhSij1O8/edit?usp=sharing',
    docsLabel: 'Variabel & Definisi Operasional (Google Docs)',
    keyTopics: [
      'Variabel bebas (X), variabel terikat (Y), dan variabel kontrol',
      'Mengubah konsep abstrak menjadi indikator terukur',
      'Menentukan skala pengukuran dan instrumen awal',
    ],
    checklist: [
      'Mengidentifikasi variabel bebas dan terikat penelitianmu',
      'Menuliskan definisi operasional lengkap dengan indikator ukur',
    ],
  },
  {
    id: 'bab-03',
    number: '03',
    title: 'Membuat Judul Karya Tulis Ilmiah',
    shortTitle: 'Membuat Judul KTI',
    phase: 'Perancangan',
    summary:
      'Merangkai judul karya tulis ilmiah yang ringkas, spesifik, mencerminkan variabel atau fokus kajian, subjek penelitian, serta konteks waktu dan tempat.',
    canvaUrl: 'https://canva.link/sdyh78jrmxb5l63',
    docsUrl: 'https://docs.google.com/document/d/1NSQSKQdF-dzsxQK7xSlikawrtizREV15uoBX7IX7QhI/edit?usp=sharing',
    docsLabel: 'Membuat Judul Karya Tulis Ilmiah (Google Docs)',
    keyTopics: [
      'Kriteria judul ilmiah yang efektif dan tidak terlalu luas',
      'Pola judul kuantitatif vs judul kualitatif/deskriptif',
      'Menghindari frasa klise dan ambiguitas kata',
    ],
    checklist: [
      'Menyusun minimal 2 opsi draf judul untuk dikonsultasikan',
      'Memastikan variabel, subjek, dan lokasi tercantum jelas',
    ],
  },
  {
    id: 'bab-04',
    number: '04',
    title: 'Rumusan Masalah, Tujuan, Manfaat & Hipotesis Penelitian',
    shortTitle: 'Rumusan Masalah & Hipotesis',
    phase: 'Perancangan',
    summary:
      'Menyusun kalimat tanya yang tajam sebagai kompas penelitian, menyelaraskan tujuan & manfaat teoritis/praktis, serta merumuskan H0 dan Ha.',
    canvaUrl: 'https://canva.link/lvhd0qc5lc42a4c',
    docsUrl: 'https://drive.google.com/open?id=1LVVUFGwpFLWBXsffvHkcguTC8Y1Ni1dVBuZ1mQNMk4M',
    docsLabel: 'Rumusan Masalah & Hipotesis (Google Docs)',
    keyTopics: [
      'Mengapa rumusan masalah harus berbentuk kalimat tanya',
      'Keselarasan antara rumusan masalah dan tujuan penelitian',
      'Perumusan Hipotesis Nol (H0) dan Hipotesis Alternatif (Ha)',
    ],
    checklist: [
      'Menulis 1–3 rumusan masalah berbentuk kalimat tanya spesifik',
      'Menyusun tujuan, manfaat teoritis/praktis, serta hipotesis (jika kuantitatif)',
    ],
  },
  {
    id: 'bab-05',
    number: '05',
    title: 'Kajian Pustaka dalam Penulisan Karya Tulis Ilmiah',
    shortTitle: 'Kajian Pustaka',
    phase: 'Perancangan',
    summary:
      'Menelusuri teori dan penelitian terdahulu dari jurnal kredibel untuk menemukan research gap, membangun kerangka teori, dan menyusun kerangka berpikir.',
    canvaUrl: 'https://canva.link/6evxsngdhyg3qkd',
    docsUrl: 'https://drive.google.com/open?id=12ewBznED1zyf7vDSg-rKp0MqZNyvTa5tFrGiMv6S064',
    docsLabel: '03. Kajian Pustaka dalam KTI (Google Docs)',
    keyTopics: [
      'Menemukan celah penelitian (research gap) dari studi terdahulu',
      'Menyusun kerangka teori dan bagan kerangka berpikir',
      'Menelusuri jurnal terakreditasi (Google Scholar, SINTA, Garuda, DOAJ)',
    ],
    checklist: [
      'Mengumpulkan minimal 5 referensi jurnal ilmiah atau buku relevan',
      'Membuat matriks perbandingan penelitian terdahulu',
    ],
  },
  {
    id: 'bab-06',
    number: '06',
    title: 'Jenis & Metode Penelitian dalam Penulisan Karya Tulis Ilmiah',
    shortTitle: 'Jenis & Metode Penelitian',
    phase: 'Eksekusi',
    summary:
      'Memilih desain penelitian (deskriptif, eksperimen, korelasional, studi kasus) serta menentukan populasi, sampel, dan teknik sampling (Slovin & non-probability).',
    canvaUrl: 'https://canva.link/yshdizpgwrxaixr',
    docsUrl: 'https://drive.google.com/open?id=1zr2hlAFoMfiiwq4wlsKSduJJFNI6ApiiDLNA-bfBgAs',
    docsLabel: '04. Jenis dan Metode Penelitian (Google Docs)',
    keyTopics: [
      'Desain deskriptif, korelasional, eksperimen, dan studi kasus',
      'Perbedaan populasi, sampel, probability vs non-probability sampling',
      'Menghitung ukuran sampel menggunakan pedoman praktis atau rumus Slovin',
    ],
    checklist: [
      'Menetapkan populasi target dan kriteria sampel penelitian',
      'Memilih teknik sampling beserta alasan metodologisnya',
    ],
  },
  {
    id: 'bab-07',
    number: '07',
    title: 'Teknik Pengumpulan & Analisis Data',
    shortTitle: 'Pengumpulan & Analisis Data',
    phase: 'Eksekusi',
    summary:
      'Merancang instrumen observasi, wawancara, angket, uji validitas & reliabilitas, statistik deskriptif/inferensial, hingga model interaktif Miles & Huberman.',
    canvaUrl: 'https://canva.link/cfgt5nt2btyrc4e',
    docsUrl: 'https://drive.google.com/open?id=1sweiAE3iCrD2FORZoREei1_HRqLiIrkZnRNzv8uRA1Y',
    docsLabel: '06. Teknik Pengumpulan & Analisis Data (Google Docs)',
    keyTopics: [
      'Observasi, wawancara, kuesioner, dokumentasi, dan studi pustaka',
      'Uji validitas, reliabilitas, normalitas, homogenitas, dan triangulasi',
      'Statistik deskriptif vs inferensial & analisis Miles–Huberman',
    ],
    checklist: [
      'Menyusun instrumen penelitian dan menguji kelayakannya',
      'Mengolah data hasil lapangan secara sistematis dan jujur',
    ],
  },
  {
    id: 'bab-08',
    number: '08',
    title: 'Penulisan Karya Tulis & Sitasi APA Style',
    shortTitle: 'Penulisan KTI & Sitasi APA',
    phase: 'Pelaporan',
    summary:
      'Menyusun struktur lengkap Bab I–V sesuai Buku Panduan Kartul 2026, menerapkan teknik parafrase anti-plagiarisme, dan menulis sitasi standar APA Style.',
    canvaUrl: 'https://canva.link/rlrkip96d6w5ycq',
    docsUrl: 'https://drive.google.com/open?id=13SjNVMQmGgGlKtQQMLC8HYYv2wjToDB24J8MqKKTavg',
    docsLabel: '07. Penulisan Laporan & Sitasi APA (Google Docs)',
    keyTopics: [
      'Sistematika Bab I (Pendahuluan) sampai Bab V (Kesimpulan & Saran)',
      'Etika akademik: sitasi langsung, tidak langsung, parafrase, dan sumber kedua',
      'Format daftar pustaka APA Style & pemanfaatan Mendeley',
    ],
    checklist: [
      'Menyelesaikan draf utuh Bab I–V dengan tata tulis rapi',
      'Memeriksa seluruh kutipan dan daftar pustaka sesuai format APA',
    ],
  },
  {
    id: 'bab-09',
    number: '09',
    title: 'Presentasi & Diskusi Karya Ilmiah',
    shortTitle: 'Presentasi & Diskusi',
    phase: 'Pelaporan',
    summary:
      'Menyiapkan paparan visual yang ringkas, mengomunikasikan temuan penelitian secara percaya diri, dan menanggapi masukan dalam forum diskusi akademik.',
    canvaUrl: 'https://canva.link/niq7i2tw45j5qlq',
    keyTopics: [
      'Menyaring Bab I–V menjadi slide presentasi yang padat dan visual',
      'Teknik penyampaian temuan data dan argumentasi ilmiah',
      'Sikap terbuka menerima saran dalam forum diskusi pembimbing',
    ],
    checklist: [
      'Menyiapkan dek presentasi berisi latar belakang, metode, temuan, dan simpulan',
      'Berlatih memaparkan hasil penelitian dan menjawab pertanyaan diskusi',
    ],
  },
];

export const PENILAIAN_RUBRIC = [
  {
    title: 'Proses Belajar',
    weight: 40,
    summary: 'Konsistensi dan keterlibatan sepanjang semester',
    details:
      'Keaktifan diskusi di kelas, kedisiplinan mengumpulkan draf kasar, dan progres perbaikan dari setiap sesi bimbingan.',
  },
  {
    title: 'Karya Tulis Akhir',
    weight: 40,
    summary: 'Kualitas naskah dan ketepatan metodologi',
    details:
      'Kerapian struktur, orisinalitas ide, kedalaman analisis data, dan kesesuaian dengan kaidah penulisan ilmiah SMA.',
  },
  {
    title: 'Presentasi & Diskusi',
    weight: 20,
    summary: 'Komunikasi ilmiah dan keterbukaan umpan balik',
    details:
      'Kemampuan mengomunikasikan hasil, kejelasan materi presentasi (PPT), dan keterbukaan dalam menerima kritik serta masukan.',
  },
];

export const JOURNALS: JournalItem[] = [
  {
    name: 'Google Scholar',
    url: 'https://scholar.google.co.id/',
    scope: 'Lintas Disiplin · Global & Indonesia',
    description: 'Mesin pencari literatur akademik utama untuk mencari artikel jurnal, skripsi, tesis, dan buku ilmiah.',
  },
  {
    name: 'GARUDA Kemdiktisaintek',
    url: 'https://garuda.kemdiktisaintek.go.id/journal',
    scope: 'Garba Rujukan Digital · Nasional',
    description: 'Portal rujukan digital nasional yang menghimpun ribuan jurnal dan artikel ilmiah terbitan perguruan tinggi Indonesia.',
  },
  {
    name: 'SINTA',
    url: 'https://sinta.kemdiktisaintek.go.id/journals',
    scope: 'Indeks Akreditasi Nasional (S1–S6)',
    description: 'Science and Technology Index untuk mengecek peringkat akreditasi dan reputasi jurnal ilmiah nasional.',
  },
  {
    name: 'e-Journal BRIN',
    url: 'https://ejournal.brin.go.id/',
    scope: 'Riset & Inovasi Nasional',
    description: 'Portal jurnal ilmiah terbuka yang dikelola oleh Badan Riset dan Inovasi Nasional di berbagai rumpun ilmu.',
  },
  {
    name: 'DOAJ',
    url: 'https://doaj.org/',
    scope: 'Open Access · Internasional',
    description: 'Directory of Open Access Journals berisi jurnal peer-reviewed berkualitas yang dapat diakses penuh secara gratis.',
  },
  {
    name: 'ScienceDirect',
    url: 'https://www.sciencedirect.com/',
    scope: 'Sains, Teknologi & Sosial',
    description: 'Basis data jurnal dan buku ilmiah peer-reviewed internasional untuk pendalaman teori mutakhir.',
  },
  {
    name: 'Elsevier',
    url: 'https://www.elsevier.com/',
    scope: 'Penerbit Ilmiah Internasional',
    description: 'Katalog penerbitan ilmiah global yang menyediakan panduan penulisan akademik dan indeks jurnal terkemuka.',
  },
  {
    name: 'Mendeley',
    url: 'https://www.mendeley.com/',
    scope: 'Manajer Referensi & Sitasi APA',
    description: 'Perangkat bantu pengelolaan PDF referensi dan pembuatan kutipan serta daftar pustaka APA Style secara otomatis.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    topic: 'Dasar',
    question: 'Apakah saya harus meneliti topik sains yang rumit?',
    answer:
      'Tidak. Kamu bebas meneliti topik yang dekat dengan minatmu atau keseharianmu. Bisa tentang fenomena sosial di sekolah, kebiasaan bermedia sosial, hobi, ekonomi lokal, atau humaniora. Yang dinilai adalah cara berpikir dan proses penelitiannya, bukan seberapa canggih topiknya.',
  },
  {
    id: 'faq-2',
    topic: 'Metode & Sampel',
    question: 'Apa perbedaan penelitian kualitatif, kuantitatif, dan campuran?',
    answer:
      'Penelitian kuantitatif menggunakan data berupa angka yang dianalisis secara statistik untuk menguji hipotesis, penelitian kualitatif menekankan pemahaman mendalam terhadap suatu fenomena melalui data non-angka (kata-kata, narasi), sedangkan penelitian campuran (mixed methods) menggabungkan kedua pendekatan tersebut dalam satu penelitian.',
  },
  {
    id: 'faq-3',
    topic: 'Dasar',
    question: 'Apa bedanya rumusan masalah dan hipotesis?',
    answer:
      'Rumusan masalah adalah pertanyaan penelitian yang menjadi arah dan batasan penelitian, sedangkan hipotesis adalah jawaban sementara atas rumusan masalah tersebut, yang masih perlu diuji kebenarannya melalui data empiris.',
  },
  {
    id: 'faq-4',
    topic: 'Dasar',
    question: 'Kenapa rumusan masalah harus berbentuk kalimat tanya?',
    answer:
      'Karena rumusan masalah berfungsi memandu proses pengumpulan dan analisis data, sehingga penulisannya dalam bentuk kalimat tanya (apa, mengapa, bagaimana) membuat arah penelitian menjadi lebih jelas dan terarah.',
  },
  {
    id: 'faq-5',
    topic: 'Dasar',
    question: 'Apa itu variabel bebas dan variabel terikat?',
    answer:
      'Variabel bebas (independen) adalah variabel yang memengaruhi atau menjadi sebab perubahan pada variabel lain, sedangkan variabel terikat (dependen) adalah variabel yang dipengaruhi atau menjadi akibat dari variabel bebas tersebut.',
  },
  {
    id: 'faq-6',
    topic: 'Dasar',
    question: 'Kenapa definisi operasional itu penting?',
    answer:
      'Definisi operasional penting karena menjelaskan bagaimana suatu variabel yang bersifat abstrak dapat diukur atau diamati secara konkret di lapangan, sehingga peneliti memiliki panduan yang jelas dalam menyusun instrumen penelitian.',
  },
  {
    id: 'faq-7',
    topic: 'Metode & Sampel',
    question: 'Apa perbedaan populasi dan sampel?',
    answer:
      'Populasi adalah keseluruhan objek atau subjek yang menjadi cakupan penelitian, sedangkan sampel adalah sebagian dari populasi tersebut yang diambil untuk mewakili keseluruhan populasi dalam penelitian.',
  },
  {
    id: 'faq-8',
    topic: 'Metode & Sampel',
    question: 'Kapan harus menggunakan teknik probability sampling dan kapan non-probability sampling?',
    answer:
      'Probability sampling digunakan ketika daftar lengkap populasi tersedia dan peneliti ingin memberi peluang yang sama bagi setiap anggota populasi untuk terpilih, sehingga hasilnya dapat digeneralisasi. Non-probability sampling digunakan ketika populasi sulit diakses seluruhnya atau penelitian memerlukan kriteria responden tertentu, meski hasilnya memiliki keterbatasan generalisasi.',
  },
  {
    id: 'faq-9',
    topic: 'Metode & Sampel',
    question: 'Apa itu teknik pengumpulan data, dan apa saja jenisnya?',
    answer:
      'Teknik pengumpulan data adalah cara-cara yang digunakan peneliti untuk memperoleh data penelitian, meliputi observasi (pengamatan), wawancara, kuesioner/angket, dokumentasi, dan studi literatur.',
  },
  {
    id: 'faq-10',
    topic: 'Metode & Sampel',
    question: 'Apa perbedaan statistik deskriptif dan statistik inferensial?',
    answer:
      'Statistik deskriptif digunakan untuk menggambarkan data yang telah terkumpul sebagaimana adanya tanpa membuat generalisasi, sedangkan statistik inferensial digunakan untuk menguji parameter populasi berdasarkan data sampel dan menarik kesimpulan yang berlaku lebih luas.',
  },
  {
    id: 'faq-11',
    topic: 'Metode & Sampel',
    question: 'Apa itu Model Interaktif Miles dan Huberman?',
    answer:
      'Model ini adalah salah satu model analisis data kualitatif yang terdiri atas tiga tahap: reduksi data (menyederhanakan dan memfokuskan data), penyajian data (menampilkan data dalam bentuk tabel, grafik, atau narasi), dan penarikan kesimpulan/verifikasi.',
  },
  {
    id: 'faq-12',
    topic: 'Penulisan & Sitasi',
    question: 'Apa isi setiap bab dalam laporan penelitian (Bab I–V)?',
    answer:
      'Bab I berisi pendahuluan (latar belakang, rumusan masalah, tujuan); Bab II berisi kajian pustaka/landasan teori dan kerangka berpikir; Bab III berisi metode penelitian; Bab IV berisi hasil penelitian dan pembahasan; Bab V berisi kesimpulan dan saran.',
  },
  {
    id: 'faq-13',
    topic: 'Penulisan & Sitasi',
    question: 'Apa itu kajian pustaka, dan mengapa penting?',
    answer:
      'Kajian pustaka adalah proses menelusuri dan menganalisis teori serta penelitian terdahulu yang relevan dengan topik penelitian. Kajian pustaka penting karena membantu peneliti membangun landasan teori, menghindari duplikasi penelitian, dan menemukan celah penelitian (research gap) yang belum terjawab.',
  },
  {
    id: 'faq-14',
    topic: 'Penulisan & Sitasi',
    question: 'Apa fungsi sitasi (kutipan) dalam karya tulis ilmiah?',
    answer:
      'Sitasi berfungsi menunjukkan sumber ide, data, atau kutipan yang digunakan dalam tulisan, sekaligus menjadi bukti kejujuran akademik penulis dan bentuk penghargaan terhadap karya orang lain, serta melindungi karya tulis dari tuduhan plagiarisme.',
  },
  {
    id: 'faq-15',
    topic: 'Penulisan & Sitasi',
    question: 'Apa itu APA Style, dan kenapa harus digunakan?',
    answer:
      'APA Style adalah format sitasi dan penulisan daftar pustaka yang dikembangkan oleh American Psychological Association, dan menjadi salah satu standar penulisan ilmiah yang paling banyak digunakan di lingkungan akademik, termasuk oleh jurnal-jurnal terakreditasi di Indonesia.',
  },
  {
    id: 'faq-16',
    topic: 'Penulisan & Sitasi',
    question: 'Bagaimana cara menulis kutipan jika saya mengambil kutipan dari sumber kedua (bukan sumber asli)?',
    answer:
      'Sitasi tetap mencantumkan nama penulis asli, diikuti frasa "dikutip dalam" atau "sebagaimana dikutip dalam" nama penulis sumber kedua yang benar-benar dibaca. Pada daftar pustaka, yang dicantumkan hanya sumber kedua tersebut.',
  },
  {
    id: 'faq-17',
    topic: 'Metode & Sampel',
    question: 'Bagaimana cara menentukan ukuran sampel yang tepat?',
    answer:
      'Ukuran sampel dapat ditentukan menggunakan pedoman praktis (misalnya seluruh populasi dijadikan sampel jika kurang dari 100 orang) atau melalui rumus statistik seperti rumus Slovin, tergantung pada karakteristik populasi dan tujuan penelitian.',
  },
  {
    id: 'faq-18',
    topic: 'Dasar',
    question: 'Apa yang dimaksud dengan hipotesis nol (H0) dan hipotesis alternatif (Ha)?',
    answer:
      'Hipotesis nol (H0) menyatakan tidak adanya hubungan atau pengaruh yang signifikan antarvariabel, sedangkan hipotesis alternatif (Ha) menyatakan adanya hubungan atau pengaruh antarvariabel yang diuji.',
  },
];

export const GLOSSARY_CATEGORIES = [
  { code: 'Semua', label: 'Semua Kategori' },
  { code: 'A', label: 'A. Istilah Umum' },
  { code: 'B', label: 'B. Perumusan Masalah' },
  { code: 'C', label: 'C. Kajian Teori' },
  { code: 'D', label: 'D. Variabel & Data' },
  { code: 'E', label: 'E. Pendekatan & Jenis' },
  { code: 'F', label: 'F. Pengumpulan Data' },
  { code: 'G', label: 'G. Kualitas Instrumen' },
  { code: 'H', label: 'H. Analisis Data' },
  { code: 'I', label: 'I. Sistematika KTI' },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // A
  {
    categoryCode: 'A',
    category: 'Istilah Umum Penelitian',
    term: 'Penelitian (Research)',
    definition: 'Proses sistematis untuk mengumpulkan, menganalisis, dan menginterpretasikan data guna menjawab pertanyaan atau memecahkan masalah tertentu.',
  },
  {
    categoryCode: 'A',
    category: 'Istilah Umum Penelitian',
    term: 'Metodologi Penelitian',
    definition: 'Kerangka konseptual dan sistematis yang menjelaskan cara, teknik, dan prosedur yang digunakan dalam melakukan penelitian.',
  },
  {
    categoryCode: 'A',
    category: 'Istilah Umum Penelitian',
    term: 'Metode Penelitian',
    definition: 'Cara atau teknik spesifik yang digunakan untuk mengumpulkan dan menganalisis data (bagian dari metodologi).',
  },
  {
    categoryCode: 'A',
    category: 'Istilah Umum Penelitian',
    term: 'Paradigma Penelitian',
    definition: 'Cara pandang atau kerangka berpikir mendasar yang memengaruhi bagaimana peneliti memahami dan mendekati suatu fenomena (misalnya positivisme, konstruktivisme).',
  },
  {
    categoryCode: 'A',
    category: 'Istilah Umum Penelitian',
    term: 'Fenomena',
    definition: 'Kejadian atau gejala yang dapat diamati dan menjadi objek kajian penelitian.',
  },
  // B
  {
    categoryCode: 'B',
    category: 'Perumusan Masalah',
    term: 'Latar Belakang Masalah',
    definition: 'Uraian yang menjelaskan alasan dan konteks pentingnya suatu masalah untuk diteliti.',
  },
  {
    categoryCode: 'B',
    category: 'Perumusan Masalah',
    term: 'Rumusan Masalah',
    definition: 'Pertanyaan penelitian yang akan dijawab melalui proses penelitian.',
  },
  {
    categoryCode: 'B',
    category: 'Perumusan Masalah',
    term: 'Identifikasi Masalah',
    definition: 'Proses mengenali dan menetapkan berbagai masalah yang muncul dari suatu topik.',
  },
  {
    categoryCode: 'B',
    category: 'Perumusan Masalah',
    term: 'Batasan Masalah',
    definition: 'Penentuan ruang lingkup penelitian agar tidak meluas dari fokus kajian.',
  },
  {
    categoryCode: 'B',
    category: 'Perumusan Masalah',
    term: 'Tujuan Penelitian',
    definition: 'Pernyataan mengenai apa yang ingin dicapai melalui penelitian.',
  },
  {
    categoryCode: 'B',
    category: 'Perumusan Masalah',
    term: 'Manfaat Penelitian',
    definition: 'Kegunaan atau kontribusi hasil penelitian, baik secara teoritis maupun praktis.',
  },
  // C
  {
    categoryCode: 'C',
    category: 'Kajian Teori dan Literatur',
    term: 'Kajian Pustaka (Literature Review)',
    definition: 'Tinjauan terhadap teori, konsep, dan penelitian terdahulu yang relevan dengan topik penelitian.',
  },
  {
    categoryCode: 'C',
    category: 'Kajian Teori dan Literatur',
    term: 'Kerangka Teori (Theoretical Framework)',
    definition: 'Susunan konsep dan teori yang menjadi dasar berpikir dalam penelitian.',
  },
  {
    categoryCode: 'C',
    category: 'Kajian Teori dan Literatur',
    term: 'Kerangka Berpikir (Conceptual Framework)',
    definition: 'Bagan atau uraian yang menggambarkan alur logika hubungan antarvariabel dalam penelitian.',
  },
  {
    categoryCode: 'C',
    category: 'Kajian Teori dan Literatur',
    term: 'Hipotesis',
    definition: 'Dugaan sementara terhadap rumusan masalah yang masih harus diuji kebenarannya.',
  },
  {
    categoryCode: 'C',
    category: 'Kajian Teori dan Literatur',
    term: 'Penelitian Terdahulu (Previous Study)',
    definition: 'Penelitian sejenis yang pernah dilakukan sebelumnya dan digunakan sebagai pembanding atau rujukan.',
  },
  {
    categoryCode: 'C',
    category: 'Kajian Teori dan Literatur',
    term: 'Definisi Operasional',
    definition: 'Penjelasan konkret dan terukur mengenai suatu variabel agar dapat diamati atau diukur dalam penelitian.',
  },
  // D
  {
    categoryCode: 'D',
    category: 'Variabel dan Data',
    term: 'Variabel',
    definition: 'Karakteristik atau atribut yang nilainya dapat berubah-ubah dan menjadi fokus pengamatan dalam penelitian.',
  },
  {
    categoryCode: 'D',
    category: 'Variabel dan Data',
    term: 'Variabel Bebas (Independent Variable)',
    definition: 'Variabel yang memengaruhi atau menjadi penyebab perubahan variabel lain.',
  },
  {
    categoryCode: 'D',
    category: 'Variabel dan Data',
    term: 'Variabel Terikat (Dependent Variable)',
    definition: 'Variabel yang dipengaruhi atau menjadi akibat dari variabel bebas.',
  },
  {
    categoryCode: 'D',
    category: 'Variabel dan Data',
    term: 'Variabel Kontrol',
    definition: 'Variabel yang dikendalikan agar tidak memengaruhi hasil penelitian.',
  },
  {
    categoryCode: 'D',
    category: 'Variabel dan Data',
    term: 'Data Primer',
    definition: 'Data yang diperoleh langsung dari sumber asli/objek penelitian.',
  },
  {
    categoryCode: 'D',
    category: 'Variabel dan Data',
    term: 'Data Sekunder',
    definition: 'Data yang diperoleh secara tidak langsung, misalnya dari dokumen, laporan, atau penelitian orang lain.',
  },
  {
    categoryCode: 'D',
    category: 'Variabel dan Data',
    term: 'Populasi',
    definition: 'Keseluruhan subjek atau objek yang menjadi sasaran penelitian.',
  },
  {
    categoryCode: 'D',
    category: 'Variabel dan Data',
    term: 'Sampel',
    definition: 'Bagian dari populasi yang dipilih untuk mewakili keseluruhan populasi dalam penelitian.',
  },
  {
    categoryCode: 'D',
    category: 'Variabel dan Data',
    term: 'Sampling',
    definition: 'Teknik atau proses pengambilan sampel dari populasi.',
  },
  // E
  {
    categoryCode: 'E',
    category: 'Pendekatan dan Jenis Penelitian',
    term: 'Penelitian Kualitatif',
    definition: 'Penelitian yang menekankan pemahaman mendalam terhadap makna, konteks, dan fenomena sosial secara naratif/deskriptif.',
  },
  {
    categoryCode: 'E',
    category: 'Pendekatan dan Jenis Penelitian',
    term: 'Penelitian Kuantitatif',
    definition: 'Penelitian yang menekankan pengukuran variabel secara numerik dan dianalisis dengan statistik.',
  },
  {
    categoryCode: 'E',
    category: 'Pendekatan dan Jenis Penelitian',
    term: 'Penelitian Campuran (Mixed Method)',
    definition: 'Penelitian yang menggabungkan pendekatan kualitatif dan kuantitatif.',
  },
  {
    categoryCode: 'E',
    category: 'Pendekatan dan Jenis Penelitian',
    term: 'Penelitian Deskriptif',
    definition: 'Penelitian yang bertujuan menggambarkan suatu fenomena secara sistematis tanpa menguji hubungan sebab-akibat.',
  },
  {
    categoryCode: 'E',
    category: 'Pendekatan dan Jenis Penelitian',
    term: 'Penelitian Eksperimen',
    definition: 'Penelitian yang menguji hubungan sebab-akibat dengan memberikan perlakuan (treatment) tertentu pada subjek penelitian.',
  },
  {
    categoryCode: 'E',
    category: 'Pendekatan dan Jenis Penelitian',
    term: 'Penelitian Korelasional',
    definition: 'Penelitian yang bertujuan mengetahui ada tidaknya hubungan antara dua variabel atau lebih.',
  },
  {
    categoryCode: 'E',
    category: 'Pendekatan dan Jenis Penelitian',
    term: 'Studi Kasus (Case Study)',
    definition: 'Penelitian mendalam terhadap satu unit/kasus tertentu secara rinci dan kontekstual.',
  },
  {
    categoryCode: 'E',
    category: 'Pendekatan dan Jenis Penelitian',
    term: 'Penelitian Tindakan (Action Research)',
    definition: 'Penelitian yang bertujuan memperbaiki suatu praktik melalui siklus tindakan dan refleksi.',
  },
  // F
  {
    categoryCode: 'F',
    category: 'Teknik Pengumpulan Data',
    term: 'Observasi',
    definition: 'Teknik pengumpulan data melalui pengamatan langsung terhadap objek penelitian.',
  },
  {
    categoryCode: 'F',
    category: 'Teknik Pengumpulan Data',
    term: 'Wawancara (Interview)',
    definition: 'Teknik pengumpulan data melalui tanya jawab langsung dengan responden atau narasumber.',
  },
  {
    categoryCode: 'F',
    category: 'Teknik Pengumpulan Data',
    term: 'Kuesioner/Angket',
    definition: 'Instrumen pengumpulan data berupa daftar pertanyaan tertulis yang diisi oleh responden.',
  },
  {
    categoryCode: 'F',
    category: 'Teknik Pengumpulan Data',
    term: 'Dokumentasi',
    definition: 'Teknik pengumpulan data melalui pengkajian dokumen, arsip, atau catatan yang relevan.',
  },
  {
    categoryCode: 'F',
    category: 'Teknik Pengumpulan Data',
    term: 'Studi Pustaka',
    definition: 'Pengumpulan data melalui penelusuran buku, jurnal, dan sumber tertulis lainnya.',
  },
  {
    categoryCode: 'F',
    category: 'Teknik Pengumpulan Data',
    term: 'Instrumen Penelitian',
    definition: 'Alat yang digunakan untuk mengumpulkan data, misalnya kuesioner, pedoman wawancara, atau lembar observasi.',
  },
  // G
  {
    categoryCode: 'G',
    category: 'Uji Kualitas Instrumen dan Data',
    term: 'Validitas',
    definition: 'Ukuran ketepatan suatu instrumen dalam mengukur apa yang seharusnya diukur.',
  },
  {
    categoryCode: 'G',
    category: 'Uji Kualitas Instrumen dan Data',
    term: 'Reliabilitas',
    definition: 'Ukuran konsistensi atau keajegan hasil pengukuran suatu instrumen bila digunakan berulang kali.',
  },
  {
    categoryCode: 'G',
    category: 'Uji Kualitas Instrumen dan Data',
    term: 'Uji Normalitas',
    definition: 'Uji statistik untuk mengetahui apakah data berdistribusi normal.',
  },
  {
    categoryCode: 'G',
    category: 'Uji Kualitas Instrumen dan Data',
    term: 'Uji Homogenitas',
    definition: 'Uji statistik untuk mengetahui apakah varians data dari beberapa kelompok bersifat homogen.',
  },
  {
    categoryCode: 'G',
    category: 'Uji Kualitas Instrumen dan Data',
    term: 'Triangulasi',
    definition: 'Teknik pengecekan keabsahan data dengan memanfaatkan sumber, metode, atau teori yang berbeda (umum dalam penelitian kualitatif).',
  },
  // H
  {
    categoryCode: 'H',
    category: 'Analisis Data',
    term: 'Analisis Data',
    definition: 'Proses mengolah, mengorganisasi, dan menginterpretasikan data untuk memperoleh kesimpulan.',
  },
  {
    categoryCode: 'H',
    category: 'Analisis Data',
    term: 'Statistik Deskriptif',
    definition: 'Analisis yang digunakan untuk mendeskripsikan data secara umum, seperti rata-rata, median, dan standar deviasi.',
  },
  {
    categoryCode: 'H',
    category: 'Analisis Data',
    term: 'Statistik Inferensial',
    definition: 'Analisis yang digunakan untuk menarik kesimpulan atau generalisasi dari sampel ke populasi.',
  },
  {
    categoryCode: 'H',
    category: 'Analisis Data',
    term: 'Uji Hipotesis',
    definition: 'Prosedur statistik untuk menguji kebenaran hipotesis penelitian.',
  },
  {
    categoryCode: 'H',
    category: 'Analisis Data',
    term: 'Analisis Regresi',
    definition: 'Analisis statistik untuk mengetahui pengaruh satu atau lebih variabel bebas terhadap variabel terikat.',
  },
  {
    categoryCode: 'H',
    category: 'Analisis Data',
    term: 'Analisis Korelasi',
    definition: 'Analisis statistik untuk mengetahui kekuatan dan arah hubungan antara dua variabel.',
  },
  {
    categoryCode: 'H',
    category: 'Analisis Data',
    term: 'Coding (dalam penelitian kualitatif)',
    definition: 'Proses pemberian kode/label pada data untuk mengidentifikasi tema atau pola tertentu.',
  },
  // I
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Abstrak',
    definition: 'Ringkasan singkat isi keseluruhan karya tulis, mencakup tujuan, metode, dan hasil penelitian.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Kata Pengantar',
    definition: 'Bagian pembuka yang berisi ucapan terima kasih dan penjelasan singkat mengenai karya tulis.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Pendahuluan',
    definition: 'Bab awal yang memuat latar belakang, rumusan masalah, tujuan, dan manfaat penelitian.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Tinjauan Pustaka',
    definition: 'Bab yang memuat teori dan penelitian terdahulu yang mendasari penelitian.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Metodologi/Metode Penelitian',
    definition: 'Bab yang menjelaskan desain, subjek, teknik pengumpulan, dan analisis data penelitian.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Hasil dan Pembahasan',
    definition: 'Bab yang memaparkan temuan penelitian beserta analisis dan interpretasinya.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Kesimpulan dan Saran',
    definition: 'Bab penutup yang merangkum hasil penelitian serta memberikan rekomendasi.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Daftar Pustaka',
    definition: 'Daftar seluruh sumber referensi yang digunakan dalam penulisan karya ilmiah.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Lampiran',
    definition: 'Bagian tambahan yang berisi data pendukung, seperti instrumen penelitian atau dokumentasi.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Sitasi/Kutipan',
    definition: 'Pengambilan pernyataan, data, atau gagasan dari sumber lain dengan mencantumkan sumbernya.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Plagiarisme',
    definition: 'Tindakan menjiplak atau mengambil karya orang lain tanpa mencantumkan sumber secara sah.',
  },
  {
    categoryCode: 'I',
    category: 'Sistematika Karya Tulis Ilmiah',
    term: 'Parafrase',
    definition: 'Teknik menulis ulang suatu gagasan atau kutipan dengan kata-kata sendiri tanpa mengubah makna aslinya.',
  },
];

export const PRACTICE_QUIZ: QuizQuestion[] = [
  {
    id: 'q1',
    moduleRef: 'Bab 02 · Variabel',
    question:
      'Dalam penelitian "Pengaruh Durasi Penggunaan Media Sosial terhadap Kualitas Tidur Murid SMA PJ", manakah yang merupakan variabel terikat (dependen)?',
    options: [
      'Durasi penggunaan media sosial',
      'Kualitas tidur murid SMA PJ',
      'Tingkat kelas murid SMA PJ',
      'Jenis aplikasi media sosial',
    ],
    correctIndex: 1,
    explanation:
      'Variabel terikat adalah variabel yang dipengaruhi atau menjadi akibat dari variabel bebas. Dalam contoh ini, kualitas tidur dipengaruhi oleh durasi penggunaan media sosial.',
  },
  {
    id: 'q2',
    moduleRef: 'Bab 04 · Rumusan Masalah & Hipotesis',
    question:
      'Pernyataan hipotesis yang menyatakan TIDAK adanya hubungan atau pengaruh signifikan antarvariabel disebut…',
    options: [
      'Hipotesis Alternatif (Ha)',
      'Hipotesis Nol (H0)',
      'Definisi Operasional',
      'Batasan Masalah',
    ],
    correctIndex: 1,
    explanation:
      'Hipotesis Nol (H0) menyatakan tidak adanya hubungan atau pengaruh signifikan antarvariabel, sedangkan Hipotesis Alternatif (Ha) menyatakan adanya hubungan atau pengaruh.',
  },
  {
    id: 'q3',
    moduleRef: 'Bab 07 · Analisis Data Kualitatif',
    question:
      'Tiga tahapan utama dalam Model Interaktif Miles dan Huberman untuk menganalisis data kualitatif secara berurutan adalah…',
    options: [
      'Uji normalitas, uji homogenitas, regresi',
      'Reduksi data, penyajian data, penarikan kesimpulan/verifikasi',
      'Observasi, wawancara, kuesioner tertutup',
      'Populasi, sampel acak, generalisasi statistik',
    ],
    correctIndex: 1,
    explanation:
      'Model Interaktif Miles dan Huberman terdiri atas reduksi data (menyederhanakan dan memfokuskan data), penyajian data (tabel/grafik/narasi), serta penarikan kesimpulan/verifikasi.',
  },
  {
    id: 'q4',
    moduleRef: 'Bab 08 · Sitasi APA Style',
    question:
      'Jika kamu mengutip pendapat ahli yang kamu temukan dari buku penulis lain (sumber kedua, bukan sumber asli), apa yang harus ditulis di Daftar Pustaka?',
    options: [
      'Hanya mencantumkan nama penulis asli',
      'Mencantumkan sumber asli dan sumber kedua sekaligus',
      'Hanya mencantumkan sumber kedua yang benar-benar kamu baca',
      'Tidak perlu dicantumkan di daftar pustaka',
    ],
    correctIndex: 2,
    explanation:
      'Pada teks sitasi ditulis "penulis asli (sebagaimana dikutip dalam penulis kedua)", sedangkan pada Daftar Pustaka hanya dicantumkan sumber kedua yang benar-benar kamu baca.',
  },
  {
    id: 'q5',
    moduleRef: 'Bab 06 · Ukuran Sampel',
    question:
      'Menurut pedoman praktis penelitian di kelas Metopen SMA PJ, jika jumlah populasi di kelas atau sekolah kurang dari 100 orang, langkah yang tepat adalah…',
    options: [
      'Hanya mengambil 10% secara acak',
      'Menjadikan seluruh populasi sebagai sampel (total sampling)',
      'Membatalkan penelitian karena populasi terlalu kecil',
      'Mengganti pendekatan menjadi eksperimen murni',
    ],
    correctIndex: 1,
    explanation:
      'Jika ukuran populasi kurang dari 100 orang, pedoman praktis menyarankan seluruh populasi dijadikan sampel agar representatif, atau menggunakan rumus Slovin untuk populasi besar.',
  },
];
