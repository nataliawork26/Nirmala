export type Language = 'id' | 'en';

export type CategoryId =
  | 'consultation'
  | 'legal'
  | 'counseling'
  | 'shelter'
  | 'health'
  | 'children'
  | 'disability';

export const CITIES = [
  'Jakarta',
  'Yogyakarta',
  'Klaten',
  'Solo',
  'Bandung',
  'Surabaya',
  'Medan',
  'Makassar',
] as const;

export type CityName = (typeof CITIES)[number];

export interface LocalizedText {
  id: string;
  en: string;
}

export interface Organization {
  id: string;
  name: LocalizedText;
  category: CategoryId;
  city: CityName;
  description: LocalizedText;
  hours: LocalizedText;
  phone: string;
  whatsapp: string;
  textFriendlyNote: LocalizedText;
}

export interface HelpCategory {
  id: CategoryId;
  title: LocalizedText;
  description: LocalizedText;
}

export interface GuidePoint {
  id: string;
  icon:
    | 'alert'
    | 'shield'
    | 'users'
    | 'door'
    | 'pin'
    | 'message'
    | 'camera'
    | 'heart'
    | 'scale';
  title: LocalizedText;
  detail: LocalizedText;
}

export interface PhaseGuide {
  id: 'before' | 'during' | 'after';
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  points: GuidePoint[];
}

export interface EducationArticle {
  id: string;
  category: LocalizedText;
  readTime: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  paragraphs: {
    id: string[];
    en: string[];
  };
  takeaway: LocalizedText;
}

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: 'consultation',
    title: { id: 'Konsultasi', en: 'Consultation' },
    description: {
      id: 'Asesmen awal rahasia untuk memahami pilihan aman dan langkah terdekat.',
      en: 'Confidential initial assessment to explore safe options and immediate next steps.',
    },
  },
  {
    id: 'legal',
    title: { id: 'Bantuan Hukum', en: 'Legal Aid' },
    description: {
      id: 'Pendampingan pelaporan, surat perlindungan, dan advokasi hak di pengadilan.',
      en: 'Support for formal reporting, protection orders, and legal rights advocacy.',
    },
  },
  {
    id: 'counseling',
    title: { id: 'Konseling', en: 'Counseling' },
    description: {
      id: 'Ruang pemulihan psikologis bersama konselor dan psikolog berperspektif penyintas.',
      en: 'Psychological recovery space with trauma-informed counselors and psychologists.',
    },
  },
  {
    id: 'shelter',
    title: { id: 'Rumah Aman', en: 'Safe House' },
    description: {
      id: 'Tempat tinggal sementara yang terlindungi bagi perempuan dan anak dalam situasi darurat.',
      en: 'Protected temporary shelter for women and children in urgent danger.',
    },
  },
  {
    id: 'health',
    title: { id: 'Kesehatan', en: 'Healthcare' },
    description: {
      id: 'Pemeriksaan medis, visum et repertum, serta layanan kesehatan reproduksi aman.',
      en: 'Medical examinations, forensic documentation, and safe reproductive care.',
    },
  },
  {
    id: 'children',
    title: { id: 'Khusus Anak', en: 'Child Protection' },
    description: {
      id: 'Layanan ramah anak untuk perlindungan, pemulihan trauma, dan hak asuh aman.',
      en: 'Child-friendly protection, trauma healing, and safe custody guidance.',
    },
  },
  {
    id: 'disability',
    title: { id: 'Layanan Disabilitas', en: 'Disability Services' },
    description: {
      id: 'Pendampingan inklusif dengan akses Juru Bahasa Isyarat, teks, dan mobilitas.',
      en: 'Inclusive advocacy with sign language access, text-first lines, and mobility support.',
    },
  },
];

