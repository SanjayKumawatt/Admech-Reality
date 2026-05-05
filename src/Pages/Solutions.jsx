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
      
      {/* UNIQUE HERO: Wide Corporate Banner with Abstract Tech Elements */}
      <section className="relative bg-[#0f172a] text-white py-24 lg:py-32 overflow-hidden border-b-4 border-[#1e40af]">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#1e40af]/10 transform -skew-x-12"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#c9a227]/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-8 max-w-4xl">
            Targeted Solutions for <br />
            <span className="text-[#4a84f6]">Complex Operations</span>
          </h1>
          
          <p className="text-xl text-slate-300 max-w-3xl leading-relaxed mb-10">
            Generic software creates friction. ADMECH REALTY is engineering specialized modules designed to address the exact bottlenecks faced by modern property developers and channel partners.
          </p>

          <Link 
            to="/register" 
            className="inline-flex justify-center items-center gap-2 bg-white text-[#0f172a] px-8 py-4 rounded-xl font-bold hover:bg-[#e11d48] hover:text-white transition-all duration-300 shadow-xl"
          >
            Explore Integration Options
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* SECTION 1: Sector Challenge Blocks (Grid of Problems & Planned Solutions) */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-4">Engineering Around Industry Bottlenecks</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              We are not just digitizing existing processes; we are aiming to restructure them. Here is how the upcoming architecture intends to solve specific operational challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Layers className="text-[#1e40af]" size={28} />,
                challenge: "Data Fragmentation",
                solution: "By utilizing a centralized database topology, the platform will aim to ensure that inventory updates made by developers instantly sync to all connected broker interfaces, eliminating version control issues."
              },
              {
                icon: <Zap className="text-[#e11d48]" size={28} />,
                challenge: "Lead Leakage",
                solution: "We are structuring automated ingestion pipelines designed to capture leads from all digital sources, format them, and route them to available agents in real-time, reducing response latency."
              },
              {
                icon: <ShieldCheck className="text-[#c9a227]" size={28} />,
                challenge: "Client Ownership Disputes",
                solution: "To build trust in channel sales, the architecture includes planned digital attribution tags. Once a broker registers a client, the system will securely lock that relationship to prevent cross-claiming."
              },
              {
                icon: <Blocks className="text-[#1e40af]" size={28} />,
                challenge: "Siloed Communication",
                solution: "Instead of relying on external messaging apps, we are building token-authenticated chat and notification modules directly within the platform for secure, logged communication."
              },
              {
                icon: <Target className="text-[#e11d48]" size={28} />,
                challenge: "Unqualified Traffic",
                solution: "The system is being engineered with pre-qualification algorithms intended to filter inquiries based on budget and property type before they consume a sales agent's time."
              },
              {
                icon: <LineChart className="text-[#c9a227]" size={28} />,
                challenge: "Opaque Financial Tracking",
                solution: "Future deployment phases will focus on financial dashboards aimed at giving developers and brokers clear visibility into projected cash flows, payment milestones, and commission schedules."
              }
            ].map((block, idx) => (
               <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-[#1e40af]/30 transition-all">
                <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 border border-slate-100">
                  {block.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0f172a] mb-2 border-b border-slate-100 pb-2">Challenge: {block.challenge}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-4">
                  <strong>Our Approach:</strong> {block.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Stance-Based Prose (Text-Heavy for Boss, Different Structure) */}
      <section className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Sticky Heading */}
            <div className="lg:w-1/3">
              <div className="sticky top-32">
                <div className="text-[#e11d48] font-bold tracking-wider uppercase text-sm mb-3">Our Core Stance</div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] leading-tight mb-6">
                  Why Custom Architecture Matters
                </h2>
                <div className="w-16 h-1 bg-[#c9a227]"></div>
              </div>
            </div>

            {/* Right Heavy Text */}
            <div className="lg:w-2/3 space-y-8 text-lg text-slate-600 leading-relaxed">
              <p>
                Many real estate firms attempt to force their complex operations into off-the-shelf CRM software originally built for retail or generic B2B sales. This approach inevitably leads to customisation limits, clunky workarounds, and poor user adoption.
              </p>
              <p>
                <strong>ADMECH REALTY</strong> approaches software engineering differently. We understand that selling a property involves deep hierarchical data-projects contain towers, towers contain floors, floors contain units, and each unit has dynamic pricing, facing details, and payment schedules.
              </p>
              <div className="bg-[#f8fafc] p-8 rounded-2xl border border-slate-200 my-8">
                <h3 className="text-xl font-bold text-[#0f172a] mb-4">The Native Approach</h3>
                <p className="text-slate-600 text-base">
                  By building the platform specifically for real estate from the ground up, we are structuring the database schemas to naturally mirror how developers and brokers actually work. This planned native integration aims to reduce the onboarding curve and eliminate the need for third-party spreadsheet patches.
                </p>
              </div>
              <p>
                Furthermore, security and scalability cannot be an afterthought in property technology. Our engineering roadmap prioritizes cloud-based redundancy and strict access controls, ensuring that when the platform launches, enterprise data remains isolated and protected.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Use Case Profiling ("If You Are...") */}
      <section className="py-24 bg-[#0f172a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Designed For Ecosystem Leaders</h2>
            <p className="text-blue-200 max-w-2xl mx-auto text-lg">
              The platform is being architected to support distinct operational profiles within the industry.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {/* Profile 1 */}
            <div className="bg-[#1e325c] border border-[#1e40af] p-8 md:p-10 rounded-2xl flex flex-col md:flex-row items-center gap-8 hover:bg-[#1a2b4c] transition-colors">
              <div className="md:w-1/4">
                <h3 className="text-2xl font-bold text-white mb-2">Enterprise Developers</h3>
                <div className="text-[#c9a227] text-sm font-semibold uppercase tracking-wide">Primary Interface</div>
              </div>
              <div className="md:w-3/4">
                <p className="text-blue-100 leading-relaxed mb-4">
                  For builders managing multiple active projects simultaneously. The upcoming developer suite will provide master control over unit releases, broker network distribution, and high-level marketing analytics.
                </p>
                <div className="flex gap-4">
                  <span className="inline-flex items-center gap-1.5 text-sm text-blue-300"><CheckCircle2 size={16} className="text-[#e11d48]" /> Master Inventory</span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-blue-300"><CheckCircle2 size={16} className="text-[#e11d48]" /> Network Oversight</span>
                </div>
              </div>
            </div>

            {/* Profile 2 */}
            <div className="bg-[#1e325c] border border-[#1e40af] p-8 md:p-10 rounded-2xl flex flex-col md:flex-row items-center gap-8 hover:bg-[#1a2b4c] transition-colors">
              <div className="md:w-1/4">
                <h3 className="text-2xl font-bold text-white mb-2">Large Brokerages</h3>
                <div className="text-[#c9a227] text-sm font-semibold uppercase tracking-wide">Channel Interface</div>
              </div>
              <div className="md:w-3/4">
                <p className="text-blue-100 leading-relaxed mb-4">
                  For agencies managing high volumes of leads and large sales teams. The planned broker module aims to automate lead routing based on agent capacity and instantly match client profiles with available developer stock.
                </p>
                <div className="flex gap-4">
                  <span className="inline-flex items-center gap-1.5 text-sm text-blue-300"><CheckCircle2 size={16} className="text-[#e11d48]" /> Lead Routing Logic</span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-blue-300"><CheckCircle2 size={16} className="text-[#e11d48]" /> Instant Matching</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-slate-50 py-24 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-6">Discuss Your Specific Requirements</h2>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed">
            Every organization operates uniquely. Contact our engineering team to understand how ADMECH REALTY's upcoming architecture can be tailored to align with your specific sales workflows and integration needs.
          </p>
          <Link 
            to="/register" 
            className="inline-flex justify-center items-center gap-2 bg-[#1e40af] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#0f172a] transition-colors duration-300 shadow-xl"
          >
            Start the Conversation
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Solutions;