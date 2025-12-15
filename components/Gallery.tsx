import React from 'react';

const images = [
  "public/images/1f.jpeg","public/images/2f.jpeg","public/images/3f.jpeg",
  "public/images/4f.jpeg","public/images/5f.jpeg","public/images/6f.jpeg",
  "public/images/7f.jpeg","public/images/8f.jpeg","public/images/9f.jpeg",

];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Gallery</h2>
          <p className="text-gray-500">Moments captured at Pawna Holiday Camping & Boating</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, idx) => (
            <div key={idx} className="relative group overflow-hidden rounded-xl h-64 cursor-pointer">
              <img 
                src={img} 
                alt={`Gallery image ${idx + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                {/* <span className="text-white font-medium border border-white px-4 py-2 rounded-full">View</span> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;