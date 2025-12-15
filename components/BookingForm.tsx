import React, { useState } from 'react';
import { Calendar, Users, Phone, User, CheckCircle, MessageSquare, X, ChevronDown, Tent } from 'lucide-react';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    checkIn: '',
    guests: '',
    package: 'Tent Stay',
    requests: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFocus = (field: string) => setFocusedField(field);
  const handleBlur = () => setFocusedField(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setFormData({
      name: '',
      phone: '',
      checkIn: '',
      guests: '',
      package: 'Tent Stay',
      requests: ''
    });
    setFocusedField(null);
  };

  const getInputClasses = (fieldName: string) => `
    w-full pl-12 pr-4 py-4 rounded-xl border-2 
    ${focusedField === fieldName 
      ? 'border-brand-green bg-white shadow-[0_4px_20px_-2px_rgba(0,143,122,0.15)] ring-4 ring-brand-green/10' 
      : 'border-gray-100 bg-gray-50/50 hover:bg-white hover:border-gray-200'
    } 
    focus:outline-none transition-all duration-300 ease-in-out
    placeholder-gray-400 text-gray-700 font-medium text-base
  `;

  const labelClasses = "block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 ml-1";
  
  const getIconClasses = (fieldName: string) => `
    absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-300
    ${focusedField === fieldName ? 'text-brand-green scale-110' : 'text-gray-400'}
  `;

  return (
    <div className="container mx-auto px-4 mt-10 relative">
      {/* Success Popup Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[2rem] p-8 max-w-md w-full shadow-2xl transform scale-100 animate-in zoom-in-95 duration-300 relative text-center border-4 border-green-50">
            <button 
              onClick={() => setShowSuccess(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-full"
            >
              <X size={24} />
            </button>
            
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <CheckCircle className="text-brand-green w-12 h-12 drop-shadow-sm" />
            </div>
            
            <h3 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">Booking Received!</h3>
            <p className="text-gray-600 mb-8 leading-relaxed text-lg">
              Thank you! Your booking request has been received. We will contact you shortly to confirm the details.
            </p>
            
            <button 
              onClick={() => setShowSuccess(false)}
              className="w-full bg-brand-green hover:bg-brand-darkGreen text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100 relative">
          
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-brand-lightBg rounded-full blur-3xl opacity-50 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-orange-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

          {/* Header */}
          <div className="relative bg-white pt-12 pb-6 px-8 text-center z-10">
             <div className="inline-flex items-center justify-center p-3 bg-brand-lightBg rounded-2xl mb-4 text-brand-green shadow-sm">
                <Tent size={32} strokeWidth={2.5} />
             </div>
             <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">Book Your Stay</h2>
             <p className="text-gray-500 text-lg max-w-xl mx-auto">Ready for an adventure? Fill in your details below and start your journey with us.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 md:p-12 lg:px-20 lg:pb-16 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              
              {/* Section 1 */}
              <div className="md:col-span-2">
                 <h3 className="flex items-center text-lg font-bold text-gray-900 mb-6">
                    <span className="w-8 h-8 rounded-full bg-brand-dark text-white flex items-center justify-center mr-3 text-sm">1</span>
                    Your Information
                 </h3>
              </div>

              <div className="group">
                <label className={labelClasses}>Full Name</label>
                <div className="relative">
                  <User className={getIconClasses('name')} size={20} />
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus('name')}
                    onBlur={handleBlur}
                    className={getInputClasses('name')}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              </div>

              <div className="group">
                <label className={labelClasses}>Phone Number</label>
                <div className="relative">
                  <Phone className={getIconClasses('phone')} size={20} />
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={() => handleFocus('phone')}
                    onBlur={handleBlur}
                    className={getInputClasses('phone')}
                    placeholder="Enter 10-digit number"
                    required
                  />
                </div>
              </div>

              {/* Section 2 */}
              <div className="md:col-span-2 mt-4">
                 <h3 className="flex items-center text-lg font-bold text-gray-900 mb-6">
                    <span className="w-8 h-8 rounded-full bg-brand-dark text-white flex items-center justify-center mr-3 text-sm">2</span>
                    Trip Details
                 </h3>
              </div>

              <div className="group">
                <label className={labelClasses}>Check-in Date</label>
                <div className="relative">
                  <Calendar className={getIconClasses('checkIn')} size={20} />
                  <input 
                    type="date" 
                    name="checkIn"
                    value={formData.checkIn}
                    onChange={handleChange}
                    onFocus={() => handleFocus('checkIn')}
                    onBlur={handleBlur}
                    className={`${getInputClasses('checkIn')} cursor-pointer`}
                    required
                  />
                </div>
              </div>

              <div className="group">
                <label className={labelClasses}>Number of Guests</label>
                <div className="relative">
                  <Users className={getIconClasses('guests')} size={20} />
                  <input 
                    type="number" 
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    onFocus={() => handleFocus('guests')}
                    onBlur={handleBlur}
                    className={getInputClasses('guests')}
                    placeholder="Total guests including kids"
                    min="1"
                    required
                  />
                </div>
              </div>

              <div className="md:col-span-2 group">
                <label className={labelClasses}>Choose Package</label>
                <div className="relative">
                  <Tent className={getIconClasses('package')} size={20} />
                  <ChevronDown className="absolute right-6 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                  <select 
                    name="package"
                    value={formData.package}
                    onChange={handleChange}
                    onFocus={() => handleFocus('package')}
                    onBlur={handleBlur}
                    className={`${getInputClasses('package')} appearance-none cursor-pointer bg-transparent`}
                  >
                    <option>Tent Stay - ₹999/person</option>
                    <option>Cottage Stay - ₹2,499/person</option>
                  </select>
                </div>
              </div>

              <div className="md:col-span-2 group">
                <label className={labelClasses}>Special Requests (Optional)</label>
                <div className="relative">
                  <MessageSquare className={`absolute left-4 top-6 transition-all duration-300 ${focusedField === 'requests' ? 'text-brand-green scale-110' : 'text-gray-400'}`} size={20} />
                  <textarea 
                    name="requests"
                    value={formData.requests}
                    onChange={handleChange}
                    onFocus={() => handleFocus('requests')}
                    onBlur={handleBlur}
                    className={`${getInputClasses('requests')} h-32 resize-none pt-6`}
                    placeholder="Any dietary preferences or special arrangements?"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
               <a 
                 href="https://wa.me/919096995195"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-green-200 hover:-translate-y-1 flex items-center justify-center gap-3 group text-center"
               >
                  <MessageSquare size={20} className="group-hover:rotate-12 transition-transform" />
                  <span>Chat on WhatsApp</span>
               </a>
               <button type="submit" className="flex-[2] bg-brand-orange hover:bg-brand-darkOrange text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-orange-200 hover:-translate-y-1 text-lg flex items-center justify-center gap-2 group">
                  <span>Confirm Booking</span>
                  <CheckCircle size={20} className="group-hover:scale-110 transition-transform" />
               </button>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
               <span className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-green" /> Instant Confirmation</span>
               <span className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-green" /> Best Price Guarantee</span>
               <span className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-green" /> Secure Payment</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;