import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, PhoneCall } from 'lucide-react';
import logoImg from '../assets/logo.png';

interface NavLinkItem {
  label: string;
  href: string;
  isRoute?: boolean;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Helper to scroll to a specific section with navbar offset
  const scrollToSection = (targetId: string, behavior: ScrollBehavior = 'smooth') => {
    const element = document.querySelector(targetId);
    if (element) {
      const offset = 80; // Height of the navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior
      });
    }
  };

  // Scroll event listener for changing navbar background style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Handle navigation clicks for same-page scrolling or routing first
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: targetId } });
    } else {
      scrollToSection(targetId);
    }
  };

  // Listen to navigation from detail pages requiring auto-scroll
  useEffect(() => {
    if (location.pathname === '/' && location.state?.scrollTo) {
      const targetId = location.state.scrollTo as string;
      // Clear state so it doesn't re-scroll on refresh
      navigate('/', { replace: true, state: {} });
      
      // Delay slightly to ensure DOM is fully rendered
      const timer = setTimeout(() => {
        scrollToSection(targetId);
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [location, navigate]);

  const navLinks: NavLinkItem[] = [
    { label: 'Program', href: '#programs' },
    { label: 'Mengapa Kami', href: '#benefits' },
    { label: 'Alur Belajar', href: '#flow' },
    { label: 'Testimoni', href: '#testimonials' },
    { label: 'Jadwal', href: '/jadwal', isRoute: true },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-slate-100 py-3' 
        : 'bg-white/80 backdrop-blur-sm py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img 
              src={logoImg} 
              alt="Juara Coding Logo" 
              className="h-9 w-auto object-contain transition-transform group-hover:scale-105 duration-200" 
            />
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-base tracking-tight text-slate-950 leading-none">
                Juara <span className="text-shopee-orange">Coding</span>
              </span>
              <span className="text-[9px] text-slate-500 font-bold leading-none mt-1 tracking-wider uppercase">
                Powered by PT. DIKA
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              if (link.isRoute) {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`font-medium transition-colors duration-200 ${
                      isActive 
                        ? 'text-shopee-orange font-bold' 
                        : 'text-slate-600 hover:text-shopee-orange'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-medium text-slate-600 hover:text-shopee-orange transition-colors duration-200"
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <a
              href="#consultation"
              onClick={(e) => handleNavClick(e, '#consultation')}
              className="inline-flex items-center gap-2 bg-shopee-orange hover:bg-shopee-hover text-white px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Hubungi Konsultan</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div 
        className={`md:hidden fixed inset-0 top-[60px] z-40 bg-slate-950/20 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`} 
        onClick={() => setIsOpen(false)}
      >
        <div 
          className={`bg-white w-full max-h-[85vh] overflow-y-auto px-4 py-6 border-b border-slate-100 shadow-xl transition-all duration-300 ease-in-out transform ${
            isOpen ? 'translate-y-0' : '-translate-y-10'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => {
              if (link.isRoute) {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`font-medium px-3 py-2 rounded-lg hover:bg-slate-50 transition-all duration-150 ${
                      isActive 
                        ? 'text-shopee-orange font-bold bg-slate-50' 
                        : 'text-slate-700 hover:text-shopee-orange'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-medium text-slate-700 hover:text-shopee-orange px-3 py-2 rounded-lg hover:bg-slate-50 transition-all duration-150"
                >
                  {link.label}
                </a>
              );
            })}
            
            <hr className="border-slate-100 my-2" />
            
            <a
              href="#consultation"
              onClick={(e) => handleNavClick(e, '#consultation')}
              className="flex justify-center items-center gap-2 bg-shopee-orange hover:bg-shopee-hover text-white px-5 py-3 rounded-xl font-bold text-base transition-all duration-150 shadow-md"
            >
              <PhoneCall className="h-5 w-5" />
              <span>Hubungi Konsultan Kami</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
