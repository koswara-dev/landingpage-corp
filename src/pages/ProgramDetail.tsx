import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, Layers, Star, CheckCircle, 
  BookOpen, Award, ShieldCheck 
} from 'lucide-react';
import { useConsultationStore } from '../context/useConsultationStore';

export default function ProgramDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { programs } = useConsultationStore();

  // Find the current program
  const program = programs.find((p) => p.id === id);

  if (!program) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8 bg-slate-50">
        <h2 className="font-display font-extrabold text-2xl text-slate-900 mb-4">Program Pelatihan Tidak Ditemukan</h2>
        <p className="text-slate-500 mb-6 max-w-md">Syllabus pelatihan yang Anda cari tidak tersedia atau telah dipindahkan.</p>
        <Link to="/" className="inline-flex items-center gap-2 bg-shopee-orange hover:bg-shopee-hover text-white px-6 py-3 rounded-xl font-bold transition-all">
          <ArrowLeft className="h-5 w-5" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    );
  }

  const { title, description, image, duration, level, rating, reviewsCount, categoryLabel, syllabus, features } = program;

  const handleBookingClick = () => {
    navigate('/', { state: { scrollTo: '#consultation' } });
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-shopee-orange font-bold text-sm mb-6 transition-colors group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Kembali ke Katalog Program</span>
        </Link>

        {/* Hero Section Card */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Detail Info Left */}
            <div className="p-8 sm:p-12 lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-shopee-light text-shopee-orange text-xs font-bold px-3 py-1.5 rounded-full tracking-wide">
                  {categoryLabel}
                </span>
                <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                  <Award className="h-3 w-3 text-shopee-orange" />
                  <span>Corporate Syllabus</span>
                </span>
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight mb-4">
                {title}
              </h1>

              <p className="text-slate-500 text-base leading-relaxed mb-6">
                {description}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6 py-6 border-t border-b border-slate-100 mb-8 text-slate-600">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-shopee-orange shrink-0" />
                    <span>Durasi</span>
                  </span>
                  <span className="text-sm font-extrabold text-slate-950">{duration}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Layers className="h-3.5 w-3.5 text-shopee-orange shrink-0" />
                    <span>Level</span>
                  </span>
                  <span className="text-sm font-extrabold text-slate-950">{level}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500 shrink-0" />
                    <span>Rating</span>
                  </span>
                  <span className="text-sm font-extrabold text-slate-950 flex items-center gap-1">
                    <span>{rating.toFixed(1)}</span>
                    <span className="text-xs font-normal text-slate-400">({reviewsCount} ulasan)</span>
                  </span>
                </div>
              </div>

              {/* Primary Call to Action */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleBookingClick}
                  className="bg-shopee-orange hover:bg-shopee-hover text-white font-bold py-3.5 px-8 rounded-2xl transition-all shadow-md hover:shadow-lg shadow-shopee-orange/15 hover:shadow-shopee-orange/30 transform hover:-translate-y-0.5 text-center"
                >
                  Jadwalkan Konsultasi Kelas ini
                </button>
              </div>
            </div>

            {/* Graphic Right */}
            <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full overflow-hidden">
              <img
                src={image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-900/60 via-slate-900/30 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Outline Syllabus & Key Benefits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Syllabus Section Left */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-lg lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-display font-extrabold text-2xl text-slate-900 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-shopee-orange" />
              <span>Outline Silabus & Materi Pembelajaran</span>
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-2">
              Syllabus ini dirancang komprehensif agar lulusan memiliki kapabilitas praktis dalam menangani sistem berstandar korporasi. Materi dapat disesuaikan kembali pasca asesmen awal tim.
            </p>

            <div className="relative border-l-2 border-slate-100 pl-6 ml-4 space-y-8 my-2">
              {syllabus.map((step, idx) => (
                <div key={idx} className="relative">
                  {/* Step Dot */}
                  <span className="absolute -left-[35px] top-0 bg-shopee-orange text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-md">
                    {idx + 1}
                  </span>
                  {/* Step Info */}
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1.5">
                    Modul Tahap {idx + 1}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Features & Perks Right */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Features Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-lg flex flex-col gap-6">
              <h3 className="font-display font-extrabold text-xl text-slate-900 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-shopee-orange" />
                <span>Fasilitas Pelatihan Corporate</span>
              </h3>
              
              <ul className="space-y-4">
                {features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-slate-700">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Call Out */}
            <div className="bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-tr from-shopee-orange/20 to-transparent pointer-events-none"></div>
              <h3 className="font-display font-bold text-lg mb-3 relative z-10">Butuh Kurikulum Khusus?</h3>
              <p className="text-slate-300 text-xs leading-relaxed mb-6 relative z-10">
                Kami siap merancang silabus baru dari awal yang memadukan berbagai macam teknologi pilihan Anda guna mempermudah target onboarding project di kantor Anda.
              </p>
              <button 
                onClick={handleBookingClick}
                className="bg-shopee-orange hover:bg-shopee-hover text-white font-bold text-xs py-3 px-6 rounded-xl transition-all shadow-md relative z-10"
              >
                Diskusikan Kustomisasi Kurikulum
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
