import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, Lock, Server, Key, 
  FileCheck, ArrowRight, EyeOff, Network 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PlatformSecurity = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-20">
      
      {/* UNIQUE HERO: Security Focus (Dark Corporate Vibe) */}
      <section className="bg-[#0f172a] text-white py-24 border-b-4 border-[#e11d48] relative overflow-hidden">
        {/* Subtle background pattern for tech feel */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#c9a227]/30 bg-[#c9a227]/10 text-[#c9a227] text-sm font-bold tracking-wide uppercase mb-6">
            <ShieldCheck size={18} />
            Infrastructure Commitment
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Architecting for <span className="text-[#4a84f6]">Data Integrity</span>
          </h1>
          
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Real estate operations involve highly sensitive financial data, client portfolios, and proprietary inventory structures. ADMECH REALTY is designing a platform where security is not a post-launch add-on, but a foundational layer of the core architecture.
          </p>
        </div>
      </section>

      {/* SECTION 1: The Three Pillars Layout (Unique Structure) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#0f172a] mb-4">Planned Security Framework</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              While our ecosystem is currently under active development, our engineering blueprint mandates strict adherence to the following structural pillars upon official deployment.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Pillar 1 */}
            <div className="bg-slate-50 border border-slate-200 p-10 rounded-2xl relative overflow-hidden group hover:border-[#1e40af] transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-bl-full -z-10 group-hover:bg-blue-200 transition-colors"></div>
              <Lock className="text-[#1e40af] mb-6" size={40} />
              <h3 className="text-2xl font-bold text-[#0f172a] mb-4">Cryptographic Standards</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                Our technical roadmap dictates that all sensitive data traversing the network will be protected using industry-standard encryption protocols. We are planning an architecture where both data-in-transit (between the user interface and our servers) and data-at-rest (within our databases) are heavily secured against unauthorized interception.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-slate-50 border border-slate-200 p-10 rounded-2xl relative overflow-hidden group hover:border-[#e11d48] transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#e11d48]/10 rounded-bl-full -z-10 group-hover:bg-[#e11d48]/20 transition-colors"></div>
              <EyeOff className="text-[#e11d48] mb-6" size={40} />
              <h3 className="text-2xl font-bold text-[#0f172a] mb-4">Tenant Data Isolation</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                A critical concern for developers is inventory exposure. The system is being architected with strict logical isolation. This planned multi-tenant structure aims to ensure that one developer's inventory and lead data can never bleed into another's workspace, maintaining absolute confidentiality.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-slate-50 border border-slate-200 p-10 rounded-2xl relative overflow-hidden group hover:border-[#c9a227] transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#c9a227]/10 rounded-bl-full -z-10 group-hover:bg-[#c9a227]/20 transition-colors"></div>
              <Key className="text-[#c9a227] mb-6" size={40} />
              <h3 className="text-2xl font-bold text-[#0f172a] mb-4">Access Governance</h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                To prevent internal data mishandling, we are building comprehensive Role-Based Access Control (RBAC) into the core. Upon launch, administrators will be able to define granular permissions, ensuring team members only access the specific modules required for their operational roles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Infrastructure & Cloud Commitment */}
      <section className="py-24 bg-[#1a2b4c] text-white border-y border-blue-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            <div className="lg:w-1/2">
              <div className="text-[#c9a227] font-bold tracking-wider uppercase text-sm mb-3">Deployment Strategy</div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Cloud-Native Resilience</h2>
              <div className="space-y-6 text-blue-100 leading-relaxed">
                <p>
                  Real estate platforms face unpredictable traffic spikes, especially during new project launches. To mitigate downtime, ADMECH REALTY is structuring its backend around a cloud-native philosophy.
                </p>
                <p>
                  Our engineering team is planning a distributed server architecture aimed at providing high availability and continuous redundancy. If a primary node experiences strain, the targeted system design will automatically route traffic to secondary environments, ensuring uninterrupted operational flow for both developers and brokers.
                </p>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#0f172a] p-6 rounded-xl border border-blue-800/50 flex flex-col items-center text-center">
                  <Server className="text-[#e11d48] mb-4" size={32} />
                  <div className="font-bold text-white mb-2">Planned Redundancy</div>
                  <div className="text-xs text-slate-400">Automated failover systems in drafting phase.</div>
                </div>
                <div className="bg-[#0f172a] p-6 rounded-xl border border-blue-800/50 flex flex-col items-center text-center mt-8">
                  <Network className="text-[#c9a227] mb-4" size={32} />
                  <div className="font-bold text-white mb-2">Traffic Load Balancing</div>
                  <div className="text-xs text-slate-400">Architecting for high-volume property launches.</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Compliance Preparedness */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-10 md:p-14 rounded-3xl shadow-xl border border-slate-200 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3 flex justify-center">
              <div className="w-32 h-32 bg-[#f8fafc] border-4 border-[#1e40af]/20 rounded-full flex items-center justify-center relative">
                <FileCheck className="text-[#1e40af]" size={48} />
                <div className="absolute top-0 right-0 w-8 h-8 bg-[#e11d48] rounded-full border-2 border-white flex items-center justify-center">
                  <ShieldCheck size={14} className="text-white" />
                </div>
              </div>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold text-[#0f172a] mb-4">Compliance Preparedness</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Operating within the Indian real estate sector requires strict adherence to data sovereignty and digital operational laws. Our core database systems are being designed to ensure all property and lead data remains hosted within approved geographic jurisdictions upon deployment, fully aligning with anticipated regulatory frameworks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-white py-20 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#0f172a] mb-6">Require Specific IT Compliance?</h2>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed">
            If your development firm has specific enterprise security questionnaires or architectural requirements, our engineering team is available for preliminary technical discussions.
          </p>
          <Link 
            to="/register" 
            className="inline-flex justify-center items-center gap-2 bg-[#1e40af] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#0f172a] transition-all duration-300 shadow-xl"
          >
            Start the Conversation
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default PlatformSecurity;