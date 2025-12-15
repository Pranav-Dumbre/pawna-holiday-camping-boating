import React from 'react';
import { Tent, Facebook, Instagram, ShieldCheck, Star, Calendar, Users } from 'lucide-react';

const Footer: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Custom X (Twitter) Logo Component
  const XLogo = ({ size = 18 }: { size?: number }) => (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );

  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div>
            <div className="flex flex-col gap-1 mb-6">
              {/* <img src="/logo.png" alt="Pawna Holiday" className="h-14 w-auto mb-2" /> */}
              <span className="font-bold text-3xl leading-none">Pawna Holiday</span>
              <span className="text-sm font-medium text-brand-green uppercase tracking-wider">Camping & Boating</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Experience the best nature with comfortable camping and exciting activities at Pawna Lake. Join us for an unforgettable adventure.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/PawnaHolidayCamp/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors text-white"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a 
                href="https://www.instagram.com/pawna__holiday__camping?igsh=Z3U5cDRxODBqZWRh" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-pink-600 transition-colors text-white"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://x.com/Pawna_Camping?fbclid=PAT01DUAOona1leHRuA2FlbQIxMABzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaf-su0W84eILJn3RGmnkn2FxrfS_arSlV3UwcZsBwBLYRIxTsTPabbEadY4oA_aem_1hKXBhGe3G2lg32XRMN1uA" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-black hover:border hover:border-white/20 transition-colors text-white"
                aria-label="X (Twitter)"
              >
                <XLogo size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" onClick={(e) => handleScroll(e, '#home')} className="text-gray-400 hover:text-white transition-colors cursor-pointer">Home</a></li>
              <li><a href="#packages" onClick={(e) => handleScroll(e, '#packages')} className="text-gray-400 hover:text-white transition-colors cursor-pointer">Packages</a></li>
              <li><a href="#activities" onClick={(e) => handleScroll(e, '#activities')} className="text-gray-400 hover:text-white transition-colors cursor-pointer">Activities</a></li>
              <li><a href="#gallery" onClick={(e) => handleScroll(e, '#gallery')} className="text-gray-400 hover:text-white transition-colors cursor-pointer">Gallery</a></li>
              <li><a href="#reviews" onClick={(e) => handleScroll(e, '#reviews')} className="text-gray-400 hover:text-white transition-colors cursor-pointer">Reviews</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <a 
                  href="https://maps.app.goo.gl/p22gVkwtPFKBEbGU8?g_st=aw" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 hover:text-white transition-colors group"
                >
                  <span className="text-brand-green mt-1 group-hover:scale-110 transition-transform">📍</span>
                  <span>At Thakursai, Post Pawananagar, Pawana-Nagar, Mawal, 410406</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <span className="text-brand-green mt-1">📞</span>
                <div className="flex flex-col gap-1">
                  <a href="tel:+919096995195" className="hover:text-white transition-colors">+91 90969 95195</a>
                  <a href="tel:+918421796669" className="hover:text-white transition-colors">+91 84217 96669</a>
                </div>
              </li>
              <li className="flex gap-3 text-gray-400">
                <span className="text-brand-green">✉️</span>
                <span>pawanaholidaycamping@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Trust & Safety */}
          <div>
            <h4 className="font-bold text-lg mb-6">Trust & Safety</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-400">
                <ShieldCheck className="text-brand-green" size={20} />
                <span>Safe & Secure Booking</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Star className="text-brand-orange" size={20} />
                <span>4.5/5 Rated</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Users className="text-brand-green" size={20} />
                <span>10,000+ Happy Guests</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Calendar className="text-brand-green" size={20} />
                <span>9+ Years Hosting</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Pawna Holiday Camping & Boating. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;