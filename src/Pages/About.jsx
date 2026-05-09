import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, MapPin, Calendar, Scale, 
  ArrowRight, ShieldCheck, Target, Lightbulb 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Company = () => {
  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* UNIQUE HERO: Industry/City Gap Opener */}
      <section className="bg-[#f8fafc] py-24 lg:py-32 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0f172a] leading-tight mb-8">
              Indore's skyline is evolving rapidly. <br/>
              Its operational infrastructure must evolve with it.
            </h1>
            
            <div className="space-y-6 text-xl text-slate-600 leading-relaxed max-w-3xl">
              <p>
                As Tier-2 cities across India experience unprecedented real estate growth, the underlying systems managing these developments remain stuck in the past. Developers and channel partners are building the cities of tomorrow using disconnected spreadsheets and legacy chat applications.
              </p>
              <p>
                <strong>ADMECH REALTY PRIVATE LIMITED</strong> was formed specifically to bridge this digital gap. We are not iterating on old software; we have built and deployed a native ecosystem from the ground up that standardizes how property data flows between builders and brokers in real-time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Mission & Development Stance */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Image Side */}
            <div className="relative">
              <div className="absolute -inset-4 bg-slate-100 rounded-3xl transform -rotate-2"></div>
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80" 
                alt="Corporate Architecture" 
                className="relative rounded-2xl shadow-xl w-full object-cover h-[500px]"
              />
            </div>

            {/* Content Side */}
            <div className="lg:pl-8">
              <h2 className="text-3xl font-bold text-[#0f172a] mb-6">Our Infrastructure Philosophy</h2>
              <div className="space-y-8">
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 border border-blue-100">
                    <ShieldCheck className="text-[#1e40af]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0f172a] mb-2">Technical Transparency</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      We believe in radical operational transparency. ADMECH REALTY focuses entirely on delivering robust, enterprise-grade product architecture. We do not rely on fabricated legacies or marketing buzzwords; instead, we let the performance, speed, and reliability of our active platform speak for itself.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#e11d48]/10 rounded-xl flex items-center justify-center shrink-0 border border-[#e11d48]/20">
                    <Scale className="text-[#e11d48]" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0f172a] mb-2">Architectural Integrity</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      We operate a system where data security and workflow automation are native, not patched on. The platform is actively structured to process high-volume transaction tracking across the entire real estate lifecycle without compromising speed, accuracy, or reliability.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: Mandatory Corporate Registry Block */}
      <section className="py-24 bg-[#1a2b4c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Corporate Registry Information</h2>
            <p className="text-blue-200">Official incorporation and registration details for ADMECH REALTY.</p>
          </div>

          <div className="bg-[#0f172a] border border-[#1e40af] rounded-2xl max-w-4xl mx-auto p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#e11d48]/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10 pb-10 border-b border-blue-900/50">
              <div>
                <div className="text-[#c9a227] text-sm font-bold uppercase tracking-wider mb-2">Registered Entity</div>
                <h3 className="text-2xl font-extrabold text-white">ADMECH REALTY PRIVATE LIMITED</h3>
              </div>
            </div>

            <div className="relative z-10 grid md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <MapPin className="text-[#e11d48] shrink-0 mt-1" size={24} />
                <div>
                  <div className="text-sm font-semibold text-blue-200 mb-1">Registered Address</div>
                  <address className="text-slate-300 text-sm not-italic leading-relaxed">
                    37, Heena Palace, Khajrana,<br />
                    Indore, Indore,<br />
                    Madhya Pradesh,<br />
                    India, 452016
                  </address>
                </div>
              </div>

              <div className="flex gap-4">
                <Building2 className="text-[#e11d48] shrink-0 mt-1" size={24} />
                <div>
                  <div className="text-sm font-semibold text-blue-200 mb-1">Corporate Mandate</div>
                  <div className="text-slate-300 text-sm leading-relaxed">
                    Real estate activities with own or leased property. Operating and deploying digital infrastructure for the property ecosystem.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION - Specifically Named Button */}
      <section className="bg-slate-50 py-24 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#0f172a] mb-6">Want to see the platform in action?</h2>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed">
            Whether you are a developer looking to integrate scalable solutions or a broker wanting rapid system onboarding, our team is available to demonstrate the platform's full operational capabilities.
          </p>
          <Link 
            to="/demo" 
            className="inline-flex justify-center items-center gap-2 bg-[#1e40af] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#0f172a] transition-all duration-300 shadow-lg"
          >
            Book a Demo
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Company;