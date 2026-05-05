import React from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, Search, BellRing, UserPlus, 
  ArrowRight, ShieldCheck, BarChart3, Filter, 
  Wallet, Smartphone, CheckCircle2 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Brokers = () => {
  return (
    <div className="bg-white min-h-screen pt-20">
      
      {/* HERO SECTION (Clean, Center Aligned, No Downloads) */}
      <section className="py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0f172a] tracking-tight mb-6 leading-tight">
            The Dedicated Environment for <br/>
            <span className="text-[#1e40af]">Real Estate Brokers</span>
          </h1>
          
          <p className="text-lg text-slate-600 mt-6 mb-10 leading-relaxed max-w-2xl mx-auto">
            We are engineering a specialized interface aimed at accelerating the sales cycle. The upcoming broker module is designed to help channel partners manage leads, match client preferences, and secure inventory instantly within a unified architecture.
          </p>

          <div className="flex justify-center">
            <Link 
              to="/register" 
              className="px-8 py-4 bg-[#1e40af] text-white rounded-lg font-bold hover:bg-[#0f172a] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
            >
              Register Early Interest
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* NEW SECTION 1: The Market Gap (Text-Heavy for Boss) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-6 leading-tight">
                Moving Beyond Fragmented Sales Channels
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Today's channel partners are forced to operate across multiple disconnected tools. Checking inventory requires calling the developer, managing leads happens in scattered spreadsheets, and tracking commissions is often a manual, opaque process.
                </p>
                <p>
                  <strong>ADMECH REALTY</strong> is building a consolidated operational layer. Instead of patching together generic CRM software, our planned architecture is purpose-built for the unique workflows of Indian real estate brokers.
                </p>
                <p>
                  By creating a direct, digital bridge to developer inventory, the platform aims to drastically reduce the time spent on administrative tasks, allowing brokers to focus entirely on client relationship management and transaction closures.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-[#0f172a] p-8 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#e11d48]/20 blur-3xl rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#c9a227]/20 blur-3xl rounded-full"></div>
                
                <h3 className="text-xl font-bold text-white mb-6 relative z-10">Targeted Inefficiencies</h3>
                <ul className="space-y-5 relative z-10">
                  {[
                    "Eliminating reliance on outdated PDF price sheets",
                    "Structuring automated follow-up sequences",
                    "Replacing manual lead qualification",
                    "Securing broker-client attribution digitally"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-blue-100">
                      <CheckCircle2 className="text-[#c9a227] shrink-0 mt-0.5" size={20} />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Core Features (Grid Layout) */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#0f172a] mb-4">Planned Platform Capabilities</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our engineering team is mapping the operational daily journey of a broker and designing structural solutions to bypass common bottlenecks.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Search className="text-[#1e40af]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">Live Inventory Sync</h3>
              <p className="text-slate-600 leading-relaxed">
                When launched, the platform will aim to reflect developer-side bookings instantly on the broker's screen. This live-sync architecture is designed to eliminate availability guesswork and the risk of pitching already-booked units to clients.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-[#1e40af]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">Client Protection Protocols</h3>
              <p className="text-slate-600 leading-relaxed">
                Trust is critical in channel sales. The architecture is being designed with granular tracking protocols. Once a broker registers a prospect within the ecosystem, that lead is intended to be securely tagged and protected under their profile.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <BellRing className="text-[#1e40af]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">Direct Developer Communication</h3>
              <p className="text-slate-600 leading-relaxed">
                To counter communication lag, ADMECH REALTY is planning token-authenticated channels. The system will be engineered to push critical updates-such as price revisions or newly released inventory-directly to the broker dashboard.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Smartphone className="text-[#1e40af]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">Mobile-First Accessibility</h3>
              <p className="text-slate-600 leading-relaxed">
                Real estate sales happen on the move. The front-end framework is being developed with a mobile-first philosophy, ensuring that site-visit check-ins, lead capturing, and inventory browsing can happen seamlessly from a smartphone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 3: The Lead Pipeline (Step-by-Step Flow) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#0f172a] mb-4">Proposed Pipeline Management</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              A structured view of how leads are planned to flow through the ADMECH REALTY broker interface, from initial capture to final booking.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center px-6">
              <div className="w-20 h-20 mx-auto bg-slate-50 border-2 border-slate-200 rounded-full flex items-center justify-center mb-6 relative">
                <Filter className="text-[#c9a227]" size={32} />
                <div className="hidden md:block absolute top-1/2 left-full w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">1. Qualification</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Incoming leads are routed through planned pre-qualification algorithms, categorizing them by budget bandwidth and property type interest before reaching the broker.
              </p>
            </div>

            <div className="text-center px-6">
              <div className="w-20 h-20 mx-auto bg-[#1e40af] border-2 border-[#1e40af] rounded-full flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-blue-900/20">
                <UserPlus className="text-white" size={32} />
                <div className="hidden md:block absolute top-1/2 left-full w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">2. Engagement</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Brokers utilize the dashboard to schedule digital walk-throughs, share authorized developer brochures, and log communication history in one centralized profile.
              </p>
            </div>

            <div className="text-center px-6">
              <div className="w-20 h-20 mx-auto bg-slate-50 border-2 border-slate-200 rounded-full flex items-center justify-center mb-6 relative z-10">
                <ShieldCheck className="text-[#e11d48]" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">3. Securing Inventory</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Upon client confirmation, brokers can initiate a holding request directly through the system, temporarily blocking the unit pending final developer approval and payment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW SECTION 4: Financial/Commission Tracking */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 w-full">
            <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80" 
                alt="Financial Tracking Concept" 
                className="w-full h-[350px] object-cover rounded-xl"
              />
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#c9a227]/10 text-[#b58e1c] text-xs font-bold tracking-wide uppercase mb-6 border border-[#c9a227]/20">
              <Wallet size={16} />
              Financial Visibility
            </div>
            <h2 className="text-3xl font-bold text-[#0f172a] mb-6">Planned Commission Tracking</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Opaque payout structures create friction between developers and brokers. Future iterations of the ADMECH REALTY platform will feature dedicated financial dashboards for channel partners.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-[#1e40af]"></div>
                <span className="text-slate-600"><strong>Expected Payout Timelines:</strong> Structuring algorithms designed to track developer payment milestones and projected commission releases based on the client's payment schedule.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-[#1e40af]"></div>
                <span className="text-slate-600"><strong>Performance Analytics:</strong> Tools aimed at analyzing which specific projects or unit types are generating the highest yield for the brokerage firm.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* DARK BANNER SECTION (Retained & Refined for CTA) */}
      <section className="bg-[#1e40af] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
            Broker Integration Roadmap
          </h2>
          
          <div className="bg-[#163080] p-10 md:p-14 rounded-xl border border-blue-400/20 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl">
            <div className="text-left">
              <h3 className="text-3xl font-bold text-white leading-tight mb-3">
                Designed for rapid onboarding & <br className="hidden md:block" />
                immediate platform deployment
              </h3>
              <p className="text-blue-200 text-sm max-w-lg leading-relaxed">
                *Deployment protocols are currently being finalized. ADMECH REALTY aims to provide an extensive digital onboarding experience for all registered channel partners upon official platform launch.
              </p>
            </div>
            
            <div className="flex-shrink-0 w-full md:w-auto">
              <Link
                to="/register"
                className="inline-flex items-center justify-center w-full md:w-auto px-8 py-4 border-2 border-white text-white font-bold rounded hover:bg-white hover:text-[#1e40af] transition-colors uppercase tracking-wider text-sm shadow-xl"
              >
                Register For Access
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Brokers;