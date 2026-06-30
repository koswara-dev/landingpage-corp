import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Copyright } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 font-sans border-t border-slate-800">
      {/* Upper Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2.5 group self-start">
              <img src={logoImg} alt="Juara Coding Logo" className="h-9 w-auto object-contain" />
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-base tracking-tight text-white leading-none">
                  Juara <span className="text-shopee-orange">Coding</span>
                </span>
                <span className="text-[9px] text-slate-400 font-bold leading-none mt-1 tracking-wider uppercase">
                  Powered by PT. DIKA
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Platform pelatihan IT unggulan yang membantu korporasi bertransformasi digital melalui kurikulum kustom yang dipandu oleh praktisi ahli industri.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 mt-2">
              <a href="#" className="hover:text-shopee-orange text-slate-500 transition-colors" aria-label="Facebook">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="hover:text-shopee-orange text-slate-500 transition-colors" aria-label="LinkedIn">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="hover:text-shopee-orange text-slate-500 transition-colors" aria-label="Twitter">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="hover:text-shopee-orange text-slate-500 transition-colors" aria-label="Instagram">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 font-display">
              Halaman
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#programs" className="hover:text-white transition-colors">Program Pelatihan</a>
              </li>
              <li>
                <Link to="/jadwal" className="hover:text-white transition-colors">Jadwal Pelatihan</Link>
              </li>
              <li>
                <a href="#benefits" className="hover:text-white transition-colors">Mengapa Kami</a>
              </li>
              <li>
                <a href="#flow" className="hover:text-white transition-colors">Alur Belajar</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">Testimoni Klien</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">Tanya Jawab (FAQ)</a>
              </li>
            </ul>
          </div>

          {/* Programs Shortcuts */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 font-display">
              Kategori Pelatihan
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Software Engineering</Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white transition-colors">DevOps & Cloud Infrastructure</Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white transition-colors">Data Science & Machine Learning</Link>
              </li>
              <li>
                <Link to="/" className="hover:text-white transition-colors">Enterprise Cyber Security</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4 text-sm">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider font-display">
              Kontak Kami
            </h3>
            <div className="flex gap-3 items-start">
              <MapPin className="h-5 w-5 text-shopee-orange shrink-0 mt-0.5" />
              <p className="leading-relaxed text-slate-400">
                Gedung Cyber 2, Lt. 5, Jl. Bendungan Hilir No.31A, RT.1/RW.3, Bend. Hilir, Kota Jakarta Pusat, Daerah Khusus Ibu Kota Jakarta 10210
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <Phone className="h-5 w-5 text-shopee-orange shrink-0" />
              <a href="tel:+622150998822" className="hover:text-white transition-colors">
                +62 821 2345 6789
              </a>
            </div>
            <div className="flex gap-3 items-center">
              <Mail className="h-5 w-5 text-shopee-orange shrink-0" />
              <a href="mailto:corporate@juaracoding.co.id" className="hover:text-white transition-colors">
                corporate@juaracoding.co.id
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-slate-950/80 py-6 border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Copyright className="h-3.5 w-3.5" />
            <span>{currentYear} Juara Coding. Powered by PT. DIKA. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