export const ORGANIZATIONS: Organization[] = [
  {
    id: 'sapa-jakarta',
    name: {
      id: 'Pusat Layanan SAPA Terpadu Jakarta',
      en: 'Jakarta Integrated SAPA Support Center',
    },
    category: 'consultation',
    city: 'Jakarta',
    description: {
      id: 'Layanan pengaduan terpadu 24 jam untuk konsultasi awal, rujukan medis, dan koordinasi perlindungan cepat.',
      en: '24-hour integrated helpline for initial consultation, medical referrals, and rapid protection.',
    },
    hours: { id: '24 Jam · Setiap Hari', en: '24 Hours · Daily' },
    phone: '+6221129',
    whatsapp: '628111129129',
    textFriendlyNote: {
      id: 'Tersedia layanan pesan teks WhatsApp bagi penyintas Tuli atau yang tidak dapat berbicara.',
      en: 'Text-based WhatsApp line available for Deaf users or situations requiring silence.',
    },
  },
  {
    id: 'lbh-apik-jakarta',
    name: {
      id: 'Klinik Advokasi Hukum Perempuan Nusantara',
      en: 'Nusantara Women’s Legal Advocacy Clinic',
    },
    category: 'legal',
    city: 'Jakarta',
    description: {
      id: 'Pendampingan hukum gratis untuk kasus KDRT, kekerasan seksual, perlindungan saksi, dan pendampingan BAP.',
      en: 'Pro bono legal aid for domestic violence, sexual violence, witness protection, and police statements.',
    },
    hours: { id: 'Senin–Jumat · 09.00–17.00 WIB', en: 'Mon–Fri · 09:00–17:00 WIB' },
    phone: '+622187791234',
    whatsapp: '6281280004120',
    textFriendlyNote: {
      id: 'Konsultasi dokumen dapat dimulai melalui chat tertulis terlebih dahulu.',
      en: 'Document review and legal intake can start completely via written chat.',
    },
  },
  {
    id: 'rifka-yogyakarta',
    name: {
      id: 'Rumah Pulih Sekar Yogyakarta',
      en: 'Sekar Healing Sanctuary Yogyakarta',
    },
    category: 'counseling',
    city: 'Yogyakarta',
    description: {
      id: 'Konseling psikologis individual, kelompok dukungan sebaya, dan pendampingan pemulihan jangka panjang.',
      en: 'Individual psychological counseling, peer support circles, and long-term trauma recovery.',
    },
    hours: { id: 'Senin–Sabtu · 08.30–16.30 WIB', en: 'Mon–Sat · 08:30–16:30 WIB' },
    phone: '+62274553310',
    whatsapp: '6281578003310',
    textFriendlyNote: {
      id: 'Pendaftaran sesi konseling tatap muka maupun daring dapat diatur lewat pesan teks.',
      en: 'In-person or online counseling appointments can be arranged entirely via text.',
    },
  },
  {
    id: 'suaka-klaten',
    name: {
      id: 'Lembaga Pendampingan Merapi Klaten',
      en: 'Merapi Advocacy & Protection Center Klaten',
    },
    category: 'shelter',
    city: 'Klaten',
    description: {
      id: 'Koordinasi rumah aman darurat, penjemputan aman wilayah Klaten–Prambanan, dan mediasi perlindungan.',
      en: 'Emergency safe house coordination, safe transit across Klaten, and protection support.',
    },
    hours: { id: '24 Jam Siaga Darurat', en: '24/7 Emergency Standby' },
    phone: '+62272321890',
    whatsapp: '6282135008890',
    textFriendlyNote: {
      id: 'Kirim kata kunci lokasi singkat melalui WhatsApp tanpa perlu menelepon.',
      en: 'Send a brief location keyword via WhatsApp without needing to place a voice call.',
    },
  },
  {
    id: 'puspa-solo',
    name: {
      id: 'Pusat Perlindungan Anak & Keluarga Surakarta',
      en: 'Surakarta Child & Family Protection Unit',
    },
    category: 'children',
    city: 'Solo',
    description: {
      id: 'Pendampingan khusus anak dan remaja, terapi bermain pemulihan trauma, serta koordinasi sekolah aman.',
      en: 'Specialized protection for children and teens, play therapy, and safe school coordination.',
    },
    hours: { id: 'Senin–Sabtu · 08.00–17.00 WIB', en: 'Mon–Sat · 08:00–17:00 WIB' },
    phone: '+62271642211',
    whatsapp: '6281329002211',
    textFriendlyNote: {
      id: 'Tim ramah anak merespons pesan tertulis dalam 15 menit pada jam operasional.',
      en: 'Child protection specialists respond to written messages within 15 minutes during hours.',
    },
  },
  {
    id: 'inklusi-bandung',
    name: {
      id: 'Sentra Advokasi Inklusif Pasundan Bandung',
      en: 'Pasundan Inclusive Advocacy Center Bandung',
    },
    category: 'disability',
    city: 'Bandung',
    description: {
      id: 'Layanan pendampingan khusus penyandang disabilitas dengan Juru Bahasa Isyarat (JBI) dan aksesibilitas penuh.',
      en: 'Dedicated support for survivors with disabilities featuring Sign Language interpreters and accessible aid.',
    },
    hours: { id: 'Senin–Sabtu · 08.00–18.00 WIB', en: 'Mon–Sat · 08:00–18:00 WIB' },
    phone: '+62224207788',
    whatsapp: '6281220007788',
    textFriendlyNote: {
      id: 'Prioritas chat teks & panggilan video Juru Bahasa Isyarat (BISINDO) sesuai kebutuhan.',
      en: 'Text-first chat & Sign Language (BISINDO) video support available on request.',
    },
  },
  {
    id: 'medika-surabaya',
    name: {
      id: 'Klinik Krisis & Medis Terpadu Surabaya',
      en: 'Surabaya Integrated Crisis & Medical Clinic',
    },
    category: 'health',
    city: 'Surabaya',
    description: {
      id: 'Layanan medis darurat ramah penyintas, visum et repertum rahasia, pencegahan infeksi, dan pemulihan fisik.',
      en: 'Survivor-centered urgent medical care, confidential forensic reports, and physical recovery.',
    },
    hours: { id: '24 Jam · Unit Krisis Terpadu', en: '24 Hours · Crisis Unit' },
    phone: '+62315501199',
    whatsapp: '6281131001199',
    textFriendlyNote: {
      id: 'Dapat memesan jalur masuk privat melalui WhatsApp sebelum tiba di klinik.',
      en: 'Private entrance coordination available via WhatsApp prior to clinic arrival.',
    },
  },
  {
    id: 'suaka-medan',
    name: {
      id: 'Rumah Teduh Deli Medan',
      en: 'Teduh Deli Sanctuary Medan',
    },
    category: 'shelter',
    city: 'Medan',
    description: {
      id: 'Rumah aman rahasia, bantuan logistik darurat, serta pendampingan hukum dan pemulihan sosial di Sumatera Utara.',
      en: 'Confidential safe shelter, emergency essentials, and legal/social recovery across North Sumatra.',
    },
    hours: { id: '24 Jam · Hotline & Rumah Aman', en: '24 Hours · Hotline & Shelter' },
    phone: '+62614567890',
    whatsapp: '6281161007890',
    textFriendlyNote: {
      id: 'Alamat rumah aman dirahasiakan dan hanya dibagikan setelah verifikasi aman lewat chat.',
      en: 'Shelter address stays private and is shared only after safe verification via chat.',
    },
  },
  {
    id: 'advokasi-makassar',
    name: {
      id: 'Lembaga Pendampingan Anging Mammiri Makassar',
      en: 'Anging Mammiri Support Center Makassar',
    },
    category: 'legal',
    city: 'Makassar',
    description: {
      id: 'Konsultasi hukum, pendampingan kepolisian dan pengadilan, serta jejaring rujukan medis Sulawesi Selatan.',
      en: 'Legal consultation, police and court accompaniment, and medical referral network in South Sulawesi.',
    },
    hours: { id: 'Senin–Sabtu · 08.00–17.00 WITA', en: 'Mon–Sat · 08:00–17:00 WITA' },
    phone: '+62411876543',
    whatsapp: '6281241006543',
    textFriendlyNote: {
      id: 'Mendukung pesan singkat terenkripsi dan penjadwalan pertemuan di lokasi netral.',
      en: 'Supports written chat intake and scheduling meetings at safe neutral locations.',
    },
  },
  {
    id: 'konseling-bandung',
    name: {
      id: 'Ruang Puan Konseling & Konsultasi Bandung',
      en: 'Ruang Puan Counseling & Consultation Bandung',
    },
    category: 'counseling',
    city: 'Bandung',
    description: {
      id: 'Konseling trauma berbasis feminis, asesmen risiko keselamatan pribadi, dan kelompok dukungan aman.',
      en: 'Trauma-informed counseling, personal safety risk planning, and confidential peer groups.',
    },
    hours: { id: 'Senin–Sabtu · 09.00–19.00 WIB', en: 'Mon–Sat · 09:00–19:00 WIB' },
    phone: '+62227319900',
    whatsapp: '6281720009900',
    textFriendlyNote: {
      id: 'Bisa berkomunikasi sepenuhnya lewat pesan teks tanpa wajib panggilan suara.',
      en: 'Full text-only counseling intake available with no voice call required.',
    },
  },
];

