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
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-8 max-w-4xl">
            Command Central for <br />
            {/* Changed from gradient/shiny text to solid matte color */}
            <span className="text-[#e11d48]">Property Developers</span>
          </h1>
          
          <p className="text-xl text-blue-100 max-w-2xl leading-relaxed mb-10">
            We operate a unified master interface that gives growing property builders total oversight over their live inventory, broker distribution, and instant lead routing.
          </p>

          <Link 
            to="/demo" 
            className="inline-flex justify-center items-center gap-2 bg-white text-[#1a2b4c] px-8 py-4 rounded-xl font-bold hover:bg-[#e11d48] hover:text-white transition-colors duration-300 shadow-xl"
          >
            Access Developer Dashboard
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* OVERLAPPING IMAGE SECTION */}
      <section className="relative z-20 -mt-24 lg:-mt-32 max-w-6xl mx-auto px-4 mb-24">
        <div className="bg-white p-4 rounded-3xl shadow-2xl border border-slate-200">
          <img 
            src="https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80" 
            alt="Real Estate Development Operations" 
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
                Eliminating the Visibility Gap in Project Management
              </h2>
            </div>
            <div className="lg:w-2/3 space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>
                Property developers frequently operate with fragmented visibility. Managing large-scale residential or commercial projects means coordinating with hundreds of external brokers, tracking thousands of leads, and maintaining an ever-changing inventory list across multiple phases.
              </p>
              <p>
                ADMECH REALTY operates a dedicated Developer Environment that consolidates these operations. Rather than relying on static communication methods, our platform provides developers with a dynamic, real-time master dashboard.
              </p>
              <p>
                This architecture allows early-stage and established development firms to push immediate inventory updates, track active broker performance, and ingest digital leads through a single, unified operational gateway.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Vertical Staggered Features (Unique Layout) */}
      <section className="py-24 bg-[#1a2b4c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Active Developer Capabilities</h2>
            <p className="text-blue-200 max-w-2xl mx-auto">Detailed overview of the functional modules actively powering the builder dashboard.</p>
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
                  Managing unit availability across towers and phases requires exact precision. Our hierarchical inventory module allows developers to instantly define and manage projects, towers, floors, and individual units from one screen.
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
                  {/* Removed the glowing blur effect to keep it matte and clean */}
                  <div className="absolute inset-0 bg-slate-800 rounded-2xl transform translate-x-4 translate-y-4 -z-10 border border-slate-700"></div>
                  <img src="https://images.pexels.com/photos/1481102/pexels-photo-1481102.jpeg?auto=compress&cs=tinysrgb&w=800&q=80" alt="Inventory Management Concept" className="rounded-xl relative z-10 w-full object-cover h-64 opacity-90" />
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
                  Developers rely heavily on channel partners. Our deployed architecture actively facilitates the direct distribution of project collateral, pricing sheets, and live availability to an authorized broker network directly through the platform.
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
                  {/* Removed the glowing blur effect to keep it matte and clean */}
                  <div className="absolute inset-0 bg-slate-800 rounded-2xl transform -translate-x-4 translate-y-4 -z-10 border border-slate-700"></div>
                  <img src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800&q=80" alt="Network Distribution Concept" className="rounded-xl relative z-10 w-full object-cover h-64 opacity-90" />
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
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Live Reporting & Analytics</h2>
            <p className="text-lg text-slate-600 max-w-3xl leading-relaxed">
              The ADMECH REALTY platform includes comprehensive data analytics natively. Our data models provide development teams with clear, actionable insights regarding daily sales velocity, inventory depletion, and campaign ROI.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl hover:border-[#e11d48] transition-colors">
              <Users className="text-[#e11d48] mb-5" size={32} />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Lead Source Tracking</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Active tracking algorithms identify exactly which digital campaigns or specific channel partners are generating the highest quality conversions in real-time.
              </p>
            </div>
            
            <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl hover:border-[#c9a227] transition-colors">
              <KeySquare className="text-[#c9a227] mb-5" size={32} />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Unit Velocity Metrics</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Live dashboards monitor the time-on-market for specific unit configurations, helping developers continuously optimize pricing strategies for subsequent construction phases.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl hover:border-[#e11d48] transition-colors">
              <BarChart3 className="text-[#e11d48] mb-5" size={32} />
              <h3 className="text-xl font-bold text-slate-900 mb-3">Financial Projections</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Integration points actively track payment schedules against realized revenue, providing your finance team with a consolidated view of expected cash flow from booked inventory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Specifically for Developers */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-white shadow-md rounded-full flex items-center justify-center mx-auto mb-8 border border-slate-200">
            <Target className="text-[#1a2b4c]" size={32} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Deploy the Developer Module</h2>
          <p className="text-slate-600 text-lg mb-10 leading-relaxed">
            We partner with early-stage and growing developers to integrate our active architecture into their daily operations. If you want to deploy a platform that accommodates your specific operational workflows today, let's start the onboarding.
          </p>
          <Link 
            to="/demo" 
            className="inline-flex justify-center items-center gap-2 bg-[#1a2b4c] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#c9a227] transition-colors duration-300 shadow-lg"
          >
            Start the Onboarding
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      
    </div>
  );
};

export default Developers;