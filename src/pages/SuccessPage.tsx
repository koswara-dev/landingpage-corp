import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import 'dayjs/locale/id'; // Import Indonesian locale for dayjs
import { CheckCircle2, Calendar, Mail, Phone, Building, User, ArrowLeft } from 'lucide-react';
import { useConsultationStore } from '../context/useConsultationStore';

export default function SuccessPage() {
  const navigate = useNavigate();
  const { lastSubmission, clearLastSubmission } = useConsultationStore();

  // Redirect to home if accessed directly without submission
  useEffect(() => {
    if (!lastSubmission) {
      navigate('/');
    }
  }, [lastSubmission, navigate]);

  if (!lastSubmission) return null;

  // Format the date using dayjs in Indonesian
  const formattedDate = dayjs(lastSubmission.consultationDate)
    .locale('id')
    .format('dddd, DD MMMM YYYY');

  const handleBackHome = () => {
    clearLastSubmission();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-xl w-full bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100 text-center flex flex-col items-center gap-6">
        
        {/* Success Icon */}
        <div className="bg-emerald-50 text-emerald-500 p-4 rounded-full shadow-inner relative animate-bounce">
          <CheckCircle2 className="h-16 w-16" />
        </div>

        {/* Title */}
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 mb-2">
            Pengajuan Jadwal Diterima!
          </h1>
          <p className="text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Terima kasih telah mengajukan jadwal konsultasi pelatihan corporate. Permintaan Anda telah sukses terdaftar dalam antrean B2B kami.
          </p>
        </div>

        {/* Submission Summary Details */}
        <div className="w-full bg-slate-50 rounded-2xl p-6 text-left border border-slate-100 flex flex-col gap-4">
          <h3 className="font-display font-bold text-xs uppercase tracking-wider text-slate-400 border-b border-slate-200 pb-2">
            Ringkasan Pengajuan
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {/* Nama */}
            <div className="flex gap-2.5 items-start">
              <User className="h-4 w-4 text-shopee-orange shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Nama Pendaftar</p>
                <p className="font-semibold text-slate-800">{lastSubmission.fullName}</p>
              </div>
            </div>

            {/* Perusahaan */}
            <div className="flex gap-2.5 items-start">
              <Building className="h-4 w-4 text-shopee-orange shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Perusahaan</p>
                <p className="font-semibold text-slate-800">{lastSubmission.companyName}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-2.5 items-start">
              <Mail className="h-4 w-4 text-shopee-orange shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Email Kantor</p>
                <p className="font-semibold text-slate-800 break-all">{lastSubmission.corporateEmail}</p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="flex gap-2.5 items-start">
              <Phone className="h-4 w-4 text-shopee-orange shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Nomor WhatsApp</p>
                <p className="font-semibold text-slate-800">{lastSubmission.phoneNumber}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-3 flex gap-2.5 items-start text-sm">
            <Calendar className="h-4 w-4 text-shopee-orange shrink-0 mt-0.5" />
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Jadwal Call Konsultasi</p>
              <p className="font-extrabold text-slate-900">{formattedDate}</p>
            </div>
          </div>
        </div>

        {/* Info Banner Callout */}
        <div className="bg-shopee-light/50 border border-shopee-orange/20 rounded-2xl p-4 text-left text-xs leading-relaxed text-slate-700">
          <p>
            ⚠️ <strong>Info Penting:</strong> Tim Business Consultant kami akan mengirimkan undangan meeting kalender resmi (Google Calendar/Outlook) ke email <strong>{lastSubmission.corporateEmail}</strong> dan melakukan follow-up via WhatsApp ke nomor <strong>{lastSubmission.phoneNumber}</strong> dalam waktu maksimal 1x24 jam untuk verifikasi slot waktu.
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={handleBackHome}
          className="w-full inline-flex justify-center items-center gap-2 bg-shopee-orange hover:bg-shopee-hover text-white font-bold py-3.5 px-6 rounded-2xl transition-all duration-200 shadow-md hover:shadow-lg shadow-shopee-orange/10 hover:shadow-shopee-orange/30 transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Halaman Utama</span>
        </button>

      </div>
    </div>
  );
}
