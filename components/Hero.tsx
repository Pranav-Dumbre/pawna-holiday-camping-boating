import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: 'url("/images/HERO.jpeg")',
        }}
      >
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white pt-20">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-2 tracking-tight drop-shadow-lg">
          Pawna Holiday
        </h1>
        <p className="text-xl md:text-2xl font-medium tracking-widest uppercase mb-10 max-w-2xl text-gray-100 drop-shadow-md">
          Camping & Boating
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a 
            href="#booking-section"
            onClick={(e) => handleScroll(e, '#booking-section')}
            className="bg-brand-orange hover:bg-brand-darkOrange text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-lg cursor-pointer"
          >
            Book Now
          </a>
          <a 
            href="#packages"
            onClick={(e) => handleScroll(e, '#packages')}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-md border-2 border-white/50 text-white px-8 py-3.5 rounded-full font-bold text-lg transition-all hover:scale-105 cursor-pointer"
          >
            Plan a Trip
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10 text-white/80">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;