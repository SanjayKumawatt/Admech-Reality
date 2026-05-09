import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, ArrowRight, ShieldCheck, 
  Zap, BarChart3, Mail, Phone, 
  Building2, User, MapPin 
} from 'lucide-react';

const Demo = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    role: 'Developer Dashboard',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for form submission
    console.log("Demo Request Submitted:", formData);
    setIsSubmitted(true);
  };

  return (
    <div className="bg-white min-h-screen pt-20">
      <section className="py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Left Side: Trust Points & Contact Info */}
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-blue-600/10 text-blue-700 text-xs font-bold tracking-wide uppercase mb-6 border border-blue-600/20">
                <Zap size={14} />
                Enterprise Walkthrough
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-[#0f172a] mb-6 leading-tight">
                Experience the Future of <br/> Real Estate Ops
              </h1>
              
              <div className="space-y-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="text-emerald-500" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0f172a]">Live System Audit</h3>
                    <p className="text-slate-500 text-sm">See how our core engine handles complex unit hierarchies and inventory states in real-time.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                    <BarChart3 className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0f172a]">Data Integrity Verification</h3>
                    <p className="text-slate-500 text-sm">Explore our secure attribution logs that protect broker-client relationships.</p>
                  </div>
                </div>
              </div>

              {/* Official Contact Info Block */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Direct Communication</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="text-blue-600 shrink-0" size={20} />
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase">Official Email</div>
                      <a href="mailto:contact@admechrealtech.in" className="text-[#0f172a] font-medium hover:text-blue-600 transition-colors">
                        contact@admechrealtech.in
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="text-[#e11d48] shrink-0" size={20} />
                    <div>
                      <div className="text-xs font-bold text-slate-500 uppercase">Registered Address</div>
                      <address className="text-[#0f172a] font-medium not-italic leading-relaxed">
                        37, Heena Palace, Khajrana,<br />
                        Indore, Madhya Pradesh,<br />
                        India, 452016
                      </address>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Professional Form / Success State */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-2xl border border-slate-200">
                
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.div
                      key="demo-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <h2 className="text-2xl font-bold text-[#0f172a] mb-8">Platform Onboarding</h2>
                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                              <input 
                                required
                                type="text" 
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-800"
                                placeholder="Enter your name"
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Corporate Email</label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                              <input 
                                required
                                type="email" 
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-800"
                                placeholder="name@company.com"
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                              <input 
                                required
                                type="tel" 
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-800"
                                placeholder="+91 00000 00000"
                                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase">Company Name</label>
                            <div className="relative">
                              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                              <input 
                                required
                                type="text" 
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-800"
                                placeholder="Your Organization"
                                onChange={(e) => setFormData({...formData, company: e.target.value})}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Module of Interest</label>
                          <select 
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3 px-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-800"
                            onChange={(e) => setFormData({...formData, role: e.target.value})}
                          >
                            <option>Developer Dashboard</option>
                            <option>Broker Interface</option>
                            <option>System Integration / API</option>
                            <option>Full Platform Walkthrough</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-500 uppercase">Operational Message (Optional)</label>
                          <textarea 
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg py-3 px-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-slate-800 h-28"
                            placeholder="Briefly describe your current technical challenges..."
                            onChange={(e) => setFormData({...formData, message: e.target.value})}
                          ></textarea>
                        </div>

                        <button 
                          type="submit"
                          className="w-full bg-[#1e40af] text-white font-bold py-4 rounded-lg hover:bg-[#0f172a] transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-900/20"
                        >
                          Request Live Walkthrough
                          <ArrowRight size={20} />
                        </button>
                      </form>
                    </motion.div>
                  ) : (
                    /* CUSTOM SUCCESS UI - No Browser Alerts used */
                    <motion.div
                      key="success-state"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 flex flex-col items-center text-center"
                    >
                      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6 border-2 border-emerald-500">
                        <CheckCircle2 className="text-emerald-500" size={40} />
                      </div>
                      <h2 className="text-3xl font-extrabold text-[#0f172a] mb-4">Request Logged</h2>
                      <p className="text-slate-600 text-lg leading-relaxed max-w-sm mb-8">
                        Thank you. Your request for a platform walkthrough has been successfully logged. Our onboarding team will contact you at your registered email within 24 hours.
                      </p>
                      <button 
                        onClick={() => setIsSubmitted(false)}
                        className="text-blue-600 font-bold hover:underline"
                      >
                        Send another request
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Demo;