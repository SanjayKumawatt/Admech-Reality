import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Mail, Clock, Send,
  Building2, CheckCircle2, ArrowRight
} from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    role: 'Developer',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulating API call/Network request delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Optional: Reset form after some time if you want them to submit again
    }, 1500);
  };

  return (
    <div
      className="min-h-screen pt-35 pb-20 bg-cover bg-center bg-no-repeat flex flex-col items-center"
      style={{ backgroundImage: "url('https://images.pexels.com/photos/8867431/pexels-photo-8867431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }} // Preserved Pexels image
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-0"></div> {/* Translucent overlay for readability */}

      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center relative z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Register for Early Access
        </h1>
        <p className="text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed">
          ADMECH REALTY is actively consulting with industry professionals to refine our upcoming architecture. Register your details below to join the development dialogue and secure beta access upon launch.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex justify-center">
        {/* NEW UNIFIED LAYOUT CONTAINER with split panels */}
        <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row w-full max-w-5xl border border-white/20">

          {/* LEFT PANEL: Translucent Dark Blue Glass with Contact Details */}
          <div className="md:w-2/5 bg-[#1a2b4c]/80 backdrop-blur-lg p-10 text-white flex flex-col justify-center">
            <h3 className="text-3xl font-bold mb-10 border-b border-blue-800/50 pb-6">Direct Contact</h3>

            <div className="space-y-10">
              {/* Email Block - Preserved Color */}
              <div className="flex items-start gap-5">
                <Mail className="text-[#e11d48] shrink-0 mt-1" size={28} />
                <div>
                  <div className="text-sm font-semibold text-blue-200 mb-1">Email Address</div>
                  <a href="mailto:contact@admechrealtech.in" className="text-lg font-medium hover:text-blue-200 transition-colors">contact@admechrealtech.in</a>
                </div>
              </div>

              {/* Address Block - Preserved Color */}
              <div className="flex items-start gap-5">
                <MapPin className="text-[#c9a227] shrink-0 mt-1" size={28} />
                <div>
                  <div className="text-sm font-semibold text-blue-200 mb-1">Registered Office</div>
                  <address className="text-base not-italic leading-relaxed text-blue-50">
                    ADMECH REALTY PRIVATE LIMITED<br />
                    37, Heena Palace, Khajrana,<br />
                    Indore, Indore,<br />
                    Madhya Pradesh, India, 452016.
                  </address>
                </div>
              </div>

              {/* Protocol Block */}
              <div className="flex items-start gap-5 pt-8 border-t border-blue-800/50">
                <Clock className="text-blue-400 shrink-0 mt-1" size={28} />
                <div>
                  <div className="font-semibold text-white mb-2">Communication Protocol</div>
                  <div className="text-sm text-blue-200 leading-relaxed">
                    We respond within one working day. Our onboarding team will contact you to discuss your operational requirements.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Form Area with framer-motion */}
          <div className="md:w-3/5 p-10 md:p-14 relative overflow-hidden min-h-[600px] flex flex-col justify-center bg-white">

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Preserved slate labels and input styles */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="fullName" className="text-sm font-bold text-slate-700">Full Name *</label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#1e40af] focus:border-[#1e40af] outline-none transition-all bg-slate-50 focus:bg-white"
                        placeholder="Full Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-slate-700">Work Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#1e40af] focus:border-[#1e40af] outline-none transition-all bg-slate-50 focus:bg-white"
                        placeholder="Email Address"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-bold text-slate-700">Phone Number *</label>
                      {/* Preserved phone number logic would go here if specific */}
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#1e40af] focus:border-[#1e40af] outline-none transition-all bg-slate-50 focus:bg-white"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="company" className="text-sm font-bold text-slate-700">Organisation Name *</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#1e40af] focus:border-[#1e40af] outline-none transition-all bg-slate-50 focus:bg-white"
                        placeholder="Your Company Pvt Ltd"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="role" className="text-sm font-bold text-slate-700">Primary Operation *</label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#1e40af] focus:border-[#1e40af] outline-none transition-all bg-slate-50 focus:bg-white appearance-none"
                    >
                      <option value="Developer">Property Developer / Builder</option>
                      <option value="Broker">Real Estate Broker / Channel Partner</option>
                      <option value="Agency">Marketing Agency</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-slate-700">Integration Requirements</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#1e40af] focus:border-[#1e40af] outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                      placeholder="Tell us about the operational challenges you are looking to solve..."
                    ></textarea>
                  </div>

                  {/* Rule: Named CTA Button - Preserved Color */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-white transition-all duration-300 ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-[#1e40af] hover:bg-[#0f172a] shadow-lg shadow-blue-900/20 hover:shadow-xl'
                      }`}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processing Registration...
                      </span>
                    ) : (
                      <>
                        Register Early Interest
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                // Custom Success UI
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                      <CheckCircle2 className="text-green-600" size={50} />
                    </motion.div>
                  </div>
                  <h3 className="text-3xl font-bold text-[#0f172a] mb-4">Registration Received</h3>
                  <p className="text-slate-600 text-lg leading-relaxed max-w-md mb-8">
                    Thank you, <span className="font-semibold text-slate-800">{formData.fullName}</span>. Your interest in the ADMECH REALTY platform has been logged securely.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 px-6 py-4 rounded-xl mb-8 w-full max-w-sm">
                    <p className="text-sm text-slate-600">
                      Our onboarding team will review your requirements for <strong>{formData.company}</strong> and respond to <strong>{formData.email}</strong> within one working day.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({ fullName: '', email: '', phone: '', company: '', role: 'Developer', message: '' });
                    }}
                    className="text-[#1e40af] font-bold flex items-center gap-2 hover:text-[#0f172a] transition-colors"
                  >
                    Submit Another Registration <ArrowRight size={16} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;