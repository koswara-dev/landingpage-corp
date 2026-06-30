import { Link } from 'react-router-dom';
import { Clock, Layers, Star, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Program } from '../types';

interface ProgramCardProps {
  program: Program;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  const { id, title, description, image, duration, level, rating, reviewsCount, categoryLabel } = program;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-slate-100 flex flex-col h-full transition-all duration-300 group"
    >
      {/* Image Header */}
      <div className="relative h-48 sm:h-52 overflow-hidden shrink-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-slate-900/90 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full tracking-wide">
            {categoryLabel}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3 text-sm">
          <div className="flex items-center text-amber-500">
            <Star className="h-4 w-4 fill-amber-500" />
            <span className="font-bold ml-1 text-slate-800">{rating.toFixed(1)}</span>
          </div>
          <span className="text-slate-400">({reviewsCount} ulasan)</span>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-lg text-slate-900 leading-snug mb-2 group-hover:text-shopee-orange transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-100 text-xs text-slate-500 mb-6">
          <div className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-shopee-orange shrink-0" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-shopee-orange shrink-0" />
            <span>{level}</span>
          </div>
        </div>

        {/* Link Button */}
        <Link
          to={`/program/${id}`}
          className="w-full inline-flex justify-center items-center gap-1.5 bg-slate-50 hover:bg-shopee-orange hover:text-white text-slate-700 font-bold text-sm py-3 px-4 rounded-xl transition-all duration-200"
        >
          <span>Detail Silabus</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.div>
  );
}
