import React from 'react';
import { motion } from 'framer-motion';
import { 
  Building, LayoutDashboard, Share2, PieChart, 
  ArrowRight, Target, KeySquare, Users, BarChart3, ChevronRight 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Developers = () => {
  return (
    <div className="bg-slate-50 min-h-screen pt-20">
      
      {/* UNIQUE HERO: Overlapping Card Layout */}
      <section className="relative bg-[#1a2b4c] pt-24 pb-32 lg:pb-48 px-4 sm:px-6 lg:px-8 border-b-8 border-[#c9a227]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541888081-309d93bb074c?auto=format&fit=crop&w=1920&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-8 max-w-4xl">
            Command Central for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-[#e11d48]">Property Developers</span>
          </h1>
          
          <p className="text-xl text-blue-100 max-w-2xl leading-relaxed mb-10">
            We are engineering a master interface designed to give property builders total oversight over their inventory, broker distribution, and lead routing.
          </p>

          <Link 
            to="/register" 
            className="inline-flex justify-center items-center gap-2 bg-white text-[#1a2b4c] px-8 py-4 rounded-xl font-bold hover:bg-[#e11d48] hover:text-white transition-colors duration-300 shadow-xl"
          >
            Register Developer Interest
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* OVERLAPPING IMAGE SECTION (Different Structure from Architecture) */}
      <section className="relative z-20 -mt-24 lg:-mt-32 max-w-6xl mx-auto px-4 mb-24">
        <div className="bg-white p-4 rounded-3xl shadow-2xl border border-slate-200">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80" 
            alt="Real Estate Development Project" 
            className="w-full h-[400px] object-cover rounded-2xl"
          />
        </div>
      </section>

      {/* SECTION 1: The Operational Gap (Text Heavy & Structural) */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="text-3xl font-bold text-slate-900 leading-snug sticky top-32">
                Addressing the Visibility Gap in Project Management
              </h2>
            </div>
            <div className="lg:w-2/3 space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                Property developers frequently operate with fragmented visibility. Managing large-scale residential or commercial projects means coordinating with hundreds of external brokers, tracking thousands of leads, and maintaining an ever-changing inventory list across multiple phases.
              </p>
              <p>
                ADMECH REALTY is structuring a dedicated Developer Environment aimed at consolidating these operations. Rather than relying on static communication methods, the planned platform will provide developers with a dynamic master dashboard.
              </p>
              <p>
                Upon launch, this architecture will allow development firms to push inventory updates, track broker performance, and ingest digital leads through a single, unified gateway.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Vertical Staggered Features (Unique Layout) */}
      <section className="py-24 bg-[#1a2b4c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Planned Developer Capabilities</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">Detailed overview of the functional modules currently under development for the builder dashboard.</p>
          </div>

          <div className="space-y-24">
            
            {/* Feature Block 1 - Image Right */}
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2 space-y-6">
                <div className="w-14 h-14 bg-[#e11d48]/20 rounded-2xl flex items-center justify-center border border-[#e11d48]/50">
                  <LayoutDashboard className="text-[#e11d48]" size={28} />
                </div>
                <h3 className="text-3xl font-bold">Master Inventory Control</h3>
                <p className="text-blue-100/80 leading-relaxed text-lg">
                  Managing unit availability across towers and phases requires exact precision. We are building a hierarchical inventory module that will allow developers to define projects, towers, floors, and individual units.
                </p>
                <ul className="space-y-3 pt-4">
                  {[
                    "Dynamic pricing adjustments based on demand",
                    "Real-time holding and releasing of units",
                    "Automated blocking upon payment initiation"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-blue-200">
                      <ChevronRight className="text-[#c9a227] shrink-0 mt-1" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="bg-[#0f172a] rounded-2xl p-6 border border-blue-900/50 shadow-2xl relative">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#e11d48] to-blue-600 rounded-2xl blur opacity-20"></div>
                  <img src="https://images.unsplash.com/photo-1460472178825-e5240623afd5?auto=format&fit=crop&w=800&q=80" alt="Inventory Management Concept" className="rounded-xl relative z-10 w-full object-cover h-64 opacity-80" />
                </div>
              </div>
            </div>

            {/* Feature Block 2 - Image Left */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16">
              <div className="lg:w-1/2 space-y-6">
                <div className="w-14 h-14 bg-[#c9a227]/20 rounded-2xl flex items-center justify-center border border-[#c9a227]/50">
                  <Share2 className="text-[#c9a227]" size={28} />
                </div>
                <h3 className="text-3xl font-bold">Broker Network Distribution</h3>
                <p className="text-blue-100/80 leading-relaxed text-lg">
                  Developers rely heavily on channel partners. The upcoming architecture is being designed to facilitate direct distribution of project collateral, pricing sheets, and availability to an authorized broker network directly through the platform.
                </p>
                <ul className="space-y-3 pt-4">
                  {[
                    "Centralised digital brochure distribution",
                    "Broker-specific lead protection mechanisms",
                    "Tiered commission structure tracking"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-blue-200">
                      <ChevronRight className="text-[#e11d48] shrink-0 mt-1" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="bg-[#0f172a] rounded-2xl p-6 border border-blue-900/50 shadow-2xl relative">
                   <div className="absolute -inset-1 bg-gradient-to-r from-[#c9a227] to-[#e11d48] rounded-2xl blur opacity-20"></div>
                  <img src="https://images.pexels.com/photos/7567563/pexels-photo-7567563.jpeg" alt="Network Distribution Concept" className="rounded-xl relative z-10 w-full object-cover h-64 opacity-80" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Data Analytics Grid (Heavy Information) */}
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Planned Reporting & Analytics</h2>
            <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
              Future releases of the ADMECH REALTY platform will aim to include comprehensive analytics. We are structuring data models intended to provide developers with clear, actionable insights regarding sales velocity and campaign ROI.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl hover:border-[#e11d48] transition-colors">
              <Users className="text-[#e11d48] mb-5" size={32} />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Lead Source Tracking</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Engineering tracking algorithms designed to identify which digital campaigns or specific channel partners are generating the highest quality conversions.
              </p>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl hover:border-[#c9a227] transition-colors">
              <KeySquare className="text-[#c9a227] mb-5" size={32} />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Unit Velocity Metrics</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Planned dashboards will monitor the time-on-market for specific unit configurations, aiming to help developers optimize pricing strategies for subsequent phases.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl hover:border-[#e11d48] transition-colors">
              <BarChart3 className="text-[#e11d48] mb-5" size={32} />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Financial Projections</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Structuring integration points to track payment schedules against projected revenue, providing a consolidated view of expected cash flow from booked inventory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Specifically for Developers */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-white shadow-xl rounded-full flex items-center justify-center mx-auto mb-8 border border-slate-100">
            <Target className="text-[#1a2b4c]" size={32} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Partner With Our Engineering Team</h2>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed">
            We are actively consulting with leading developers to shape the final architecture of this module. If you want to ensure the platform accommodates your specific operational workflows upon launch, let's start a conversation.
          </p>
          <Link 
            to="/register" 
            className="inline-flex justify-center items-center gap-2 bg-[#1a2b4c] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#c9a227] transition-colors duration-300 shadow-xl"
          >
            Start the Conversation
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      
    </div>
  );
};

export default Developers;