export const THREE_PHASE_GUIDE: PhaseGuide[] = [
  {
    id: 'before',
    number: '01',
    title: {
      id: 'Sebelum Kejadian',
      en: 'Before an Incident',
    },
    subtitle: {
      id: 'Pencegahan & Kesiapsiagaan',
      en: 'Prevention & Preparedness',
    },
    summary: {
      id: 'Mengenali pola bahaya sejak dini dan menyiapkan langkah perlindungan sebelum situasi memburuk.',
      en: 'Recognize warning patterns early and prepare practical protection steps before danger escalates.',
    },
    points: [
      {
        id: 'b1',
        icon: 'alert',
        title: {
          id: 'Kenali Tanda Bahaya (Red Flags)',
          en: 'Recognize Early Red Flags',
        },
        detail: {
          id: 'Waspadai kontrol berlebihan atas ponsel dan keuangan, pengasingan dari keluarga/teman, intimidasi emosional, atau ancaman fisik.',
          en: 'Watch for strict control over phones or money, isolation from family/friends, emotional intimidation, or physical threats.',
        },
      },
      {
        id: 'b2',
        icon: 'shield',
        title: {
          id: 'Siapkan Rencana Keamanan & Tas Darurat',
          en: 'Prepare a Safety Plan & Go-Bag',
        },
        detail: {
          id: 'Simpan salinan KTP/KK, uang tunai secukupnya, obat rutin, dan kunci cadangan di tempat aman atau titipkan pada orang tepercaya.',
          en: 'Keep copies of ID documents, emergency cash, essential medication, and spare keys in a safe spot or with a trusted person.',
        },
      },
      {
        id: 'b3',
        icon: 'users',
        title: {
          id: 'Simpan Kontak Darurat Tepercaya',
          en: 'Save Trusted Emergency Contacts',
        },
        detail: {
          id: 'Catat nomor orang tepercaya atau lembaga pendamping dengan nama samaran wajar di ponsel, dan sepakati kode kata rahasia untuk minta tolong.',
          en: 'Store trusted contacts or helplines under ordinary names in your phone, and agree on a discreet code word for urgent help.',
        },
      },
    ],
  },
  {
    id: 'during',
    number: '02',
    title: {
      id: 'Saat Kejadian',
      en: 'During an Incident',
    },
    subtitle: {
      id: 'Langkah Darurat',
      en: 'Emergency Steps',
    },
    summary: {
      id: 'Utamakan keselamatan nyawa dan fisik di atas segalanya, jauhi area berisiko, dan hubungi bantuan dengan aman.',
      en: 'Prioritize immediate physical safety above all else, move toward safe exits, and seek help without escalating danger.',
    },
    points: [
      {
        id: 'd1',
        icon: 'door',
        title: {
          id: 'Utamakan Keselamatan Fisik & Jauhi Benda Tajam',
          en: 'Prioritize Physical Safety & Exit Access',
        },
        detail: {
          id: 'Hindari ruangan sempit tanpa pintu keluar atau dapur. Arahkan posisi tubuh mendekati pintu utama atau jendela yang dapat dibuka.',
          en: 'Avoid trapped rooms or kitchens with sharp objects. Position yourself near an unlocked exit door or accessible window.',
        },
      },
      {
        id: 'd2',
        icon: 'pin',
        title: {
          id: 'Cari Tempat Aman Terdekat',
          en: 'Move to the Nearest Safe Space',
        },
        detail: {
          id: 'Segera menuju rumah tetangga tepercaya, pos keamanan, minimarket 24 jam, klinik, atau kantor polisi terdekat yang ramai dan terang.',
          en: 'Head immediately to a trusted neighbor, security post, 24-hour store, clinic, or well-lit public space.',
        },
      },
      {
        id: 'd3',
        icon: 'message',
        title: {
          id: 'Hubungi Bantuan Tanpa Memicu Bahaya',
          en: 'Contact Help Quietly Without Escalation',
        },
        detail: {
          id: 'Jika bersuara berisiko memicu amarah pelaku, matikan suara notifikasi ponsel dan kirim pesan singkat atau lokasi langsung melalui WhatsApp/SMS.',
          en: 'If speaking aloud risks escalation, mute phone notifications and send a short pre-written text or live location via WhatsApp/SMS.',
        },
      },
    ],
  },
  {
    id: 'after',
    number: '03',
    title: {
      id: 'Setelah Kejadian',
      en: 'After an Incident',
    },
    subtitle: {
      id: 'Pemulihan & Advokasi',
      en: 'Recovery & Advocacy',
    },
    summary: {
      id: 'Kamu berhak atas pemulihan fisik, ketenangan batin, dan perlindungan hukum tanpa pernah disalahkan.',
      en: 'You deserve medical care, emotional healing, and legal protection without blame or judgment.',
    },
    points: [
      {
        id: 'a1',
        icon: 'camera',
        title: {
          id: 'Amankan Bukti Secara Aman',
          en: 'Preserve Evidence Safely',
        },
        detail: {
          id: 'Dokumentasikan luka, pesan ancaman, dan kronologi singkat beserta tanggal. Simpan di folder cloud pribadi atau kirim ke email/teman tepercaya.',
          en: 'Photograph injuries, save threatening messages, and note dates. Store copies in a private cloud folder or with a trusted confidant.',
        },
      },
      {
        id: 'a2',
        icon: 'heart',
        title: {
          id: 'Akses Layanan Medis & Konseling Psikologis',
          en: 'Seek Medical Care & Counseling',
        },
        detail: {
          id: 'Segera periksakan kondisi fisik ke puskesmas/RS ramah penyintas (termasuk visum bila diperlukan) dan jadwalkan konseling pemulihan trauma.',
          en: 'Visit a clinic or hospital for physical care and optional forensic documentation, and connect with trauma-informed counseling.',
        },
      },
      {
        id: 'a3',
        icon: 'scale',
        title: {
          id: 'Dapatkan Pendampingan Hukum & Rumah Aman',
          en: 'Access Legal Advocacy & Safe Shelter',
        },
        detail: {
          id: 'Hubungi lembaga bantuan hukum atau rumah aman di direktori Nirmala untuk mendapatkan perlindungan sementara dan pendampingan resmi.',
          en: 'Reach out to legal aid clinics or safe houses in the Nirmala directory for temporary shelter and legal accompaniment.',
        },
      },
    ],
  },
];

