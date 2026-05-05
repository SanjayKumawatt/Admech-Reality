import React from 'react';
import { motion } from 'framer-motion';
import { 
  Database, Network, Shield, Server, 
  Cpu, ArrowRight, Code2, LockKeyhole, Layers,
  Workflow, GitMerge, Activity, Webhook, MonitorCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Architecture = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-20">
      
      {/* HERO SECTION - Technical Overview */}
      <section className="relative bg-[#1a2b4c] text-white py-24 overflow-hidden border-b-4 border-[#e11d48]">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1920&q=80" 
            alt="Modern Architecture Blueprint" 
            className="w-full h-full object-cover mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a2b4c] via-[#1a2b4c]/90 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              The Structural Framework of ADMECH REALTY
            </h1>
            
            <div className="space-y-6 text-lg text-blue-100/90 leading-relaxed">
              <p>
                Building a unified ecosystem for the real estate sector requires moving away from fragmented, off-the-shelf software. We are engineering a native, purpose-built architecture designed specifically for the data hierarchies of property management, broker networks, and developer operations.
              </p>
              <p>
                This document outlines the planned infrastructure, data routing logic, integration capabilities, and technical commitments that will form the core of the ADMECH REALTY platform upon its official deployment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Core System Logic */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Content Side */}
            <div>
              <div className="text-[#c9a227] font-bold tracking-wider uppercase text-sm mb-3">01. Data Topology</div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Centralised Single-Node Architecture</h2>
              <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
                <p>
                  The historical problem in real estate operations is data duplication. A developer updates pricing in one spreadsheet, while a broker references an outdated PDF. 
                </p>
                <p>
                  To eliminate this, the ADMECH REALTY database is being structured around a <strong>Single Node Topology</strong>. When the platform is launched, every property unit, lead profile, and transaction record will exist as a single logical entity within the system.
                </p>
                <p>
                  Instead of copying data between the Developer Module and the Broker Module, both interfaces will read from and write to this central core. This planned architecture aims to ensure that when a unit is marked as 'Sold' by the developer, it will instantly disappear from the broker's available inventory pool.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <Database className="text-[#e11d48] mb-3" size={28} />
                  <div className="font-bold text-slate-900 mb-1">Relational Mapping</div>
                  <div className="text-sm text-slate-600">Connecting leads directly to specific inventory nodes.</div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                  <Network className="text-[#e11d48] mb-3" size={28} />
                  <div className="font-bold text-slate-900 mb-1">State Management</div>
                  <div className="text-sm text-slate-600">Synchronising UI components across all active user sessions.</div>
                </div>
              </div>
            </div>

            {/* Image Side */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-100 to-slate-50 rounded-2xl transform rotate-3"></div>
              <img 
                src="https://images.pexels.com/photos/6466141/pexels-photo-6466141.jpeg" 
                alt="Server Infrastructure Concept" 
                className="relative rounded-2xl shadow-xl w-full object-cover h-[500px]"
              />
              {/* Status Box overlaying image */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-[#0f172a] p-6 rounded-xl shadow-2xl border border-[#c9a227]/30 max-w-xs"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-3 h-3 rounded-full bg-[#e11d48] animate-pulse"></div>
                  <span className="text-white font-semibold text-sm">Development Status</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Core database schemas and state management protocols are currently undergoing internal structuring.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 2: Event-Driven Routing (Process Flow) */}
      <section className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-[#c9a227] font-bold tracking-wider uppercase text-sm mb-3">02. Lead Processing Logic</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              Proposed Event-Driven Routing Pipeline
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              We are engineering a logic-based pipeline designed to process incoming data autonomously. This planned workflow aims to reduce manual intervention when assigning leads to appropriate brokers or internal sales teams.
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2 z-0"></div>
            
            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: "01", title: "Ingestion", desc: "Capturing data from landing pages, social forms, and direct API posts into a unified queue." },
                { step: "02", title: "Sanitisation", desc: "System logic to filter duplicate entries and format contact details automatically." },
                { step: "03", title: "Qualification", desc: "Applying predefined developer rules to categorize leads based on budget and intent." },
                { step: "04", title: "Distribution", desc: "Routing the qualified data packet to the designated broker interface in real-time." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
                  <div className="bg-[#1a2b4c] text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-6 shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: Modular Integration (API) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-40 flex flex-col justify-center">
                    <Webhook className="text-[#e11d48] mb-3" size={32} />
                    <div className="font-bold text-slate-900">Webhooks</div>
                    <div className="text-xs text-slate-500 mt-1">Planned external triggers</div>
                  </div>
                  <div className="bg-[#1a2b4c] p-6 rounded-xl shadow-lg h-48 flex flex-col justify-center text-white">
                    <GitMerge className="text-[#c9a227] mb-3" size={32} />
                    <div className="font-bold text-lg">RESTful Endpoints</div>
                    <div className="text-xs text-blue-200 mt-2">Structuring architecture for future ERP and CRM integrations.</div>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-white p-6 rounded-xl border border-[#c9a227]/30 shadow-sm h-48 flex flex-col justify-center">
                    <Code2 className="text-[#1a2b4c] mb-3" size={32} />
                    <div className="font-bold text-slate-900">Developer API</div>
                    <div className="text-xs text-slate-500 mt-2">Documentation and sandboxes currently in drafting phase.</div>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-40 flex flex-col justify-center">
                    <Activity className="text-[#e11d48] mb-3" size={32} />
                    <div className="font-bold text-slate-900">Rate Limiting</div>
                    <div className="text-xs text-slate-500 mt-1">Planned traffic control</div>
                  </div>
                </div>
             </div>
          </div>
          <div className="lg:w-1/2">
            <div className="text-[#c9a227] font-bold tracking-wider uppercase text-sm mb-3">03. Interoperability</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              API-First Integration Framework
            </h2>
            <div className="space-y-6 text-slate-600 leading-relaxed text-lg mb-8">
              <p>
                Modern real estate developers already utilize established tools for accounting, digital marketing, and construction management. ADMECH REALTY is not designed to operate in isolation.
              </p>
              <p>
                Our engineering team is structuring the platform with an <strong>API-First approach</strong>. This means the core functionality is being built primarily as a set of programmatic endpoints.
              </p>
              <p>
                Upon launch, this architecture is targeted to allow enterprise clients to securely push marketing leads directly into our platform, or extract closed-transaction data into their existing financial systems without manual export/import processes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Security & Compliance Commitment */}
      <section className="py-24 bg-[#1a2b4c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-[#c9a227] font-bold tracking-wider uppercase text-sm mb-3">04. Infrastructure Integrity</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Security & Infrastructure Commitments</h2>
            <p className="text-blue-200 text-lg leading-relaxed">
              We recognize the sensitive nature of real estate financial data and client information. While the platform is in development, our engineering roadmap includes strict adherence to established security protocols upon deployment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#1e325c] border border-blue-800/50 p-8 rounded-xl hover:bg-[#1e325c]/80 transition-colors">
              <LockKeyhole className="text-[#e11d48] mb-6" size={36} />
              <h3 className="text-xl font-bold mb-4">Planned Encryption Standards</h3>
              <p className="text-blue-100/80 leading-relaxed text-sm">
                Our technical blueprint dictates that all user data, transaction records, and communication logs will be subjected to strict encryption practices, both in transit across the network and at rest within our servers.
              </p>
            </div>

            <div className="bg-[#1e325c] border border-blue-800/50 p-8 rounded-xl hover:bg-[#1e325c]/80 transition-colors">
              <Shield className="text-[#c9a227] mb-6" size={36} />
              <h3 className="text-xl font-bold mb-4">Role-Based Access Control</h3>
              <p className="text-blue-100/80 leading-relaxed text-sm">
                The architecture is being designed with granular permission structures. A broker will only see leads assigned to them, while a developer retains master oversight. This structural isolation is intended to prevent unauthorized data access.
              </p>
            </div>

            <div className="bg-[#1e325c] border border-blue-800/50 p-8 rounded-xl hover:bg-[#1e325c]/80 transition-colors">
              <Server className="text-[#e11d48] mb-6" size={36} />
              <h3 className="text-xl font-bold mb-4">Cloud Redundancy Strategy</h3>
              <p className="text-blue-100/80 leading-relaxed text-sm">
                To prepare for high-volume traffic during property launches, the system's deployment strategy involves distributed cloud architecture aimed at minimizing downtime and ensuring operational continuity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 5: Scalability Goals */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0f172a] rounded-3xl p-12 overflow-hidden relative border border-[#c9a227]/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#e11d48]/10 blur-3xl rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#c9a227]/10 blur-3xl rounded-full"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="md:w-1/2">
                <h2 className="text-3xl font-bold text-white mb-4">Engineering for Scale</h2>
                <p className="text-slate-400 text-lg leading-relaxed mb-6">
                  Real estate platforms must handle significant load spikes during new project announcements. Our architecture is being designed with horizontal scaling principles to maintain UI responsiveness regardless of active user counts.
                </p>
                <div className="flex items-center gap-3 text-sm text-[#c9a227] font-semibold uppercase tracking-wide">
                  <MonitorCheck size={18} />
                  Performance Targets Defined
                </div>
              </div>
              
              <div className="md:w-1/2 w-full grid grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-sm text-center">
                  <div className="text-3xl font-bold text-white mb-1">Async</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">Processing Design</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-sm text-center">
                  <div className="text-3xl font-bold text-white mb-1">Stateless</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">Server Architecture</div>
                </div>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-sm text-center col-span-2">
                  <div className="text-xl font-bold text-white mb-1">Microservices Approach</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider">For planned modular expansion</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Discuss Our Technical Roadmap</h2>
          <p className="text-slate-600 text-lg mb-8">
            If you represent a real estate developer or a large brokerage and want to understand how our upcoming architecture can be tailored to your specific operational workflows, reach out to our engineering team.
          </p>
          <Link 
            to="/register" 
            className="inline-flex justify-center items-center gap-2 bg-[#1a2b4c] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#e11d48] transition-colors duration-300 shadow-lg"
          >
            Register Early Interest
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      
    </div>
  );
};

export default Architecture;