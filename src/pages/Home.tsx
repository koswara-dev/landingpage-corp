import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import dayjs from 'dayjs';
import { AnimatePresence } from 'framer-motion';
import { 
  GraduationCap, Award, Building2, Star, 
  Code, Cloud, BrainCircuit, ShieldAlert,
  Settings, Clock, LineChart, ClipboardCheck,
  ClipboardList, FileEdit, MonitorPlay, Laptop, Trophy,
  Quote, User, Mail, Phone, Building, Users, MessageSquare, CalendarDays,
  HelpCircle, ChevronDown, Sparkles, ArrowRight, BookOpen
} from 'lucide-react';
import { useConsultationStore } from '../context/useConsultationStore';
import ProgramCard from '../components/ProgramCard';

// ---------------------------------------------------------
// ZOD SCHEMA FOR B2B FORM
// ---------------------------------------------------------
const schema = z.object({
  fullName: z.string().min(3, { message: 'Nama lengkap minimal 3 karakter' }),
  corporateEmail: z.string()
    .email({ message: 'Format email tidak valid' })
    .refine(
      (email) => {
        const publicDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'ymail.com'];
        const domain = email.split('@')[1]?.toLowerCase();
        return !publicDomains.includes(domain);
      },
      { message: 'Harap gunakan email perusahaan/korporat resmi' }
    ),
  phoneNumber: z.string().min(8, { message: 'Nomor telepon minimal 8 digit' }),
  companyName: z.string().min(2, { message: 'Nama perusahaan minimal 2 karakter' }),
  teamSize: z.string().min(1, { message: 'Pilih ukuran tim Anda' }),
  trainingNeed: z.string().min(1, { message: 'Pilih kebutuhan pelatihan utama' }),
  consultationDate: z.string().min(1, { message: 'Pilih tanggal konsultasi' }),
  additionalNotes: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

export default function Home() {
  const navigate = useNavigate();
  const { programs, activeCategory, setActiveCategory, addSubmission } = useConsultationStore();

  // Scroll handler helper
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  // Generate next 5 workdays using dayjs
  const getWorkdays = (): dayjs.Dayjs[] => {
    const dates: dayjs.Dayjs[] = [];
    let current = dayjs();
    while (dates.length < 5) {
      current = current.add(1, 'day');
      if (current.day() !== 0 && current.day() !== 6) { // Skip Sat (6) and Sun (0)
        dates.push(current);
      }
    }
    return dates;
  };
  const availableDates = getWorkdays();

  // Filter programs based on activeCategory
  const filteredPrograms = activeCategory === 'all' 
    ? programs 
    : programs.filter(p => p.category === activeCategory);

  // Form Setup
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      corporateEmail: '',
      phoneNumber: '',
      companyName: '',
      teamSize: '',
      trainingNeed: '',
      consultationDate: availableDates[0]?.format('YYYY-MM-DD') || '',
      additionalNotes: ''
    }
  });

  const onSubmit = (data: FormValues) => {
    // Add to store (which also saves to localStorage)
    addSubmission(data);
    // Redirect to success page
    navigate('/success');
    reset();
  };

  // Categories list
  const categories = [
    { id: 'all', label: 'Semua', icon: null },
    { id: 'software', label: 'Software Engineering', icon: Code },
    { id: 'devops', label: 'DevOps & Cloud', icon: Cloud },
    { id: 'data', label: 'Data Science & AI', icon: BrainCircuit },
    { id: 'cyber', label: 'Cyber Security', icon: ShieldAlert }
  ];

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const faqs = [
    {
      q: "Berapa jumlah minimum peserta untuk pendaftaran Corporate Training?",
      a: "Jumlah minimum peserta untuk kelas in-company/corporate training adalah 5 orang. Jika jumlah peserta di bawah 5 orang, kami menyarankan program publik kami atau dapat dikonsultasikan kembali untuk penyesuaian khusus."
    },
    {
      q: "Apakah kurikulum pelatihan bisa disesuaikan dengan tech stack perusahaan kami?",
      a: "Ya, tentu saja. Salah satu keunggulan utama program kami adalah kustomisasi kurikulum. Tim instruktur kami akan mengadakan sesi konsultasi sebelum kelas dimulai untuk menyelaraskan materi dengan kebutuhan teknologi proyek perusahaan Anda."
    },
    {
      q: "Bagaimana metode pelaksanaan pelatihan yang tersedia?",
      a: "Kami menyediakan tiga metode: On-site (instruktur datang ke kantor perusahaan Anda), Online Interactive (live session via Zoom/Teams dengan lab praktis), atau Hybrid (gabungan keduanya sesuai kesepakatan)."
    },
    {
      q: "Apakah ada laporan progres belajar karyawan untuk HR/Manajemen?",
      a: "Ya. Kami menyediakan akses Dashboard HR khusus untuk memantau absensi, nilai tugas harian, keaktifan, serta hasil penilaian akhir (Post-Training Assessment) untuk masing-masing peserta."
    },
    {
      q: "Apakah peserta mendapatkan sertifikat setelah selesai pelatihan?",
      a: "Setiap peserta yang memenuhi syarat kehadiran minimal 80% dan menyelesaikan Capstone Project akan mendapatkan Sertifikat Kompetensi Resmi dari Juara Coding."
    }
  ];

  return (
    <div className="font-sans">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-900 text-white pt-20 pb-20 lg:pt-28 lg:pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-shopee-orange/20 via-slate-900 to-slate-950 opacity-80 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 self-center lg:self-start bg-shopee-orange/10 border border-shopee-orange/30 text-shopee-orange px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="h-4 w-4" />
                <span>Solusi Pelatihan B2B Terbaik</span>
              </div>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-tight">
                Tingkatkan Keterampilan IT Tim Anda ke Tingkat <span className="text-shopee-orange">Global</span>
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Program pelatihan IT intensif dengan kurikulum kustom yang diselaraskan dengan kebutuhan teknologi korporasi Anda. Dipandu langsung oleh praktisi expert.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-2">
                <button
                  onClick={() => handleScrollTo('#consultation')}
                  className="inline-flex justify-center items-center gap-2 bg-shopee-orange hover:bg-shopee-hover text-white px-7 py-3.5 rounded-xl font-bold text-base transition-all duration-200 shadow-lg shadow-shopee-orange/20 hover:shadow-shopee-orange/40 hover:-translate-y-0.5"
                >
                  <span>Konsultasi Gratis</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => handleScrollTo('#programs')}
                  className="inline-flex justify-center items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-7 py-3.5 rounded-xl font-bold text-base transition-all duration-200"
                >
                  <BookOpen className="h-5 w-5" />
                  <span>Lihat Silabus Program</span>
                </button>
              </div>
            </div>

            {/* Right Graphic */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-shopee-orange to-amber-500 rounded-3xl blur-2xl opacity-10 pointer-events-none"></div>
              <div className="relative border border-slate-800 bg-slate-900/60 rounded-3xl p-3 overflow-hidden shadow-2xl backdrop-blur-md">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                  alt="Corporate Developer Collaboration"
                  className="w-full h-auto rounded-2xl object-cover aspect-[4/3] shadow-md"
                />
              </div>
            </div>
          </div>

          {/* Social Proof Logoticker */}
          <div className="mt-16 lg:mt-20 pt-8 border-t border-slate-800/80">
            <p className="text-center text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">
              Dipercaya oleh Ratusan Tim IT Perusahaan Terkemuka
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 md:gap-16 opacity-40 grayscale hover:opacity-70 transition-opacity duration-200">
              <span className="font-display font-black text-xl sm:text-2xl text-slate-400">TOKOPEDIA</span>
              <span className="font-display font-black text-xl sm:text-2xl text-slate-400 text-shopee-orange grayscale-0">SHOPEE</span>
              <span className="font-display font-black text-xl sm:text-2xl text-slate-400">GOJEK</span>
              <span className="font-display font-black text-xl sm:text-2xl text-slate-400">BUKALAPAK</span>
              <span className="font-display font-black text-xl sm:text-2xl text-slate-400">TRAVELOKA</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            {[
              { val: '10,000+', desc: 'Alumni Profesional', icon: GraduationCap },
              { val: '98%', desc: 'Tingkat Kelulusan', icon: Award },
              { val: '50+', desc: 'Perusahaan Mitra', icon: Building2 },
              { val: '4.9/5', desc: 'Rating Kepuasan Mitra', icon: Star }
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="flex flex-col items-center text-center p-4 first:pt-4 pt-8 lg:pt-4">
                  <div className="bg-shopee-light text-shopee-orange p-3 rounded-full mb-3 shadow-inner">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-3xl font-display font-extrabold text-slate-900 mb-1">{stat.val}</h3>
                  <p className="text-sm font-semibold text-slate-500">{stat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CATALOG SECTION */}
      <section id="programs" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
              Katalog Program Pelatihan IT
            </h2>
            <p className="text-slate-500 text-base sm:text-lg">
              Pilih dari beragam kategori spesialisasi teknologi kami yang dirancang intensif untuk mencetak profesional IT berstandar industri.
            </p>
          </div>

          {/* Categories Tab Filters */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-200 ${
                    isActive 
                      ? 'bg-shopee-orange text-white shadow-md shadow-shopee-orange/20' 
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-shopee-orange/50 hover:text-shopee-orange'
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4 shrink-0" />}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Grid list programs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredPrograms.map((prog) => (
                <div key={prog.id} className="h-full">
                  <ProgramCard program={prog} />
                </div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. BENEFITS SECTION */}
      <section id="benefits" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Graphic */}
            <div className="lg:col-span-5 relative order-last lg:order-first">
              <div className="absolute inset-0 bg-gradient-to-tr from-shopee-orange to-amber-500 rounded-3xl blur-2xl opacity-10 pointer-events-none"></div>
              <div className="relative border border-slate-100 bg-white rounded-3xl p-3 overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80"
                  alt="Corporate Training Session"
                  className="w-full h-auto rounded-2xl object-cover aspect-[4/3] shadow-md"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
                  Solusi Kemitraan Pelatihan Karyawan Terbaik
                </h2>
                <p className="text-slate-500 text-base leading-relaxed">
                  Kami mengerti setiap korporasi memiliki tantangan dan kebutuhan tech stack yang unik. Kami hadir memberikan solusi terpadu untuk percepatan kompetensi tim Anda.
                </p>
              </div>

              {/* Grid Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Custom Curriculum',
                    desc: 'Kurikulum disesuaikan dengan tech stack spesifik dan use case industri perusahaan Anda.',
                    icon: Settings
                  },
                  {
                    title: 'Flexible Schedule',
                    desc: 'Pilihan pelatihan On-site di kantor Anda, Hybrid, maupun Online Live Class interaktif.',
                    icon: Clock
                  },
                  {
                    title: 'HR Tracking Dashboard',
                    desc: 'Pantau kehadiran, nilai tugas harian, dan keaktifan karyawan secara real-time.',
                    icon: LineChart
                  },
                  {
                    title: 'Post-Training Assessment',
                    desc: 'Laporan komprehensif evaluasi kompetensi masing-masing karyawan pasca-pelatihan.',
                    icon: ClipboardCheck
                  }
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex gap-4">
                      <div className="bg-shopee-light text-shopee-orange p-3 rounded-xl shrink-0 h-12 w-12 flex items-center justify-center shadow-sm">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-slate-900 text-base mb-1">{item.title}</h3>
                        <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEARNING FLOW SECTION */}
      <section id="flow" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
              Alur Perjalanan Pembelajaran
            </h2>
            <p className="text-slate-500 text-base sm:text-lg">
              Kami merancang alur belajar terpadu mulai dari asesmen awal hingga evaluasi akhir guna memastikan investasi pelatihan menghasilkan dampak nyata bagi perusahaan.
            </p>
          </div>

          {/* Stepper / Timeline Layout */}
          <div className="relative">
            {/* Horizontal Line for Desktop */}
            <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-0.5 bg-slate-200 pointer-events-none z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 relative z-10">
              {[
                { step: '01', title: 'Asesmen Awal', desc: 'Pengukuran baseline skill tim untuk menyelaraskan level awal peserta.', icon: ClipboardList },
                { step: '02', title: 'Kustomisasi Silabus', desc: 'Penyusunan modul kustom berdasarkan studi kasus aktual perusahaan Anda.', icon: FileEdit },
                { step: '03', title: 'Live-Class Training', desc: 'Penyampaian materi interaktif dibarengi live-coding dan diskusi.', icon: MonitorPlay },
                { step: '04', title: 'Capstone Project', desc: 'Peserta mengerjakan proyek akhir nyata berbasis masalah industri.', icon: Laptop },
                { step: '05', title: 'Sertifikasi & Laporan', desc: 'Ujian kelulusan dan penyerahan sertifikat beserta HR report.', icon: Trophy }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="bg-white lg:bg-transparent p-6 lg:p-3 rounded-2xl border border-slate-100 lg:border-0 shadow-sm lg:shadow-none flex flex-col items-center text-center">
                    <div className="relative mb-4 flex items-center justify-center">
                      <div className="bg-white border-2 border-slate-200 text-slate-400 w-14 h-14 rounded-full flex items-center justify-center font-bold shadow-md">
                        <Icon className="h-6 w-6 text-slate-600" />
                      </div>
                      <span className="absolute -top-2 -right-2 bg-shopee-orange text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-slate-900 text-base mb-2">{item.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-[200px]">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
              Ulasan & Kisah Sukses Mitra Kami
            </h2>
            <p className="text-slate-500 text-base sm:text-lg">
              Lihat apa kata para HR Manager, Direktur IT, dan Pimpinan Perusahaan yang telah bermitra dengan kami untuk meningkatkan produktivitas tim mereka.
            </p>
          </div>

          {/* Testimonial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                text: "Kami melatih 20 orang tim backend kami menggunakan program Golang Microservices. Hasilnya luar biasa, tim kami mampu merancang ulang core-service sistem transaksi kami dengan performance 3x lebih cepat. Laporan HR dashboard dari Juara Coding sangat mendetail membantu kami mengukur progres tim.",
                name: "Rian Kuncoro",
                role: "Director of Software Engineering",
                company: "Tech-Scale Solutions",
                image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80"
              },
              {
                text: "Pelatihan kustom yang diberikan Juara Coding sangat relevan dengan kebutuhan proyek migrasi cloud kami. Instruktur mereka adalah praktisi aktif, sehingga materi yang disampaikan bukan sekadar teori. Penyelarasan tanggal konsultasi di awal juga sangat membantu kami menyesuaikan jadwal operasional HR.",
                name: "Siti Rahmawati",
                role: "HR Development Manager",
                company: "PT Global Sentra Logistik",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80"
              }
            ].map((t, idx) => (
              <div key={idx} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-shadow">
                <Quote className="absolute top-6 right-8 h-10 w-10 text-shopee-orange/10 pointer-events-none" />
                <div className="mb-6">
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-amber-500 mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-500" />)}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed italic">
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center gap-4 border-t border-slate-200/60 pt-4 mt-2">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-12 w-12 rounded-full object-cover border border-slate-200 shadow-sm"
                  />
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-sm">{t.name}</h4>
                    <p className="text-xs text-slate-500">{t.role} — {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FORM KONSULTASI B2B SECTION (LEAD CAPTURE) */}
      <section id="consultation" className="py-20 bg-slate-50 border-t border-b border-slate-100 relative overflow-hidden">
        {/* Background Visual Office */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 hidden xl:block pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-5/50 to-transparent z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
            alt="Modern Corporate Skyscraper"
            className="w-full h-full object-cover opacity-15"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Info Text */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-6">
              <span className="text-shopee-orange font-bold text-xs uppercase tracking-wider">
                Mulai Kolaborasi Anda
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight leading-snug">
                Siap Melakukan Transformasi IT Tim Anda?
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Silakan isi formulir konsultasi resmi korporasi di samping. Tim konsultan kami akan menghubungi Anda kembali untuk menyusun kurikulum kustom dan melakukan penawaran harga terbaik.
              </p>
              
              <div className="flex flex-col gap-4 mt-2">
                <div className="flex gap-3 items-center text-sm text-slate-600">
                  <div className="bg-white text-emerald-500 p-1.5 rounded-full shadow-sm">
                    <ClipboardCheck className="h-4 w-4" />
                  </div>
                  <span>Konsultasi gratis tanpa komitmen apa pun</span>
                </div>
                <div className="flex gap-3 items-center text-sm text-slate-600">
                  <div className="bg-white text-emerald-500 p-1.5 rounded-full shadow-sm">
                    <ClipboardCheck className="h-4 w-4" />
                  </div>
                  <span>Jadwal telepon callback fleksibel</span>
                </div>
                <div className="flex gap-3 items-center text-sm text-slate-600">
                  <div className="bg-white text-emerald-500 p-1.5 rounded-full shadow-sm">
                    <ClipboardCheck className="h-4 w-4" />
                  </div>
                  <span>Proposal penawaran resmi dalam 1x24 jam</span>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 shadow-xl border border-slate-100">
              <h3 className="font-display font-bold text-xl text-slate-900 mb-6 flex items-center gap-2">
                <span>Formulir Konsultasi Corporate</span>
                <span className="text-slate-400 font-normal text-sm">(B2B Lead)</span>
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Grid Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Nama Lengkap */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-slate-400" />
                      <span>Nama Lengkap *</span>
                    </label>
                    <input
                      type="text"
                      {...register('fullName')}
                      placeholder="Contoh: Budi Santoso"
                      className={`w-full text-sm border ${
                        errors.fullName ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-shopee-orange/20'
                      } rounded-xl px-4 py-2.5 focus:outline-none focus:ring-4 focus:border-shopee-orange transition-all`}
                    />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                  </div>

                  {/* Email Korporat */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-slate-400" />
                      <span>Email Korporat *</span>
                    </label>
                    <input
                      type="email"
                      {...register('corporateEmail')}
                      placeholder="Contoh: budi@namaperusahaan.com"
                      className={`w-full text-sm border ${
                        errors.corporateEmail ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-shopee-orange/20'
                      } rounded-xl px-4 py-2.5 focus:outline-none focus:ring-4 focus:border-shopee-orange transition-all`}
                    />
                    {errors.corporateEmail && <p className="text-red-500 text-xs mt-1">{errors.corporateEmail.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* WhatsApp */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      <span>Nomor WhatsApp *</span>
                    </label>
                    <input
                      type="tel"
                      {...register('phoneNumber')}
                      placeholder="Contoh: 081234567890"
                      className={`w-full text-sm border ${
                        errors.phoneNumber ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-shopee-orange/20'
                      } rounded-xl px-4 py-2.5 focus:outline-none focus:ring-4 focus:border-shopee-orange transition-all`}
                    />
                    {errors.phoneNumber && <p className="text-red-500 text-xs mt-1">{errors.phoneNumber.message}</p>}
                  </div>

                  {/* Nama Perusahaan */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                      <Building className="h-3.5 w-3.5 text-slate-400" />
                      <span>Nama Perusahaan *</span>
                    </label>
                    <input
                      type="text"
                      {...register('companyName')}
                      placeholder="Contoh: PT Teknologi Bangsa"
                      className={`w-full text-sm border ${
                        errors.companyName ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-shopee-orange/20'
                      } rounded-xl px-4 py-2.5 focus:outline-none focus:ring-4 focus:border-shopee-orange transition-all`}
                    />
                    {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Ukuran Tim */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-slate-400" />
                      <span>Ukuran Tim Pelatihan *</span>
                    </label>
                    <select
                      {...register('teamSize')}
                      className={`w-full text-sm border ${
                        errors.teamSize ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-shopee-orange/20'
                      } bg-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-4 focus:border-shopee-orange transition-all`}
                    >
                      <option value="">Pilih Ukuran Tim</option>
                      <option value="5-10">5 - 10 orang</option>
                      <option value="11-25">11 - 25 orang</option>
                      <option value="26-50">26 - 50 orang</option>
                      <option value="50+">Lebih dari 50 orang</option>
                    </select>
                    {errors.teamSize && <p className="text-red-500 text-xs mt-1">{errors.teamSize.message}</p>}
                  </div>

                  {/* Kebutuhan Pelatihan */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                      <MessageSquare className="h-3.5 w-3.5 text-slate-400" />
                      <span>Topik Utama Pelatihan *</span>
                    </label>
                    <select
                      {...register('trainingNeed')}
                      className={`w-full text-sm border ${
                        errors.trainingNeed ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-shopee-orange/20'
                      } bg-white rounded-xl px-4 py-2.5 focus:outline-none focus:ring-4 focus:border-shopee-orange transition-all`}
                    >
                      <option value="">Pilih Kebutuhan Pelatihan</option>
                      <option value="software">Software Engineering (React/Golang)</option>
                      <option value="devops">DevOps & Cloud (AWS/Kubernetes)</option>
                      <option value="data">Data Science & AI (Machine Learning)</option>
                      <option value="cyber">Cyber Security (Ethical Hacking)</option>
                      <option value="custom">Kustomisasi Beberapa Topik</option>
                    </select>
                    {errors.trainingNeed && <p className="text-red-500 text-xs mt-1">{errors.trainingNeed.message}</p>}
                  </div>
                </div>

                {/* Tanggal Konsultasi (Dayjs Powered) */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-slate-400" />
                    <span>Pilih Tanggal Jadwal Call Konsultasi *</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {availableDates.map((dateObj, i) => {
                      const isSelected = dateObj.format('YYYY-MM-DD');
                      return (
                        <label
                          key={i}
                          className="flex flex-col items-center justify-center border rounded-xl py-2 px-1 cursor-pointer transition-all text-center hover:border-shopee-orange/80 bg-white [&:has(input:checked)]:border-shopee-orange [&:has(input:checked)]:bg-shopee-light/50"
                        >
                          <input
                            type="radio"
                            value={isSelected}
                            {...register('consultationDate')}
                            className="sr-only"
                          />
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                            {dateObj.format('ddd')}
                          </span>
                          <span className="text-sm font-extrabold text-slate-800 my-0.5">
                            {dateObj.format('DD')}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500">
                            {dateObj.format('MMM')}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.consultationDate && <p className="text-red-500 text-xs mt-1">{errors.consultationDate.message}</p>}
                </div>

                {/* Catatan Kebutuhan Kustom */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
                    Kebutuhan Tambahan / Keterangan Kustom (Opsional)
                  </label>
                  <textarea
                    {...register('additionalNotes')}
                    rows={3}
                    placeholder="Contoh: Kami butuh kurikulum kustom AWS yang dipadukan dengan database PostgreSQL di backend."
                    className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-4 focus:ring-shopee-orange/20 focus:border-shopee-orange focus:border-shopee-orange transition-all resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-shopee-orange hover:bg-shopee-hover text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg shadow-shopee-orange/15 hover:shadow-shopee-orange/30 transform hover:-translate-y-0.5"
                >
                  Ajukan Jadwal Konsultasi
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION Accordion */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-slate-500 text-base">
              Menjawab hal-hal yang sering ditanyakan oleh manajer HRD dan Pimpinan Perusahaan terkait program kemitraan kami.
            </p>
          </div>

          {/* Accordion container */}
          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openFaqIndex === i;
              return (
                <div key={i} className="border border-slate-200/80 rounded-2xl overflow-hidden bg-white shadow-sm transition-all duration-200">
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                    className="w-full flex justify-between items-center text-left px-6 py-5 hover:bg-slate-50 transition-colors focus:outline-none"
                  >
                    <span className="font-display font-bold text-slate-900 text-sm sm:text-base flex items-start gap-3">
                      <HelpCircle className="h-5 w-5 text-shopee-orange mt-0.5 shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    <ChevronDown className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-shopee-orange' : ''}`} />
                  </button>
                  
                  <div className={`transition-all duration-300 overflow-hidden ${
                    isOpen ? 'max-h-[500px] border-t border-slate-100' : 'max-h-0'
                  }`}>
                    <div className="px-6 py-5 bg-slate-50/50 text-slate-600 text-sm leading-relaxed pl-14">
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
