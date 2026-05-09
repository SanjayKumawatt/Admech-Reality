import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, Lock, Server, Cpu, Layers, 
  Workflow, ArrowRight, CheckCircle2, Activity, Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Platform = () => {
  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* HERO SECTION: Hardcore Operational Vibe */}
      <section className="bg-[#0f172a] text-white py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)`, backgroundSize: '30px 30px' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold mb-6">
                <Activity size={16} />
                System Active & Operational
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                The Central Engine for Real Estate Operations
              </h1>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                ADMECH REALTY operates a centralized, cloud-native infrastructure that eliminates fragmented workflows. Our platform actively processes live inventory, synchronizes broker communications, and secures transaction data in real-time.
              </p>
              <div className="flex gap-4">
                <Link to="/demo" className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
                  Request Platform Access
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            
            <div className="lg:w-1/2 w-full">
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
                <img 
                  src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Platform Operations Dashboard" 
                  className="w-full h-full object-cover opacity-90"
                />
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE MODULES SECTION */}
      <section className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Deployed Software Modules</h2>
            <p className="text-lg text-slate-600">
              Our architecture is divided into specific, highly optimized operational modules designed to handle discrete real estate processes without system bloat.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Module 1 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Layers className="text-blue-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Dynamic Inventory Matrix</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                A live-updating ledger that maintains the exact status of every unit across multiple projects. When a unit is blocked or sold, the system instantly propagates this change to all connected broker dashboards, eliminating double-bookings and outdated pricing.
              </p>
              <ul className="space-y-3">
                {["Real-time availability toggles", "Automated price escalation logic", "Bulk inventory allocation limits"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="text-blue-500" size={18} /> {feature}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Module 2 */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white p-10 rounded-2xl border border-slate-200 shadow-sm">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Workflow className="text-blue-600" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Intelligent Lead Routing</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Our routing engine captures leads from digital campaigns and directly assigns them to the most appropriate sales representative based on pre-defined workload and conversion metrics. It enforces strict follow-up SLAs automatically.
              </p>
              <ul className="space-y-3">
                {["Zero-latency lead ingestion", "SLA-based auto-escalation", "Omnichannel communication logs"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="text-blue-500" size={18} /> {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TECHNICAL SPECIFICATIONS (Proves it's real software) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Technical Implementation</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                ADMECH REALTY is built on a modern technology stack. We prioritize zero-downtime deployments, strict data isolation between client instances, and high-performance querying for large datasets.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Server className="text-slate-400 shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Cloud-Native Infrastructure</h4>
                    <p className="text-slate-600 text-sm mt-1">Deployed across distributed server nodes ensuring 99.9% uptime. The system automatically scales computing resources during high-traffic launch events.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Lock className="text-slate-400 shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Enterprise-Grade Security</h4>
                    <p className="text-slate-600 text-sm mt-1">All data at rest and in transit is encrypted using AES-256 protocols. We implement rigorous Role-Based Access Control (RBAC) down to the field level.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Cpu className="text-slate-400 shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">RESTful API Architecture</h4>
                    <p className="text-slate-600 text-sm mt-1">Our platform is headless by design. We maintain structured API endpoints allowing developers to push and pull inventory data into existing ERP systems seamlessly.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
               {/* Minimalist matte background block */}
              <div className="absolute inset-0 bg-slate-100 rounded-2xl transform translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="Software Code and Architecture" 
                className="relative rounded-2xl shadow-md w-full object-cover h-[600px] border border-slate-200"
              />
            </div>
            
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-blue-900 py-24 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Zap className="text-blue-400 w-12 h-12 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to upgrade your infrastructure?</h2>
          <p className="text-blue-200 text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
            Stop relying on fragmented spreadsheets. Deploy a unified operating system that handles your entire real estate lifecycle from inventory creation to final possession.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/demo" 
              className="inline-flex justify-center items-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all duration-300 shadow-lg"
            >
              Book a Live Demo
              <ArrowRight size={18} />
            </Link>
            <Link 
              to="/developers" 
              className="inline-flex justify-center items-center gap-2 bg-transparent border border-blue-400/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800/50 transition-all duration-300"
            >
              View Developer Docs
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Platform;