export const EDUCATION_ARTICLES: EducationArticle[] = [
  {
    id: 'emotional-control',
    category: { id: 'Pemahaman Dasar', en: 'Core Awareness' },
    readTime: { id: '3 menit baca', en: '3 min read' },
    title: {
      id: 'Mengenali Pola Kekerasan Emosional dan Kontrol',
      en: 'Recognizing Patterns of Emotional Abuse and Control',
    },
    excerpt: {
      id: 'Kekerasan tidak selalu meninggalkan luka fisik. Kenali bagaimana manipulasi, rasa bersalah, dan isolasi bekerja perlahan.',
      en: 'Harm does not always leave visible bruises. Learn how manipulation, guilt, and isolation operate gradually.',
    },
    paragraphs: {
      id: [
        'Kekerasan emosional sering dimulai dengan hal yang tampak seperti perhatian berlebihan—misalnya meminta kata sandi ponsel atas nama rasa sayang, atau melarang bertemu sahabat demi alasan keamanan.',
        'Seiring waktu, pelaku dapat memutarbalikkan fakta (gaslighting) hingga penyintas meragukan ingatan dan perasaannya sendiri. Kamu tidak berlebihan jika merasa tertekan, takut, atau selalu berjalan di atas kulit telur.',
        'Langkah pertama pemulihan adalah menamai apa yang terjadi secara jujur dan berbicara dengan pendamping terlatih yang mendengarkan tanpa menghakimi.',
      ],
      en: [
        'Emotional control often begins disguised as intense care—such as demanding phone passwords as proof of love, or discouraging visits with close friends and family.',
        'Over time, manipulation and gaslighting can make survivors doubt their own memories and feelings. Feeling anxious or constantly walking on eggshells is a real signal worth listening to.',
        'A powerful first step is naming the pattern honestly and speaking with a trained counselor who listens without judgment.',
      ],
    },
    takeaway: {
      id: 'Perasaan tidak aman adalah alasan yang cukup sah untuk mencari pendampingan.',
      en: 'Feeling unsafe is reason enough to seek support.',
    },
  },
  {
    id: 'digital-safety',
    category: { id: 'Keamanan Digital', en: 'Digital Safety' },
    readTime: { id: '4 menit baca', en: '4 min read' },
    title: {
      id: 'Menjaga Jejak Digital & Rencana Keamanan Pribadi',
      en: 'Protecting Your Digital Footprint & Personal Safety Plan',
    },
    excerpt: {
      id: 'Langkah praktis menjaga privasi peramban, memeriksa berbagi lokasi, dan menggunakan mode penyamaran saat mencari bantuan.',
      en: 'Practical steps to protect browser history, check location sharing, and use decoy modes when seeking help.',
    },
    paragraphs: {
      id: [
        'Saat mencari informasi bantuan dari perangkat pribadi atau bersama, selalu gunakan jendela penyamaran (Incognito/Private) atau aktifkan tombol Mode Resep di pojok kanan atas Nirmala jika seseorang mendekat.',
        'Periksa pengaturan berbagi lokasi di peta, aplikasi pesan, maupun akun cloud yang mungkin terhubung pada perangkat lain.',
        'Nirmala tidak menyimpan riwayat pencarian, lokasi, atau data pribadimu di server mana pun sehingga penelusuran tetap berada sepenuhnya di kendalimu.',
      ],
      en: [
        'When searching for support on a shared or monitored device, use private browsing windows and keep the Recipe Mode toggle ready in the top-right corner of Nirmala.',
        'Regularly review location-sharing permissions on maps, messaging apps, and shared cloud accounts.',
        'Nirmala never stores your search queries, city selections, or personal details on any server, keeping your browsing completely under your control.',
      ],
    },
    takeaway: {
      id: 'Tekan tombol Esc dua kali kapan saja untuk langsung berpindah ke halaman resep.',
      en: 'Press the Esc key twice anytime to instantly switch to the recipe page.',
    },
  },
  {
    id: 'survivor-rights',
    category: { id: 'Hak Penyintas', en: 'Survivor Rights' },
    readTime: { id: '4 menit baca', en: '4 min read' },
    title: {
      id: 'Hak Penyintas atas Layanan Kesehatan dan Bantuan Hukum',
      en: 'Survivor Rights to Healthcare and Legal Advocacy',
    },
    excerpt: {
      id: 'Mengetahui hak atas kerahasiaan medis, pendampingan hukum bebas biaya, serta aksesibilitas setara bagi penyandang disabilitas.',
      en: 'Understanding rights to medical confidentiality, free legal accompaniment, and equal accessibility for survivors with disabilities.',
    },
    paragraphs: {
      id: [
        'Setiap penyintas berhak memperoleh layanan kesehatan yang aman, bermartabat, dan terjaga kerahasiaannya tanpa wajib membuat laporan polisi terlebih dahulu apabila belum siap.',
        'Berdasarkan UU Tindak Pidana Kekerasan Seksual (UU TPKS) dan UU PKDRT, penyintas berhak atas pendampingan hukum, layanan pemulihan psikologis, serta perlindungan identitas selama proses hukum.',
        'Penyintas penyandang disabilitas juga berhak meminta akomodasi yang layak, termasuk Juru Bahasa Isyarat, materi informasi ramah baca, dan pendamping tepercaya.',
      ],
      en: [
        'Every survivor has the right to safe, dignified, confidential healthcare without being forced to file a police report before they feel ready.',
        'Under Indonesian survivor-protection laws (including UU TPKS and UU PKDRT), survivors are entitled to legal accompaniment, psychological recovery services, and identity protection.',
        'Survivors with disabilities also have the right to reasonable accommodations, including Sign Language interpreters and accessible communication formats.',
      ],
    },
    takeaway: {
      id: 'Keputusan melapor atau memulihkan diri sepenuhnya berada di tanganmu sesuai kesiapan.',
      en: 'The choice of when and how to seek medical or legal steps belongs to you.',
    },
  },
];

export const REPORT_WHATSAPP_NUMBER = '628111129129'; // Ganti nomor WhatsApp tujuan lembaga/pendamping di sini (format kode negara tanpa +, contoh: 62812...)

export const INCIDENT_CATEGORIES = [
  {
    id: 'physical',
    label: { id: 'Kekerasan Fisik', en: 'Physical Violence' },
  },
  {
    id: 'sexual',
    label: { id: 'Kekerasan Seksual', en: 'Sexual Violence' },
  },
  {
    id: 'psychological',
    label: { id: 'Kekerasan Psikis / Verbal', en: 'Psychological / Verbal Abuse' },
  },
  {
    id: 'online',
    label: {
      id: 'Kekerasan Berbasis Gender Online (KBGO)',
      en: 'Online Gender-Based Violence (OGBV)',
    },
  },
  {
    id: 'neglect',
    label: { id: 'Penelantaran', en: 'Neglect' },
  },
  {
    id: 'other',
    label: { id: 'Lainnya', en: 'Other' },
  },
] as const;

export const NEEDED_ASSISTANCE_OPTIONS = [
  { id: 'counseling', label: { id: 'Konseling', en: 'Counseling' } },
  { id: 'legal', label: { id: 'Bantuan Hukum', en: 'Legal Aid' } },
  { id: 'shelter', label: { id: 'Rumah Aman', en: 'Safe House' } },
  { id: 'medical', label: { id: 'Layanan Medis', en: 'Medical Services' } },
  {
    id: 'disability',
    label: { id: 'Pendampingan Disabilitas', en: 'Disability Support' },
  },
] as const;

export const SAFE_CONTACT_OPTIONS = [
  { id: 'whatsapp', label: { id: 'WhatsApp', en: 'WhatsApp' } },
  { id: 'email', label: { id: 'Email', en: 'Email' } },
  {
    id: 'save_only',
    label: {
      id: 'Saya hanya ingin menyimpan ringkasan laporan saja',
      en: 'I only want to save the report summary for myself',
    },
  },
] as const;

