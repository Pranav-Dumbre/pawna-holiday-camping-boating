import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Location: React.FC = () => {
  return (
    <section id="contact" className="pt-20 pb-10 scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Location & How to Reach</h2>
          <p className="text-gray-600">Easy access from Pune and Mumbai</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 bg-white rounded-3xl p-6 md:p-8 shadow-card">
          {/* Info Side */}
          <div className="lg:w-1/2 flex flex-col gap-8">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Distance from Major Cities</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-brand-lightBg p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                        <MapPin className="text-brand-green" size={20} />
                        <span className="font-medium text-gray-700">From Pune</span>
                    </div>
                    <span className="font-bold text-brand-green">55 km</span>
                </div>
                <div className="flex items-center justify-between bg-blue-50 p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                        <MapPin className="text-blue-600" size={20} />
                        <span className="font-medium text-gray-700">From Mumbai</span>
                    </div>
                    <span className="font-bold text-blue-600">120 km</span>
                </div>
                <div className="flex items-center justify-between bg-purple-50 p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                        <MapPin className="text-purple-600" size={20} />
                        <span className="font-medium text-gray-700">From Lonavala</span>
                    </div>
                    <span className="font-bold text-purple-600">20 km</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-3">
                    <div className="flex items-start gap-3 text-gray-600">
                        <Phone size={18} className="text-brand-green mt-1" />
                        <div className="flex flex-col gap-1">
                            <a href="tel:+919096995195" className="hover:text-brand-green transition-colors">+91 90969 95195</a>
                            <a href="tel:+918421796669" className="hover:text-brand-green transition-colors">+91 84217 96669</a>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                        <Mail size={18} className="text-brand-green" />
                        <span>pawanaholidaycamping@gmail.com</span>
                    </div>
                    <div className="flex items-start gap-3 text-gray-600">
                        <a 
                           href="https://maps.app.goo.gl/p22gVkwtPFKBEbGU8?g_st=aw"
                           target="_blank"
                           rel="noopener noreferrer"
                           className="flex items-start gap-3 hover:text-brand-green transition-colors w-full group"
                        >
                            <MapPin size={18} className="text-brand-green mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                            <span>At Thakursai, Post Pawananagar, Pawana-Nagar, Mawal, 410406</span>
                        </a>
                    </div>
                </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="lg:w-1/2 rounded-2xl overflow-hidden h-80 lg:h-auto min-h-[300px] relative bg-gray-200">
             <iframe 
                src="https://maps.google.com/maps?q=At%20Thakursai%2C%20Post%20Pawananagar%2C%20Pawana-Nagar%2C%20Mawal%2C%20410406&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
                className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;