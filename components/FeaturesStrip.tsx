import React from 'react';
import { ShieldCheck, Utensils, Ship, Music, Users } from 'lucide-react';

const features = [
  { 
    icon: ShieldCheck, 
    title: 'Safety First', 
    color: 'text-emerald-600', 
    bg: 'bg-emerald-100',
    hoverBg: 'group-hover:bg-emerald-200',
    hoverColor: 'group-hover:text-emerald-700'
  },
  { 
    icon: Utensils, 
    title: 'BBQ Included', 
    color: 'text-orange-600', 
    bg: 'bg-orange-100',
    hoverBg: 'group-hover:bg-orange-200',
    hoverColor: 'group-hover:text-orange-700'
  },
  { 
    icon: Ship, 
    title: 'Boating', 
    color: 'text-blue-600', 
    bg: 'bg-blue-100',
    hoverBg: 'group-hover:bg-blue-200',
    hoverColor: 'group-hover:text-blue-700'
  },
  { 
    icon: Music, 
    title: 'Music & Bonfire', 
    color: 'text-rose-600', 
    bg: 'bg-rose-100',
    hoverBg: 'group-hover:bg-rose-200',
    hoverColor: 'group-hover:text-rose-700'
  },
  { 
    icon: Users, 
    title: 'Family Friendly', 
    color: 'text-purple-600', 
    bg: 'bg-purple-100',
    hoverBg: 'group-hover:bg-purple-200',
    hoverColor: 'group-hover:text-purple-700'
  },
];

const FeaturesStrip: React.FC = () => {
  return (
    <div className="bg-white py-8 border-b border-gray-100 shadow-sm relative z-20 -mt-2 rounded-t-3xl md:rounded-none">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-6 md:gap-4">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center gap-2 group cursor-default select-none">
              <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full ${feature.bg} ${feature.hoverBg} flex items-center justify-center transition-all duration-300 ease-in-out transform group-hover:scale-110 group-hover:shadow-lg group-hover:-translate-y-1`}>
                <feature.icon className={`w-6 h-6 md:w-8 md:h-8 ${feature.color} ${feature.hoverColor} transition-colors duration-300`} />
              </div>
              <span className="text-xs md:text-sm font-semibold text-gray-600 group-hover:text-gray-900 transition-colors duration-300">{feature.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesStrip;