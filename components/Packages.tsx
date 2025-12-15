import React from 'react';
import { Check, Star } from 'lucide-react';

interface Package {
  id: number;
  title: string;
  price: string;
  image: string;
  amenities: string[];
  tag?: { text: string; color: string };
  isPopular?: boolean;
}

const packages: Package[] = [
  {
    id: 1,
    title: "Tent Stay",
    price: "₹999",
    image: "images/TENT1.jpeg",
    amenities: ["Camping Stay","Welcome snacks","Outdoor games", "BBQ", "DJ night","Dinner","Bonfire & Live Music","Hygenic restrooms"],
    tag: { text: "Best Seller", color: "bg-orange-500" },
    isPopular: true
  },
  {
    id: 3,
    title: "Cottage Stay",
    price: "₹1500",
    image: "images/Cottages.jpeg",
    amenities: ["Luxury Cottage","Fan & ambient lights","Private electric board", "All Meals Included",  "Welcome snacks", "Bonfire & Live Music", "DJ night", "Outdoor games","Hygenic restrooms"  ],
    tag: { text: "Couple Friendly", color: "bg-blue-500" }
  }
];

const Packages: React.FC = () => {
  return (
    <section id="packages" className="py-20 bg-brand-lightBg scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Packages</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Choose your perfect lakeside escape. Whether you prefer the rustic charm of a tent or the comfort of a cottage, we have something for everyone.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center"> 
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 transform hover:-translate-y-1 group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {pkg.tag && (
                  <span className={`absolute top-4 right-4 ${pkg.tag.color} text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide`}>
                    {pkg.tag.text}
                  </span>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{pkg.title}</h3>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-brand-green">{pkg.price}</span>
                    <span className="text-xs text-gray-500 block">per person</span>
                  </div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {pkg.amenities.map((amenity, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-600">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center mr-3 flex-shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      {amenity}
                    </li>
                  ))}
                </ul>
                
                {/* <button className="w-full bg-brand-green hover:bg-brand-darkGreen text-white font-semibold py-3 rounded-lg transition-colors flex justify-center items-center gap-2">
                  View Details
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;