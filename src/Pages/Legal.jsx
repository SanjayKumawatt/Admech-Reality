import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Scale, FileText, Lock, Globe, Mail, MapPin } from 'lucide-react';

const Legal = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-20">
      
      {/* HERO SECTION */}
      <section className="bg-[#0f172a] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Official Policies</h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Operational frameworks and legal compliance protocols for ADMECH REALTY PRIVATE LIMITED.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* NAVIGATION ANCHORS (Matte Style) */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {['Terms of Service', 'Privacy Policy', 'Data Security', 'Cookie Policy'].map((tab) => (
              <span key={tab} className="px-6 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold text-slate-600 shadow-sm">
                {tab}
              </span>
            ))}
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            
            {/* 1. TERMS OF SERVICE */}
            <div className="p-8 md:p-12 border-b border-slate-100">
              <div className="flex items-center gap-3 mb-6 text-[#1e40af]">
                <Scale size={28} />
                <h2 className="text-2xl font-bold text-[#0f172a]">Terms of Service</h2>
              </div>
              <div className="prose prose-slate max-w-none space-y-6 text-slate-600 leading-relaxed">
                <p>
                  By accessing the ADMECH REALTY platform, users agree to operate within the structured guidelines defined by ADMECH REALTY PRIVATE LIMITED. Our software is provided as a centralized infrastructure for real estate professional coordination.
                </p>
                <h3 className="font-bold text-[#0f172a]">Operational Access</h3>
                <p>
                  Access to the platform is reserved for verified property developers and authorized channel partners. We reserve the right to audit account activity to ensure the integrity of inventory data and lead attribution logs.
                </p>
                <h3 className="font-bold text-[#0f172a]">Intellectual Property</h3>
                <p>
                  All architectural designs, database schemas, and interface logic are the exclusive property of ADMECH REALTY. Unauthorized reverse engineering or reproduction of our proprietary workflows is strictly prohibited.
                </p>
              </div>
            </div>

            {/* 2. PRIVACY POLICY */}
            <div className="p-8 md:p-12 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3 mb-6 text-[#e11d48]">
                <Lock size={28} />
                <h2 className="text-2xl font-bold text-[#0f172a]">Privacy Policy</h2>
              </div>
              <div className="prose prose-slate max-w-none space-y-6 text-slate-600 leading-relaxed">
                <p>
                  Data privacy is built into our core architecture. We collect operational data primarily to facilitate the matching of client leads with property inventory.
                </p>
                <ul className="list-disc pl-5 space-y-3">
                  <li><strong>Data Collection:</strong> We ingest professional contact information, company registration details, and client lead parameters.</li>
                  <li><strong>Usage:</strong> Information is utilized strictly to optimize the sales cycle and maintain accurate inventory matrices.</li>
                  <li><strong>Third-Party Sharing:</strong> We do not sell user data. Data is only shared between developers and brokers as part of the transaction workflow.</li>
                </ul>
              </div>
            </div>

            {/* 3. DATA SECURITY */}
            <div className="p-8 md:p-12 border-b border-slate-100">
              <div className="flex items-center gap-3 mb-6 text-[#10b981]">
                <ShieldCheck size={28} />
                <h2 className="text-2xl font-bold text-[#0f172a]">Data Security Protocols</h2>
              </div>
              <div className="prose prose-slate max-w-none space-y-6 text-slate-600 leading-relaxed">
                <p>
                  Our system architecture implements enterprise-grade security standards. All data at rest and in transit is encrypted using current industry protocols.
                </p>
                <p>
                  We utilize Role-Based Access Control (RBAC) to ensure that inventory data and lead information are only accessible to authorized stakeholders. Our cloud infrastructure features native redundancy to prevent data loss or service interruptions.
                </p>
              </div>
            </div>

            {/* 4. CONTACT & REGISTRY */}
            <div className="p-8 md:p-12 bg-[#0f172a] text-white">
              <h2 className="text-2xl font-bold mb-8">Corporate Transparency</h2>
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <Mail className="text-blue-400 mt-1" size={20} />
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Legal Queries</div>
                      <p className="font-medium">contact@admechrealtech.in</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <MapPin className="text-blue-400 mt-1" size={20} />
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Registered Address</div>
                      <address className="not-italic text-sm text-slate-300 leading-relaxed">
                        37, Heena Palace, Khajrana,<br />
                        Indore, Madhya Pradesh,<br />
                        India, 452016
                      </address>
                    </div>
                  </div>
                </div>
                <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                  <h4 className="font-bold mb-4 flex items-center gap-2">
                    <Globe size={18} className="text-blue-400" />
                    Entity Information
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    ADMECH REALTY PRIVATE LIMITED is an incorporated entity focused on the deployment of digital real estate infrastructure. All platform operations are governed by Indian corporate laws.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <FileText className="text-slate-300 w-16 h-16 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-[#0f172a] mb-4">Need further clarification?</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            If you have questions regarding our operational terms or data handling protocols, please reach out to our legal compliance desk.
          </p>
          <a 
            href="mailto:contact@admechrealtech.in"
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-600 transition-colors"
          >
            Contact Legal Desk
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

    </div>
  );
};

export default Legal;