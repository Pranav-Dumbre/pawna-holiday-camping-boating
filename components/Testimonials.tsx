import React from 'react';
import { Star, Shield, Users, Clock } from 'lucide-react';

const reviews = [
  {
    name: "Pranav Dumbre",
    image: "public/images/Profiles/Pranav.jpg",
    rating: 5,
    text: "Amazing experience! The lakeside view was breathtaking and the staff was very helpful. Perfect weekend getaway with family."
  },
  {
    name: "Prathmesh Margale",
    image: "public/images/Profiles/Prath.jpeg",
    rating: 5,
    text: "Our stay at the camping site was really enjoyable. Its a great place to unwind with friends or family.Overall, a peaceful weekend getaway."
  },
  {
    name: "Atharv Varghade",
    image: "public/images/Profiles/Atharv.jpeg",
    rating: 5,
    text: "Great camping experience! The location was peaceful and all basic facilities were well maintained and the ambience felt relaxing. The food was tasty, the tents were comfortable. "
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">What Our Guests Say</h2>
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="flex text-yellow-400">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} fill="currentColor" size={20} />)}
            </div>
            <span className="font-bold text-gray-800">4.5</span>
            <span className="text-gray-500">(10,000+ reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <div className="flex text-yellow-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic text-sm leading-relaxed">"{review.text}"</p>
            </div>
          ))}
        </div>

        {/* Stats Banner */}
        <div className="bg-brand-lightBg rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <span className="text-3xl md:text-4xl font-extrabold text-brand-green mb-2">10,000+</span>
              <span className="text-gray-600 font-medium text-sm">Happy Guests</span>
            </div>
            <div className="flex flex-col items-center border-l border-gray-200">
              <span className="text-3xl md:text-4xl font-extrabold text-brand-green mb-2">4.5/5</span>
              <span className="text-gray-600 font-medium text-sm">Average Rating</span>
            </div>
            <div className="flex flex-col items-center border-l border-gray-200">
              <span className="text-3xl md:text-4xl font-extrabold text-brand-green mb-2">9 Years</span>
              <span className="text-gray-600 font-medium text-sm">Hosting Since</span>
            </div>
            <div className="flex flex-col items-center border-l border-gray-200">
              <span className="text-3xl md:text-4xl font-extrabold text-brand-green mb-2">100%</span>
              <span className="text-gray-600 font-medium text-sm">Safe & Secure</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;