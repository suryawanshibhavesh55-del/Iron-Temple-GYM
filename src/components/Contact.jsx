import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: 'Strength Training',
    message: '',
  });

  const [formStatus, setFormStatus] = useState('idle'); // 'idle', 'submitting', 'success'

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate API request
    setTimeout(() => {
      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        program: 'Strength Training',
        message: '',
      });
    }, 2000);
  };

  const contactInfo = [
    {
      icon: <Phone className="text-gymLime" size={20} />,
      title: 'Phone Number',
      detail: '+91 80 4912 0000',
      sub: 'Mon - Sat, 9am to 6pm support',
    },
    {
      icon: <Mail className="text-gymLime" size={20} />,
      title: 'Email Address',
      detail: 'membership@irontemple.fit',
      sub: 'Response within 24 business hours',
    },
    {
      icon: <MapPin className="text-gymLime" size={20} />,
      title: 'Gym Location',
      detail: '104, Indiranagar, Bengaluru, KA',
      sub: 'Opposite Metro Pillar 140',
    },
    {
      icon: <Clock className="text-gymLime" size={20} />,
      title: 'Working Hours',
      detail: 'Mon - Sat: 5:00 AM - 11:00 PM',
      sub: 'Sun: 7:00 AM - 5:00 PM (Cardio 24/7)',
    },
  ];

  return (
    <section id="contact" className="relative py-24 bg-gymDark">
      
      {/* Background neon glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-gymRed/5 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-gymLime text-xs font-bold tracking-[0.25em] uppercase">Connect With Us</span>
          <h2 className="font-bebas text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase mt-3">
            Start Your <span className="text-gradient-lime font-bold">Transformation Today</span>
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-light max-w-lg mx-auto">
            Book your free trial session, coordinate custom corporate memberships, or directly schedule trainer consults.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          
          {/* Left Column: Details & Dark Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              {contactInfo.map((info, idx) => (
                <div 
                  key={idx} 
                  className="flex items-start gap-4 p-4 rounded-2xl bg-gymCard/40 border border-gymGray/30 hover:border-gymLime/25 transition-colors"
                >
                  <div className="p-3 bg-gymLime/10 border border-gymLime/25 rounded-xl text-gymLime mt-0.5">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-montserrat tracking-wide">
                      {info.title}
                    </h4>
                    <p className="text-sm text-gray-300 font-medium mt-1">
                      {info.detail}
                    </p>
                    <span className="text-[10px] text-gray-500 mt-0.5 block font-light">
                      {info.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Dark Styled Google Map Embed Placeholder */}
            <div className="relative h-60 rounded-2xl overflow-hidden shadow-lg border border-gymGray">
              <iframe
                title="Iron Temple Gym Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0016462776363!2d77.6402434!3d12.9717429!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae16a3cb98e3b1%3A0xa192efdb2057356c!2sIndiranagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale invert opacity-75 hover:opacity-100 transition-opacity"
                loading="lazy"
                allowFullScreen
              />
              <div className="absolute bottom-2 left-2 z-10 px-3 py-1 bg-gymDark/80 backdrop-blur-sm rounded text-[9px] text-gray-400 border border-gymGray">
                Indiranagar, Bengaluru
              </div>
            </div>
          </div>

          {/* Right Column: Form with interactive submit state */}
          <div className="lg:col-span-7 glass-card p-8 sm:p-10 rounded-3xl border border-gymGray/40 shadow-xl flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {formStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-10 flex flex-col items-center justify-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-16 h-16 rounded-full bg-gymLime/10 border-2 border-gymLime text-gymLime flex items-center justify-center mb-6 shadow-lime-glow"
                  >
                    <CheckCircle size={32} />
                  </motion.div>
                  <h3 className="font-bebas text-3xl text-white tracking-wide uppercase">
                    Legacy Registration <span className="text-gymLime">Initiated!</span>
                  </h3>
                  <p className="text-xs text-gray-400 mt-3 max-w-sm leading-relaxed font-light font-montserrat">
                    Thank you for applying. A certified head coach will connect with you via phone call within the next 4 business hours to book your physical evaluation.
                  </p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-8 px-6 py-2.5 bg-gymGray text-white text-xs font-bold uppercase tracking-wider rounded-xl border border-gray-700 hover:border-gymLime hover:text-gymLime transition-all cursor-pointer"
                  >
                    Submit Another Query
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <h3 className="font-bebas text-3xl text-white tracking-wide uppercase mb-6">
                    Claim Your <span className="text-gymLime">Free Trial</span> Pass
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name-input" className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                          Full Name
                        </label>
                        <input
                          id="name-input"
                          type="text"
                          name="name"
                          placeholder="Vikram Malhotra"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3.5 rounded-xl text-white glass-input text-xs"
                        />
                      </div>
                      <div>
                        <label htmlFor="email-input" className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="email-input"
                          type="email"
                          name="email"
                          placeholder="vikram@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3.5 rounded-xl text-white glass-input text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="phone-input" className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                          Phone Number
                        </label>
                        <input
                          id="phone-input"
                          type="tel"
                          name="phone"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3.5 rounded-xl text-white glass-input text-xs"
                        />
                      </div>
                      <div>
                        <label htmlFor="program-select" className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                          Select Interest
                        </label>
                        <select
                          id="program-select"
                          name="program"
                          value={formData.program}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-xl text-white glass-input text-xs select:bg-gymCard"
                        >
                          <option className="bg-gymCard" value="Strength Training">Strength Training</option>
                          <option className="bg-gymCard" value="Weight Loss">Weight Loss / Fat Burn</option>
                          <option className="bg-gymCard" value="CrossFit">CrossFit Stamina</option>
                          <option className="bg-gymCard" value="Cardio Elite">Cardio Elite</option>
                          <option className="bg-gymCard" value="Personal Coach">1-on-1 Personal Coach</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message-textarea" className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">
                        Your Fitness Goals (Optional)
                      </label>
                      <textarea
                        id="message-textarea"
                        name="message"
                        rows="4"
                        placeholder="Tell us what you want to achieve (e.g. lose 10kg, build muscle, improve mobility)..."
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 rounded-xl text-white glass-input text-xs resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      className="w-full py-4 bg-gymLime text-black font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-white hover:shadow-lime-glow transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formStatus === 'submitting' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          Processing Application...
                        </>
                      ) : (
                        <>
                          Submit Application
                          <Send size={12} />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
