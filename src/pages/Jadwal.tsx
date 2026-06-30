import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dayjs from 'dayjs';
import 'dayjs/locale/id';
import { 
  Calendar, Search, Building2, MapPin, 
  CheckCircle2, PlayCircle, CalendarDays, ArrowLeft, ArrowUpRight
} from 'lucide-react';
import { useConsultationStore } from '../context/useConsultationStore';
import { Link } from 'react-router-dom';
import { ScheduledTraining } from '../types';

export default function Jadwal() {
  const { scheduledTrainings } = useConsultationStore();
  
  // States for search and filter
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Date formatter helper
  const formatTrainingPeriod = (start: string, end: string) => {
    dayjs.locale('id');
    const startFormatted = dayjs(start).format('DD MMM');
    const endFormatted = dayjs(end).format('DD MMM YYYY');
    return `${startFormatted} - ${endFormatted}`;
  };

  // Day.js countdown/time math helper
  const getTrainingTimeDiffText = (status: ScheduledTraining['status'], start: string, end: string) => {
    dayjs.locale('id');
    const today = dayjs().startOf('day');
    const startDate = dayjs(start).startOf('day');
    const endDate = dayjs(end).startOf('day');

    if (status === 'Upcoming') {
      const diffDays = startDate.diff(today, 'day');
      if (diffDays === 0) return 'Mulai Hari Ini';
      if (diffDays === 1) return 'Mulai Besok';
      return `Mulai dalam ${diffDays} hari`;
    } 
    
    if (status === 'In Progress') {
      const diffDaysLeft = endDate.diff(today, 'day');
      if (diffDaysLeft < 0) return 'Berakhir Hari Ini';
      return `Sisa ${diffDaysLeft} hari lagi`;
    }

    return `Selesai pada ${dayjs(end).format('D MMMM YYYY')}`;
  };

  // Filtered schedules
  const filteredSchedules = scheduledTrainings.filter((sch) => {
    const matchesSearch = sch.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          sch.programTitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || sch.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Status Badge Styling Helper
  const getStatusBadgeStyle = (status: ScheduledTraining['status']) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'In Progress':
        return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Completed':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      default:
        return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const getStatusIcon = (status: ScheduledTraining['status']) => {
    switch (status) {
      case 'Upcoming':
        return <CalendarDays className="h-4 w-4" />;
      case 'In Progress':
        return <PlayCircle className="h-4 w-4" />;
      case 'Completed':
        return <CheckCircle2 className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-shopee-orange font-bold text-sm mb-6 transition-colors group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Kembali ke Beranda</span>
        </Link>

        {/* Header Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-lg mb-10 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="font-display font-extrabold text-3xl text-slate-900 leading-tight">
              Jadwal Pelatihan B2B Korporasi
            </h1>
            <p className="text-slate-500 text-sm max-w-xl">
              Daftar program pelatihan corporate training aktif dan terjadwal bersama berbagai mitra industri terkemuka.
            </p>
          </div>
          
          <Link
            to="/#consultation"
            className="bg-shopee-orange hover:bg-shopee-hover text-white font-bold py-3.5 px-6 rounded-2xl transition-all shadow-md hover:shadow-lg shadow-shopee-orange/15 hover:shadow-shopee-orange/30 transform hover:-translate-y-0.5 text-center whitespace-nowrap text-sm flex items-center gap-1.5"
          >
            <span>Daftarkan Perusahaan Anda</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-md mb-8 flex flex-col lg:flex-row justify-between gap-4 items-center">
          {/* Search */}
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari nama mitra / topik pelatihan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-2.5 text-sm focus:outline-none focus:ring-4 focus:ring-shopee-orange/10 focus:border-shopee-orange focus:bg-white transition-all"
            />
          </div>

          {/* Filter Status Buttons */}
          <div className="flex gap-2 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {[
              { id: 'all', label: 'Semua Status' },
              { id: 'Upcoming', label: 'Akan Datang' },
              { id: 'In Progress', label: 'Berjalan' },
              { id: 'Completed', label: 'Selesai' }
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setStatusFilter(filter.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                  statusFilter === filter.id 
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm' 
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-800'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Schedules Card Grid */}
        {filteredSchedules.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredSchedules.map((sch) => (
                <motion.div
                  key={sch.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-md hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Status & Badge */}
                    <div className="flex justify-between items-center gap-2 mb-4">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadgeStyle(sch.status)}`}>
                        {getStatusIcon(sch.status)}
                        <span>{sch.status === 'Upcoming' ? 'Akan Datang' : sch.status === 'In Progress' ? 'Sedang Berjalan' : 'Selesai'}</span>
                      </div>
                      
                      <span className="text-xs font-bold text-slate-500 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1">
                        {sch.participantsCount} Peserta
                      </span>
                    </div>

                    {/* Company Name */}
                    <div className="flex items-center gap-2 mb-2 text-slate-400">
                      <Building2 className="h-4 w-4 shrink-0" />
                      <span className="text-xs font-bold tracking-wide uppercase text-slate-500">{sch.companyName}</span>
                    </div>

                    {/* Program Title */}
                    <h3 className="font-display font-extrabold text-lg text-slate-950 leading-snug mb-4">
                      {sch.programTitle}
                    </h3>
                  </div>

                  {/* Period & Method Info */}
                  <div className="border-t border-slate-100 pt-4 mt-2 space-y-3">
                    {/* Date */}
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Calendar className="h-4 w-4 text-shopee-orange shrink-0" />
                        <span className="font-medium">Periode Kelas:</span>
                      </div>
                      <span className="font-bold text-slate-800">
                        {formatTrainingPeriod(sch.startDate, sch.endDate)}
                      </span>
                    </div>

                    {/* Method */}
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-2 text-slate-500">
                        <MapPin className="h-4 w-4 text-shopee-orange shrink-0" />
                        <span className="font-medium">Metode Pelaksanaan:</span>
                      </div>
                      <span className="font-bold text-slate-800 text-xs truncate max-w-[200px] sm:max-w-xs">
                        {sch.method}
                      </span>
                    </div>

                    {/* Dayjs Countdown Callout */}
                    <div className="bg-slate-50 rounded-xl p-3 text-center border border-slate-100 text-xs font-bold text-slate-600">
                      📅 {getTrainingTimeDiffText(sch.status, sch.startDate, sch.endDate)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-md">
            <Calendar className="h-12 w-12 text-slate-300 mx-auto mb-4" />
            <h3 className="font-display font-extrabold text-xl text-slate-900 mb-1">Jadwal Tidak Ditemukan</h3>
            <p className="text-slate-500 text-sm max-w-sm mx-auto">
              Tidak ada kelas terjadwal yang cocok dengan filter pencarian Anda saat ini.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
