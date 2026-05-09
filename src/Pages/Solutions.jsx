import React from 'react';
import { motion } from 'framer-motion';
import { 
  Lightbulb, Layers, Zap, Target, 
  ArrowRight, Blocks, ShieldCheck, 
  LineChart, CheckCircle2 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Solutions = () => {
  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* UNIQUE HERO: Wide Corporate Banner */}
      <section className="relative bg-[#0f172a] text-white py-24 lg:py-32 overflow-hidden border-b-4 border-[#1e40af]">
        {/* Matte Background Elements - Removed excessive blurs for a cleaner look */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#1e293b] transform -skew-x-12 opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-8 max-w-4xl">
            Targeted Solutions for <br />
            <span className="text-blue-500">Complex Operations</span>
          </h1>
          
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed mb-10">
            Generic software creates friction. ADMECH REALTY provides specialized modules designed to solve the exact operational bottlenecks faced by modern property developers and channel partners today.
          </p>

          <Link 
            to="/demo" 
            className="inline-flex justify-center items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-500 transition-all duration-300 shadow-lg"
          >
            Book a Solution Demo
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* SECTION 1: Sector Challenge Blocks (Active Solutions) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-4">Solving Core Industry Bottlenecks</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              We don't just digitize processes; we restructure them for efficiency. Our platform delivers native solutions to these critical operational challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Layers className="text-[#1e40af]" size={28} />,
                challenge: "Data Fragmentation",
                solution: "Using a centralized database topology, our platform ensures that inventory updates made by developers instantly sync to all connected broker interfaces, eliminating version control errors."
              },
              {
                icon: <Zap className="text-[#e11d48]" size={28} />,
                challenge: "Lead Leakage",
                solution: "We deploy automated ingestion pipelines that capture leads from all digital sources, formatting and routing them to available agents in real-time to minimize response latency."
              },
              {
                icon: <ShieldCheck className="text-[#c9a227]" size={28} />,
                challenge: "Client Ownership Disputes",
                solution: "To maintain trust in channel sales, the architecture uses verified digital attribution tags. Once a broker registers a client, the system secures that relationship to prevent cross-claiming."
              },
              {
                icon: <Blocks className="text-[#1e40af]" size={28} />,
                challenge: "Siloed Communication",
                solution: "Our platform provides token-authenticated chat and notification modules natively. This ensures all critical communication is secure, logged, and accessible within the transaction context."
              },
              {
                icon: <Target className="text-[#e11d48]" size={28} />,
                challenge: "Unqualified Traffic",
                solution: "The system features rigorous pre-qualification algorithms that filter inquiries based on budget and property type before they ever reach a sales agent’s active queue."
              },
              {
                icon: <LineChart className="text-[#c9a227]" size={28} />,
                challenge: "Opaque Financial Tracking",
                solution: "Our financial dashboards provide developers and brokers with absolute visibility into projected cash flows, payment milestones, and verified commission schedules."
              }
            ].map((block, idx) => (
               <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-400 transition-all">
                <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 border border-slate-100">
                  {block.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] mb-2 border-b border-slate-100 pb-2">Challenge: {block.challenge}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-4">
                  <span className="font-bold text-blue-700">The Solution:</span> {block.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Stance-Based Prose */}
      <section className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Sticky Heading */}
            <div className="lg:w-1/3">
              <div className="sticky top-32">
                <div className="text-[#e11d48] font-bold tracking-wider uppercase text-sm mb-3">Our Core Stance</div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] leading-tight mb-6">
                  Why Native Architecture Matters
                </h2>
                <div className="w-16 h-1 bg-[#c9a227]"></div>
              </div>
            </div>

            {/* Right Heavy Text */}
            <div className="lg:w-2/3 space-y-8 text-lg text-slate-600 leading-relaxed">
              <p>
                Many real estate firms attempt to force their complex operations into off-the-shelf CRM software originally built for generic retail or B2B sales. This approach inevitably leads to customization limits, clunky workarounds, and poor user adoption.
              </p>
              <p>
                <strong>ADMECH REALTY</strong> approaches software differently. We understand that selling property involves deep hierarchical data-projects contain towers, towers contain floors, floors contain units, and each unit features dynamic pricing and specific payment schedules.
              </p>
              <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-200 my-8">
                <h3 className="text-xl font-bold text-[#0f172a] mb-4">The Purpose-Built Approach</h3>
                <p className="text-slate-600 text-base">
                  By building the platform specifically for real estate from the ground up, we have structured the database schemas to naturally mirror how developers and brokers actually work. This native integration reduces the onboarding curve and completely eliminates the need for third-party spreadsheet patches.
                </p>
              </div>
              <p>
                Furthermore, security and scalability are core features of our architecture. Our systems prioritize cloud-based redundancy and strict role-based access controls, ensuring that enterprise-level data remains isolated and protected at all times.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Use Case Profiling */}
      <section className="py-24 bg-[#0f172a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Deployed for Ecosystem Leaders</h2>
            <p className="text-blue-200 max-w-2xl mx-auto text-lg">
              Our platform supports distinct operational profiles, providing the specific tools required by each industry stakeholder.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {/* Profile 1 */}
            <div className="bg-[#1e293b] border border-slate-700 p-8 md:p-10 rounded-2xl flex flex-col md:flex-row items-center gap-8 hover:bg-[#1e325c] transition-colors">
              <div className="md:w-1/4">
                <h3 className="text-2xl font-bold text-white mb-2">Enterprise Developers</h3>
                <div className="text-[#c9a227] text-sm font-semibold uppercase tracking-wide">Primary Interface</div>
              </div>
              <div className="md:w-3/4">
                <p className="text-blue-100 leading-relaxed mb-4">
                  For builders managing multiple active projects. The developer suite provides master control over unit releases, broker network distribution, and real-time marketing analytics across the entire project lifecycle.
                </p>
                <div className="flex gap-4">
                  <span className="inline-flex items-center gap-1.5 text-sm text-blue-300"><CheckCircle2 size={16} className="text-[#e11d48]" /> Master Inventory Sync</span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-blue-300"><CheckCircle2 size={16} className="text-[#e11d48]" /> Network Oversight</span>
                </div>
              </div>
            </div>

            {/* Profile 2 */}
            <div className="bg-[#1e293b] border border-slate-700 p-8 md:p-10 rounded-2xl flex flex-col md:flex-row items-center gap-8 hover:bg-[#1e325c] transition-colors">
              <div className="md:w-1/4">
                <h3 className="text-2xl font-bold text-white mb-2">Channel Brokerages</h3>
                <div className="text-[#c9a227] text-sm font-semibold uppercase tracking-wide">Channel Interface</div>
              </div>
              <div className="md:w-3/4">
                <p className="text-blue-100 leading-relaxed mb-4">
                  For agencies managing high lead volumes and sales teams. Our broker module automates lead routing based on capacity and instantly matches client profiles with available developer inventory.
                </p>
                <div className="flex gap-4">
                  <span className="inline-flex items-center gap-1.5 text-sm text-blue-300"><CheckCircle2 size={16} className="text-[#e11d48]" /> Lead Routing Logic</span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-blue-300"><CheckCircle2 size={16} className="text-[#e11d48]" /> Instant Client Matching</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-slate-50 py-24 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-6">Request a System Consultation</h2>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed">
            Every real estate organization operates differently. Contact our team to see how the ADMECH REALTY architecture is tailored to align with your specific sales workflows and integration requirements.
          </p>
          <Link 
            to="/demo" 
            className="inline-flex justify-center items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all duration-300 shadow-xl"
          >
            Schedule a Live Demo
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Solutions;