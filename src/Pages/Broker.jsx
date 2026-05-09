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
      
      {/* HERO SECTION (Clean, Center Aligned, Active Language) */}
      <section className="py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0f172a] tracking-tight mb-6 leading-tight">
            The Dedicated Environment for <br/>
            <span className="text-[#1e40af]">Real Estate Brokers</span>
          </h1>
          
          <p className="text-lg text-slate-600 mt-6 mb-10 leading-relaxed max-w-2xl mx-auto">
            ADMECH REALTY operates a specialized interface that accelerates the sales cycle. Our broker module enables channel partners to manage leads, match client preferences, and secure live inventory instantly within a unified architecture.
          </p>

          <div className="flex justify-center">
            <Link 
              to="/demo" 
              className="px-8 py-4 bg-[#1e40af] text-white rounded-lg font-bold hover:bg-[#0f172a] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
            >
              Get Broker Access
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 1: The Market Gap (Operational Solutions) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] mb-6 leading-tight">
                Eliminating Fragmented Sales Channels
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Today's channel partners are often forced to operate across multiple disconnected tools. Checking inventory requires calling developers, managing leads happens in scattered spreadsheets, and tracking commissions remains a manual, opaque process.
                </p>
                <p>
                  <strong>ADMECH REALTY</strong> provides a consolidated operational layer. Unlike generic CRM software, our architecture is purpose-built for the unique, high-velocity workflows of Indian real estate brokers.
                </p>
                <p>
                  By establishing a direct, digital bridge to live developer inventory, the platform drastically reduces time spent on administrative tasks, allowing brokers to focus entirely on client relationships and closing transactions.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-[#0f172a] p-8 rounded-2xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#e11d48]/20 blur-3xl rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#c9a227]/20 blur-3xl rounded-full"></div>
                
                <h3 className="text-xl font-bold text-white mb-6 relative z-10">Operational Inefficiencies Solved</h3>
                <ul className="space-y-5 relative z-10">
                  {[
                    "Eliminating reliance on outdated PDF price sheets",
                    "Automated follow-up and engagement sequences",
                    "Real-time digital lead qualification",
                    "Verified broker-client attribution logs",
                    "Instant inventory blocking and holding"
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

      {/* SECTION 2: Core Features (Active Capabilities) */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#0f172a] mb-4">Active Platform Capabilities</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Our infrastructure maps the daily journey of a broker, delivering structural solutions that bypass common bottlenecks in the sales lifecycle.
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
                The platform reflects developer-side bookings instantly on the broker's dashboard. This live-sync architecture eliminates availability guesswork and prevents the risk of pitching already-booked units to active clients.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-[#1e40af]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">Client Protection Protocols</h3>
              <p className="text-slate-600 leading-relaxed">
                Trust is built through verified data. Our architecture uses granular tracking protocols-once a prospect is registered within the ecosystem, that lead is securely tagged and protected under the broker's profile.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <BellRing className="text-[#1e40af]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">Direct Developer Communication</h3>
              <p className="text-slate-600 leading-relaxed">
                ADMECH REALTY utilizes token-authenticated channels to push critical updates-such as price revisions or newly released phases-directly to the broker dashboard, eliminating communication lag.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-200 transition-colors">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Smartphone className="text-[#1e40af]" size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">Mobile-First Accessibility</h3>
              <p className="text-slate-600 leading-relaxed">
                Real estate happens on the ground. Our front-end framework is optimized for mobile-first performance, ensuring that site-visit check-ins, lead capturing, and inventory browsing happen seamlessly on any device.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: The Lead Pipeline (Live Flow) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#0f172a] mb-4">Pipeline Management Flow</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
              A structured view of how leads move through the ADMECH REALTY broker interface, from initial capture to final unit booking.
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
                Incoming leads are processed through pre-qualification algorithms, categorizing prospects by budget and property type before they reach the broker's active queue.
              </p>
            </div>

            <div className="text-center px-6">
              <div className="w-20 h-20 mx-auto bg-[#1e40af] border-2 border-[#1e40af] rounded-full flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-blue-900/20">
                <UserPlus className="text-white" size={32} />
                <div className="hidden md:block absolute top-1/2 left-full w-full h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">2. Engagement</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Brokers use the dashboard to schedule site visits, share digital developer brochures, and maintain a complete communication history in one centralized profile.
              </p>
            </div>

            <div className="text-center px-6">
              <div className="w-20 h-20 mx-auto bg-slate-50 border-2 border-slate-200 rounded-full flex items-center justify-center mb-6 relative z-10">
                <ShieldCheck className="text-[#e11d48]" size={32} />
              </div>
              <h3 className="text-xl font-bold text-[#0f172a] mb-3">3. Securing Inventory</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Upon client confirmation, brokers initiate holding requests directly through the system, instantly blocking the unit in the developer's master inventory matrix.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Financial/Commission Tracking */}
      <section className="py-24 bg-slate-50 border-t border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 w-full">
            <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-200">
              <img 
                src="https://images.pexels.com/photos/7567595/pexels-photo-7567595.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Broker Financial Dashboard" 
                className="w-full h-[350px] object-cover rounded-xl"
              />
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#c9a227]/10 text-[#b58e1c] text-xs font-bold tracking-wide uppercase mb-6 border border-[#c9a227]/20">
              <Wallet size={16} />
              Financial Visibility
            </div>
            <h2 className="text-3xl font-bold text-[#0f172a] mb-6">Commission & Revenue Tracking</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              The ADMECH REALTY platform provides full transparency on payout structures, eliminating the friction often found in developer-broker relationships.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-[#1e40af]"></div>
                <span className="text-slate-600"><strong>Real-Time Payout Timelines:</strong> Our system tracks developer payment milestones and displays projected commission releases based on the client's payment schedule.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-2 h-2 rounded-full bg-[#1e40af]"></div>
                <span className="text-slate-600"><strong>Performance Analytics:</strong> Dedicated tools analyze project yields, helping brokerage firms identify which developments are generating the highest returns.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* DARK BANNER SECTION */}
      <section className="bg-[#1e40af] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-10">
            Broker Platform Deployment
          </h2>
          
          <div className="bg-[#163080] p-10 md:p-14 rounded-xl border border-blue-400/20 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl">
            <div className="text-left">
              <h3 className="text-3xl font-bold text-white leading-tight mb-3">
                Built for rapid onboarding & <br className="hidden md:block" />
                seamless ecosystem deployment
              </h3>
              <p className="text-blue-200 text-sm max-w-lg leading-relaxed">
                ADMECH REALTY provides an extensive digital onboarding experience, allowing channel partners to integrate the platform into their daily sales cycle immediately.
              </p>
            </div>
            
            <div className="flex-shrink-0 w-full md:w-auto">
              <Link
                to="/demo"
                className="inline-flex items-center justify-center w-full md:w-auto px-8 py-4 border-2 border-white text-white font-bold rounded hover:bg-white hover:text-[#1e40af] transition-colors uppercase tracking-wider text-sm shadow-xl"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Brokers;