export const UI_COPY = {
  id: {
    skipToContent: 'Lompat ke Konten Utama',
    brand: 'Nirmala',
    tagline: 'Suaka, Pendampingan, dan Advokasi',
    nav: {
      directory: 'Direktori',
      guide: 'Panduan',
      helpCenter: 'Pusat Bantuan',
      report: 'Lapor',
      education: 'Edukasi',
    },
    privacyNotice: 'Kerahasiaan terjamin: kami tidak menyimpan data Anda.',
    recipeModeBtn: 'Mode Resep',
    recipeModeShort: 'Resep',
    recipeModeAria: 'Aktifkan Mode Resep untuk menyamarkan halaman menjadi blog resep masakan',
    quickExitBtn: 'Keluar Cepat',
    quickExitShort: 'Keluar',
    quickExitAria: 'Keluar Cepat dan langsung buka Google',
    accessibilityToggle: 'Aksesibilitas',
    accessibilityTitle: 'Panel Aksesibilitas Inklusif',
    accessibilitySubtitle:
      'Sesuaikan tampilan, suara pembaca layar, dan mode baca nyaman sesuai kebutuhanmu.',
    ttsControls: {
      heading: 'Pembaca Suara (Text-to-Speech)',
      playPage: 'Bacakan Halaman',
      pause: 'Jeda',
      resume: 'Lanjutkan',
      stop: 'Berhenti',
      speedLabel: 'Kecepatan Suara',
      speedSlow: 'Lambat',
      speedNormal: 'Normal',
      statusIdle: 'Siap membacakan informasi halaman dalam Bahasa Indonesia.',
      statusSpeaking: 'Sedang membacakan:',
      statusPaused: 'Pembacaan dijeda:',
      unsupported: 'Browser ini belum mendukung fitur pembaca suara otomatis.',
      readCardAria: 'Bacakan informasi kartu ini',
    },
    visualCognitiveControls: {
      largerText: 'Perbesar Teks',
      highContrast: 'Kontras Tinggi',
      dyslexiaMode: 'Mode Baca Nyaman',
      reduceMotion: 'Kurangi Animasi',
    },
    hero: {
      kicker: 'Ruang aman, inklusif, dan bebas penghakiman',
      headline: 'Butuh Bantuan? Kamu Tidak Sendiri',
      subheadline:
        'Temukan lembaga pendamping tepercaya di kotamu, pahami langkah penyelamatan tiga fase, dan hubungi layanan dukungan melalui pesan teks atau telepon secara rahasia.',
      heroImgAlt: 'Sudut ruangan tenang dengan cahaya pagi lembut, tirai linen krem, dan bunga kering merah muda pucat',
      categoryLabel: 'Kategori Layanan',
      allCategories: 'Semua Kategori',
      cityLabel: 'Kota',
      allCities: 'Semua Kota',
      searchBtn: 'Cari Layanan',
      resetBtn: 'Atur Ulang',
    },
    directory: {
      heading: 'Direktori Lembaga Pendamping',
      subheading:
        'Seluruh lembaga mendukung kontak berbasis pesan teks (WhatsApp/Chat) bagi penyintas Tuli maupun kondisi yang tidak memungkinkan berbicara.',
      resultsCount: 'layanan ditemukan',
      activeFilterLabel: 'Filter aktif:',
      emptyTitle: 'Belum ada layanan untuk kombinasi kota dan kategori ini',
      emptyDesc:
        'Kamu tetap dapat menghubungi layanan nasional 24 jam atau menampilkan seluruh lembaga di kota terdekat.',
      showAllBtn: 'Tampilkan Semua Layanan',
      callBtn: 'Telepon',
      whatsappBtn: 'WhatsApp / Chat',
      textBadge: 'Ramah Pesan Teks',
    },
    guide: {
      heading: 'Panduan Penanganan Tiga Fase',
      subheading:
        'Langkah praktis dan mudah diikuti untuk menjaga keselamatan diri sebelum, saat, dan setelah menghadapi situasi berisiko.',
      readPhaseBtn: 'Bacakan Fase Ini',
      emergencyBoxTitle: 'Akses Darurat Cepat',
      emergencyBoxDesc: 'Hubungi layanan darurat resmi atau salin pesan teks siap kirim jika tidak bisa bersuara.',
      sapaCall: 'Hubungi SAPA 129',
      nationalEmergency: 'Darurat Nasional 112',
      copyEmergencyMsg: 'Salin Pesan Darurat Teks',
      copiedEmergencyMsg: 'Pesan darurat disalin',
      emergencyTemplate:
        'Halo, saya sedang dalam situasi tidak aman dan butuh bantuan segera. Mohon hubungi saya kembali lewat pesan teks saja.',
    },
    helpCenter: {
      heading: 'Pusat Bantuan Berdasarkan Kebutuhan',
      subheading:
        'Pilih salah satu dari tujuh kategori layanan di bawah ini untuk langsung menyaring daftar lembaga di atas.',
      selectHint: 'Klik untuk saring direktori',
    },
    howItWorks: {
      heading: 'Cara Kerja Nirmala',
      subheading: 'Tiga langkah tenang menuju pendampingan yang aman dan rahasia.',
      steps: [
        {
          num: '01',
          title: 'Pilih Kebutuhan & Kota',
          desc: 'Saring kategori bantuan dan kota terdekatmu. Tidak perlu membuat akun atau mengisi formulir data pribadi.',
        },
        {
          num: '02',
          title: 'Hubungi via Teks atau Telepon',
          desc: 'Pilih komunikasi tertulis melalui WhatsApp/Chat yang ramah disabilitas rungu dan situasi senyap, atau hubungi langsung.',
        },
        {
          num: '03',
          title: 'Dapatkan Pendampingan Rahasia',
          desc: 'Konselor dan advokat tepercaya akan mendampingimu menyusun langkah aman sesuai kesiapanmu.',
        },
      ],
    },
    education: {
      heading: 'Edukasi Singkat & Hak Penyintas',
      subheading: 'Bacaan ringkas yang dapat dibuka dalam jendela baca nyaman atau didengarkan dengan suara.',
      readMoreBtn: 'Baca Artikel',
      closeModalBtn: 'Tutup Jendela',
      readArticleBtn: 'Bacakan Artikel',
      keyTakeawayLabel: 'Poin Utama',
      articleImgAlt: 'Dua orang duduk tenang di dekat jendela bercahaya hangat sambil memegang cangkir teh',
    },
    chatModal: {
      title: 'Kirim Pesan Aman (WhatsApp / Teks)',
      subtitle:
        'Kamu tidak perlu menjelaskan semuanya sekaligus. Gunakan contoh pesan singkat di bawah ini atau ubah sesuai kondisimu.',
      messageLabel: 'Pesan Siap Kirim',
      copyBtn: 'Salin Teks',
      copiedBtn: 'Tersalin ke Papan Klip',
      openWhatsappBtn: 'Buka WhatsApp Web / Aplikasi',
      closeBtn: 'Tutup',
      defaultTemplate:
        'Halo, saya membutuhkan konsultasi awal yang rahasia. Saat ini saya lebih nyaman berkomunikasi melalui pesan teks.',
    },
    footer: {
      statement:
        'Nirmala — Suaka, Pendampingan, dan Advokasi. Dibuat untuk akses informasi keselamatan yang aman, inklusif, dan bebas pelacakan.',
      shortcutHint: 'Pintasan keamanan: tekan tombol Esc dua kali untuk langsung mengaktifkan Mode Resep.',
    },
    welcome: {
      title: 'Selamat Datang di Nirmala',
      message:
        'Kamu aman di sini. Ruang ini hadir untuk mendengarkan, mendampingi, dan membantumu mencari perlindungan—tanpa menyimpan data atau riwayatmu.',
      listenBtn: 'Dengarkan Pesan Ini',
      stopListenBtn: 'Hentikan Suara',
      enterBtn: 'Masuk ke Nirmala',
      recipeLink: 'Buka Mode Resep',
      quickExitLink: 'Keluar Cepat',
      dialogAria: 'Selamat Datang di Nirmala',
    },
    reportForm: {
      heading: 'Formulir Pelaporan Kronologi & Permintaan Bantuan',
      privacyNote:
        'Kamu boleh mengisi secara anonim (tanpa nama asli). Data tidak disimpan otomatis di website ini.',
      readGuideBtn: 'Bacakan Petunjuk Formulir',
      quickDisguiseBtn: 'Mode Resep',
      quickDisguiseAria: 'Aktifkan Mode Resep segera untuk menyamarkan layar saat menulis',
      nameLabel: 'Nama / Inisial (opsional)',
      nameHint: 'Boleh dikosongkan atau diisi inisial saja, misalnya "M" atau "Anonim".',
      namePlaceholder: 'Contoh: S. / Boleh dikosongkan',
      categoryLabel: 'Kategori Kejadian',
      timeLocationLabel: 'Perkiraan Waktu & Lokasi Kejadian (kota / tempat)',
      timeLocationPlaceholder: 'Contoh: Sekitar 2 hari lalu, di rumah / Yogyakarta',
      chronologyLabel: 'Ceritakan Kronologi Kejadian',
      chronologyHint:
        'Tuliskan sesuai kenyamananmu. Tidak harus sempurna sekaligus—kamu juga bisa menekan tombol mikrofon untuk bercerita dengan suara.',
      chronologyPlaceholder:
        'Ceritakan apa yang terjadi, sejak kapan berlangsung, atau hal mendesak yang sedang kamu hadapi...',
      voiceStartBtn: 'Rekam Suara jadi Teks',
      voiceStopBtn: 'Hentikan Rekam Suara',
      voiceListening: 'Sedang mendengarkan suara Anda (Bahasa Indonesia)... Silakan berbicara perlahan.',
      voiceStopped: 'Perekaman suara selesai dan teks ditambahkan.',
      voiceUnsupported:
        'Browser ini belum mendukung fitur Rekam Suara jadi Teks. Kamu tetap dapat mengetik secara langsung.',
      voiceError:
        'Mikrofon tidak dapat diakses atau izin ditolak. Pastikan izin mikrofon aktif atau lanjutkan mengetik.',
      assistanceLabel: 'Bantuan yang Dibutuhkan Saat Ini (boleh pilih lebih dari satu)',
      safeContactLabel: 'Cara Aman Menghubungi Kembali',
      safeContactDetailWhatsapp: 'Nomor WhatsApp Aman (opsional)',
      safeContactDetailEmail: 'Alamat Email Aman (opsional)',
      safeContactPlaceholderWhatsapp: 'Contoh: 0812xxxxxxxx (pastikan perangkat aman)',
      safeContactPlaceholderEmail: 'Contoh: nama@email.com',
      sendWhatsappBtn: 'Kirim Laporan via WhatsApp',
      copyBtn: 'Salin Teks Kronologi',
      copiedInline: 'Teks kronologi disalin',
      downloadBtn: 'Unduh Ringkasan (.txt)',
      emptyWarning:
        'Silakan isi sedikit kronologi kejadian atau pilih bantuan yang dibutuhkan terlebih dahulu sebelum mengirim atau menyimpan.',
      reportDocTitle: 'RINGKASAN LAPORAN KRONOLOGI — NIRMALA',
      anonymousValue: 'Anonim (tanpa nama)',
      notFilledValue: 'Belum diisi',
      filePrefix: 'ringkasan-laporan-nirmala',
    },
    reportConfirmation: {
      title: 'Langkahmu Sangat Berarti — Laporanmu Siap',
      bodyWhatsapp:
        'Ringkasan kronologimu telah disiapkan untuk dikirim melalui WhatsApp. Nirmala tidak menyimpan satu pun informasi yang kamu ketik di perangkat maupun server kami.',
      bodyCopy:
        'Teks kronologimu sudah disalin ke papan klip (clipboard). Kamu dapat menempelkannya ke chat resmi lembaga bantuan yang kamu percaya. Website ini tidak menyimpan datamu.',
      bodyDownload:
        'Berkas ringkasan (.txt) telah diunduh ke perangkatmu. Simpan di tempat aman atau kirimkan kepada pendamping tepercaya. Website ini tidak menyimpan datamu.',
      historyReminderTitle: 'Menggunakan perangkat bersama?',
      historyReminderDesc:
        'Untuk keamanan ekstra setelah selesai, bersihkan formulir ini dan hapus riwayat browser (Chrome/Safari/Edge: tekan Ctrl+H atau menu Riwayat > Hapus Data Penjelajahan) serta kosongkan berkas unduhan bila perlu.',
      showStepsBtn: 'Lihat Cara Hapus Riwayat Browser',
      hideStepsBtn: 'Tutup Panduan Hapus Riwayat',
      browserSteps: [
        'Di komputer (Chrome / Edge / Firefox): tekan Ctrl + Shift + Delete (atau Cmd + Shift + Delete di Mac), pilih Riwayat Penjelajahan, lalu Hapus.',
        'Di HP (Chrome / Safari): buka menu Riwayat / History, pilih Hapus Data Penjelajahan untuk jam terakhir.',
        'Jika mengunduh file .txt, pindahkan ke folder aman atau hapus dari daftar Unduhan setelah dikirim.',
      ],
      clearFormBtn: 'Bersihkan Isi Formulir Sekarang',
      clearedNotice: 'Isi formulir telah dibersihkan dari layar.',
      recipeModeBtn: 'Beralih ke Mode Resep',
      closeBtn: 'Tutup Pesan Ini',
    },
    recipe: {
      docTitle: 'Resep Masakan Rumahan Praktis',
      blogName: 'Dapur Sederhana',
      blogNav: ['Beranda Resep', 'Menu Harian', 'Lauk Praktis', 'Tips Dapur'],
      categoryLabel: 'Lauk Keluarga · Masakan Nusantara',
      title: 'Resep Ayam Kecap & Tumis Buncis Praktis untuk Makan Malam',
      authorLine: 'Oleh Ratna Sari · Diperbarui minggu ini',
      imgAlt: 'Sepiring ayam kecap hangat dan tumis buncis bawang putih di atas meja kayu dapur bersama nasi putih',
      stats: [
        { label: 'Waktu Persiapan', value: '15 menit' },
        { label: 'Waktu Memasak', value: '25 menit' },
        { label: 'Porsi', value: '4 porsi' },
      ],
      intro:
        'Kombinasi ayam kecap manis yang empuk dengan tumis buncis bawang putih renyah selalu menjadi menu andalan keluarga di hari sibuk. Bahan-bahannya mudah ditemukan di pasar atau warung terdekat, dan seluruh prosesnya hanya memakan waktu sekitar 40 menit.',
      ingredientsTitle: 'Bahan-Bahan yang Dibutuhkan',
      ingredientsNote: 'Centang bahan yang sudah disiapkan:',
      ingredients: [
        '500 gram paha atau dada ayam, potong 8 bagian',
        '200 gram buncis segar, siangi dan potong serong',
        '4 siung bawang putih, memarkan lalu cincang halus',
        '5 butir bawang merah, iris tipis',
        '4 sdm kecap manis berkualitas',
        '1 sdm saus tiram dan 1/2 sdt merica bubuk',
        '1 buah tomat merah, potong dadu besar',
        '200 ml air matang, garam, dan gula secukupnya',
      ],
      stepsTitle: 'Langkah Memasak Praktis',
      steps: [
        'Lumuri potongan ayam dengan sedikit garam dan air jeruk nipis, diamkan 10 menit lalu goreng setengah matang agar bumbu lebih meresap.',
        'Tumis irisan bawang merah dan sebagian bawang putih hingga harum keemasan, lalu masukkan ayam, kecap manis, saus tiram, merica, dan air.',
        'Masak dengan api kecil sambil ditutup hingga kuah menyusut mengental dan ayam empuk, masukkan potongan tomat sesaat sebelum diangkat.',
        'Di wajan bersih, tumis sisa bawang putih hingga wangi, masukkan potongan buncis dengan sejumput garam, aduk cepat 3 menit agar tetap hijau renyah.',
      ],
      tipTitle: 'Catatan Dapur',
      tipText:
        'Tambahkan satu batang daun bawang atau taburan bawang goreng sebelum disajikan bersama nasi hangat.',
      returnBtn: 'Kembali ke tampilan sebelumnya',
      returnHint: 'Atau klik ganda judul resep di atas bila situasi sudah aman.',
    },
  },
  en: {
    skipToContent: 'Skip to Main Content',
    brand: 'Nirmala',
    tagline: 'Sanctuary, Support, and Advocacy',
    nav: {
      directory: 'Directory',
      guide: 'Action Guide',
      helpCenter: 'Help Center',
      report: 'Report',
      education: 'Education',
    },
    privacyNotice: 'Privacy guaranteed: we do not store your data.',
    recipeModeBtn: 'Recipe Mode',
    recipeModeShort: 'Recipes',
    recipeModeAria: 'Switch to Recipe Mode to disguise this page as a home cooking blog',
    quickExitBtn: 'Quick Exit',
    quickExitShort: 'Exit',
    quickExitAria: 'Quick Exit and immediately open Google',
    accessibilityToggle: 'Accessibility',
    accessibilityTitle: 'Inclusive Accessibility Panel',
    accessibilitySubtitle:
      'Customize display contrast, screen read-aloud voice, and comfortable reading settings.',
    ttsControls: {
      heading: 'Voice Reader (Text-to-Speech)',
      playPage: 'Read Page Aloud',
      pause: 'Pause',
      resume: 'Resume',
      stop: 'Stop',
      speedLabel: 'Reading Speed',
      speedSlow: 'Slow',
      speedNormal: 'Normal',
      statusIdle: 'Ready to read page information aloud in English.',
      statusSpeaking: 'Reading aloud:',
      statusPaused: 'Playback paused:',
      unsupported: 'Your browser does not support automatic text-to-speech.',
      readCardAria: 'Read this card aloud',
    },
    visualCognitiveControls: {
      largerText: 'Larger Text',
      highContrast: 'High Contrast',
      dyslexiaMode: 'Dyslexia-Friendly',
      reduceMotion: 'Reduce Motion',
    },
    hero: {
      kicker: 'A safe, inclusive, judgment-free space',
      headline: 'Need Help? You Are Not Alone',
      subheadline:
        'Find trusted support organizations in your city, review clear three-phase safety steps, and reach confidential assistance via text or phone.',
      heroImgAlt: 'Calm sunlit sanctuary corner with soft cream linen curtains and pale blush botanicals on an oak table',
      categoryLabel: 'Service Category',
      allCategories: 'All Categories',
      cityLabel: 'City',
      allCities: 'All Cities',
      searchBtn: 'Find Support',
      resetBtn: 'Reset',
    },
    directory: {
      heading: 'Support Organization Directory',
      subheading:
        'Every listed organization supports text-based intake (WhatsApp/Chat) for Deaf users or situations where speaking aloud is unsafe.',
      resultsCount: 'services found',
      activeFilterLabel: 'Active filters:',
      emptyTitle: 'No direct match for this exact city and category combination',
      emptyDesc:
        'You can still contact 24/7 national helplines or reset the filter to browse all available support centers.',
      showAllBtn: 'Show All Services',
      callBtn: 'Call',
      whatsappBtn: 'WhatsApp / Chat',
      textBadge: 'Text-Friendly Line',
    },
    guide: {
      heading: 'Three-Phase Safety & Action Guide',
      subheading:
        'Clear, practical steps designed to protect your safety before, during, and after an unsafe situation.',
      readPhaseBtn: 'Read This Phase Aloud',
      emergencyBoxTitle: 'Quick Emergency Access',
      emergencyBoxDesc: 'Contact official emergency lines or copy a silent text alert if you cannot speak aloud.',
      sapaCall: 'Call SAPA 129',
      nationalEmergency: 'National Emergency 112',
      copyEmergencyMsg: 'Copy Emergency Text',
      copiedEmergencyMsg: 'Emergency text copied',
      emergencyTemplate:
        'Hello, I am in an unsafe situation and need urgent help. Please reply via text message only.',
    },
    helpCenter: {
      heading: 'Help Center by Need',
      subheading:
        'Select any of the seven service categories below to automatically filter the support directory above.',
      selectHint: 'Click to filter directory',
    },
    howItWorks: {
      heading: 'How Nirmala Works',
      subheading: 'Three calm steps toward confidential support.',
      steps: [
        {
          num: '01',
          title: 'Choose Need & City',
          desc: 'Filter by service type and your nearest city. No account creation or personal data entry required.',
        },
        {
          num: '02',
          title: 'Connect via Text or Call',
          desc: 'Choose discreet written WhatsApp/Chat intake—accessible for Deaf users and quiet situations—or call directly.',
        },
        {
          num: '03',
          title: 'Receive Confidential Support',
          desc: 'Trained counselors and advocates help you plan safe next steps at your own pace.',
        },
      ],
    },
    education: {
      heading: 'Brief Education & Survivor Rights',
      subheading: 'Concise guides you can open in a distraction-free reading modal or listen to aloud.',
      readMoreBtn: 'Read Article',
      closeModalBtn: 'Close Window',
      readArticleBtn: 'Read Article Aloud',
      keyTakeawayLabel: 'Key Takeaway',
      articleImgAlt: 'Two people sitting calmly by a sunlit window over warm ceramic cups of tea',
    },
    chatModal: {
      title: 'Send a Safe Message (WhatsApp / Text)',
      subtitle:
        'You do not have to explain everything at once. Use the ready-to-send message below or edit it to fit your situation.',
      messageLabel: 'Ready-to-Send Message',
      copyBtn: 'Copy Text',
      copiedBtn: 'Copied to Clipboard',
      openWhatsappBtn: 'Open WhatsApp',
      closeBtn: 'Close',
      defaultTemplate:
        'Hello, I am seeking confidential initial support. At the moment, I prefer communicating via text message.',
    },
    footer: {
      statement:
        'Nirmala — Sanctuary, Support, and Advocacy. Built for safe, inclusive, zero-tracking access to critical help.',
      shortcutHint: 'Safety shortcut: press the Esc key twice anytime to switch immediately to Recipe Mode.',
    },
    welcome: {
      title: 'Welcome to Nirmala',
      message:
        'You are safe here. This space exists to listen, support, and help you find protection—without saving your data or history.',
      listenBtn: 'Listen to This Message',
      stopListenBtn: 'Stop Audio',
      enterBtn: 'Enter Nirmala',
      recipeLink: 'Open Recipe Mode',
      quickExitLink: 'Quick Exit',
      dialogAria: 'Welcome to Nirmala',
    },
    reportForm: {
      heading: 'Incident Chronology & Support Request Form',
      privacyNote:
        'You may fill this out anonymously (no real name required). Data is never automatically saved on this website.',
      readGuideBtn: 'Read Form Instructions Aloud',
      quickDisguiseBtn: 'Recipe Mode',
      quickDisguiseAria: 'Activate Recipe Mode immediately to disguise the screen while typing',
      nameLabel: 'Name / Initials (optional)',
      nameHint: 'You may leave this blank or enter only initials, such as "M" or "Anonymous".',
      namePlaceholder: 'Example: S. / Optional',
      categoryLabel: 'Incident Category',
      timeLocationLabel: 'Approximate Time & Location (city / place)',
      timeLocationPlaceholder: 'Example: About 2 days ago, at home / Yogyakarta',
      chronologyLabel: 'Describe the Incident Chronology',
      chronologyHint:
        'Write at your own pace. It does not need to be perfect—you can also use the microphone button to speak your story into text.',
      chronologyPlaceholder:
        'Share what happened, how long it has been occurring, or urgent needs you are facing right now...',
      voiceStartBtn: 'Voice to Text',
      voiceStopBtn: 'Stop Voice Recording',
      voiceListening: 'Listening in English... Please speak clearly at your own pace.',
      voiceStopped: 'Voice recording stopped and added to your text.',
      voiceUnsupported:
        'This browser does not support Voice-to-Text. You can continue typing directly.',
      voiceError:
        'Microphone could not be accessed or permission was denied. Please check permissions or continue typing.',
      assistanceLabel: 'Support Needed Right Now (select one or more)',
      safeContactLabel: 'Safe Way to Contact You Back',
      safeContactDetailWhatsapp: 'Safe WhatsApp Number (optional)',
      safeContactDetailEmail: 'Safe Email Address (optional)',
      safeContactPlaceholderWhatsapp: 'Example: +62812xxxxxxxx (ensure device is safe)',
      safeContactPlaceholderEmail: 'Example: name@email.com',
      sendWhatsappBtn: 'Send Report via WhatsApp',
      copyBtn: 'Copy Chronology Text',
      copiedInline: 'Chronology copied',
      downloadBtn: 'Download Summary (.txt)',
      emptyWarning:
        'Please write a brief chronology or select the support you need before sending or saving.',
      reportDocTitle: 'INCIDENT CHRONOLOGY SUMMARY — NIRMALA',
      anonymousValue: 'Anonymous (no name provided)',
      notFilledValue: 'Not provided',
      filePrefix: 'nirmala-chronology-summary',
    },
    reportConfirmation: {
      title: 'Your Step Matters — Your Report Is Ready',
      bodyWhatsapp:
        'Your chronology summary has been prepared for WhatsApp. Nirmala never stores any information you enter on our servers or your browser.',
      bodyCopy:
        'Your chronology text has been copied to your clipboard. You can paste it safely into a trusted support center chat. This website does not save your data.',
      bodyDownload:
        'Your summary file (.txt) has been downloaded to your device. Keep it somewhere safe or share it with a trusted advocate. This website does not save your data.',
      historyReminderTitle: 'Using a shared device?',
      historyReminderDesc:
        'For extra safety once finished, clear this form and remove this visit from your browser history (press Ctrl+H or open History > Clear Browsing Data), and remove downloaded files if needed.',
      showStepsBtn: 'Show How to Clear Browser History',
      hideStepsBtn: 'Hide History Clearing Steps',
      browserSteps: [
        'On desktop (Chrome / Edge / Firefox): press Ctrl + Shift + Delete (or Cmd + Shift + Delete on Mac), select Browsing History, and clear.',
        'On mobile (Chrome / Safari): open History, tap Clear Browsing Data for the last hour.',
        'If you downloaded the .txt summary, move it to a safe location or remove it from Downloads once sent.',
      ],
      clearFormBtn: 'Clear Form Inputs Now',
      clearedNotice: 'Form inputs have been cleared from this screen.',
      recipeModeBtn: 'Switch to Recipe Mode',
      closeBtn: 'Close This Message',
    },
    recipe: {
      docTitle: 'Easy Home Cooking Recipes',
      blogName: 'Everyday Kitchen',
      blogNav: ['Home Recipes', 'Weeknight Meals', 'Quick Sides', 'Kitchen Tips'],
      categoryLabel: 'Family Dinner · Indonesian Home Cooking',
      title: 'Easy Soy-Glazed Chicken & Garlic Green Beans for Dinner',
      authorLine: 'By Ratna Sari · Updated this week',
      imgAlt: 'Home-cooked plate of braised sweet soy chicken and garlic green beans with steamed rice on a wooden table',
      stats: [
        { label: 'Prep Time', value: '15 mins' },
        { label: 'Cook Time', value: '25 mins' },
        { label: 'Servings', value: '4 servings' },
      ],
      intro:
        'Tender braised sweet soy chicken paired with crisp garlic green beans is a comforting weeknight staple. Using pantry-friendly ingredients, this balanced meal comes together cleanly in about 40 minutes.',
      ingredientsTitle: 'Ingredients Checklist',
      ingredientsNote: 'Check off ingredients as you prep:',
      ingredients: [
        '500g chicken thighs or drumsticks, cut into 8 pieces',
        '200g fresh green beans, trimmed and sliced diagonally',
        '4 cloves garlic, finely minced',
        '5 shallots, thinly sliced',
        '4 tbsp Indonesian sweet soy sauce (kecap manis)',
        '1 tbsp oyster sauce and 1/2 tsp ground white pepper',
        '1 ripe tomato, roughly diced',
        '200 ml water, salt, and pinch of sugar to taste',
      ],
      stepsTitle: 'Step-by-Step Instructions',
      steps: [
        'Lightly season chicken pieces with salt and lime juice, rest for 10 minutes, then sear briefly until golden so the glaze clings well.',
        'Sauté sliced shallots and half the garlic until fragrant, then add chicken, sweet soy sauce, oyster sauce, pepper, and water.',
        'Simmer covered over low heat until the sauce thickens into a glossy glaze and chicken is tender; fold in diced tomato right before serving.',
        'In a clean skillet, sauté remaining garlic until aromatic, toss in green beans with a pinch of salt, and stir-fry briskly for 3 minutes.',
      ],
      tipTitle: 'Kitchen Note',
      tipText:
        'Finish with sliced scallions or crispy fried shallots and serve immediately alongside steamed jasmine rice.',
      returnBtn: 'Return to previous view',
      returnHint: 'Or double-click the recipe heading above when it is safe.',
    },
  },
} as const;
