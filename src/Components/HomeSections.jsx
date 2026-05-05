import React from 'react';
import { motion } from 'framer-motion';
import { 
  Layers, Workflow, LineChart, Bot, FileText, Target, 
  ShieldCheck, Server, Users, Building, ArrowRight, CheckCircle2 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const HomeSections = () => {
  return (
    <main className="w-full">
      
      {/* NEW SECTION: The Industry Challenge (Content-Heavy Intro) */}
      <section className="py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <div className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-4">The Market Gap</div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                Addressing the Fragmentation in Real Estate Operations
              </h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  The current real estate ecosystem often relies on disconnected tools, scattered spreadsheets, and siloed communication channels. This fragmentation creates data bottlenecks between developers, brokers, and prospective buyers.
                </p>
                <p>
                  <strong>ADMECH REALTY</strong> is engineering a consolidated platform specifically targeted at this industry-wide inefficiency. Instead of patching together multiple generic software solutions, our upcoming architecture aims to provide a native, purpose-built environment.
                </p>
                <p>
                  By structuring our database to mirror actual real estate workflows, the platform will be positioned to eliminate redundant data entry and ensure all stakeholders operate from a single source of truth.
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Development Focus Areas</h3>
                <ul className="space-y-4">
                  {[
                    "Eliminating cross-platform data silos",
                    "Standardising broker-developer communication",
                    "Centralising lead ingestion and routing",
                    "Structuring property inventory hierarchies",
                    "Creating transparent audit trails for transactions"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-700">
                      <Target className="text-blue-500 shrink-0 mt-1" size={20} />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXISTING SECTION 1: Core Capabilities (Expanded Content) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
              A Unified Architecture for Real Estate Operations
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              When launched, the ADMECH REALTY ecosystem will offer a centralized framework to manage property data, client interactions, and complex operational workflows without the usual technical friction.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Layers size={32} className="text-blue-600" />,
                title: "Centralised Property Data",
                desc: "The core database is being structured to allow professionals to maintain, update, and access complex property inventories securely from a single, intuitive dashboard. This will include dynamic pricing models and availability tracking."
              },
              {
                icon: <Workflow size={32} className="text-blue-600" />,
                title: "Automated Workflows",
                desc: "We are building logic-based operational triggers designed to reduce manual data entry. Upon deployment, the system will aim to route leads, schedule follow-ups, and trigger alerts automatically based on user-defined parameters."
              },
              {
                icon: <LineChart size={32} className="text-blue-600" />,
                title: "Data-Driven Insights",
                desc: "Future modules will feature dedicated analytics architectures aimed at providing clear visibility into market trends, campaign performance, and operational bottlenecks, empowering teams to make informed decisions."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:border-blue-100 transition-all"
              >
                <div className="bg-blue-100/50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW SECTION: Audience Deep Dive */}
      <section className="py-24 bg-[#1a2b4c] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Designed for the Entire Ecosystem</h2>
            <p className="text-blue-200 max-w-2xl mx-auto text-lg">
              The platform is being engineered with distinct, modular interfaces tailored to the specific operational needs of different real estate professionals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Developer Module */}
            <div className="bg-[#1e325c] border border-blue-800/50 rounded-2xl p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-blue-500 rounded-lg">
                  <Building size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold">For Developers</h3>
              </div>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Aimed at providing total control over project lifecycles. The developer module will allow for high-level oversight of inventory, broker networks, and marketing expenditures.
              </p>
              <ul className="space-y-4">
                {["Master inventory management", "Broker network distribution", "Payment schedule tracking", "Marketing ROI analytics"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-blue-200">
                    <CheckCircle2 className="text-blue-400" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/developers" className="inline-flex items-center gap-2 mt-8 text-blue-400 hover:text-white transition-colors font-medium">
                View Developer Blueprint <ArrowRight size={16} />
              </Link>
            </div>

            {/* Broker Module */}
            <div className="bg-[#1e325c] border border-blue-800/50 rounded-2xl p-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-blue-500 rounded-lg">
                  <Users size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold">For Brokers</h3>
              </div>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Designed to accelerate the sales cycle. The broker interface will focus on lead management, matching algorithms, and rapid communication tools to serve clients faster.
              </p>
              <ul className="space-y-4">
                {["Intelligent lead routing", "Client preference matching", "Digital site visit scheduling", "Direct developer communication"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-blue-200">
                    <CheckCircle2 className="text-blue-400" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/brokers" className="inline-flex items-center gap-2 mt-8 text-blue-400 hover:text-white transition-colors font-medium">
                View Broker Blueprint <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EXISTING SECTION: AI Module */}
      

      {/* NEW SECTION: Security & Infrastructure Commitment */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between bg-slate-900 rounded-3xl p-10 md:p-16 overflow-hidden relative">
            {/* Abstract Background element */}
            <div className="absolute -right-20 -top-40 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full pointer-events-none"></div>
            
            <div className="md:w-2/3 relative z-10">
              <div className="flex items-center gap-3 text-blue-400 mb-4">
                <ShieldCheck size={24} />
                <span className="font-semibold tracking-wide uppercase text-sm">Infrastructure Commitment</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Architecting for Scale & Integrity
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed max-w-2xl mb-8">
                We understand that real estate operations require uncompromised data integrity. That is why ADMECH REALTY is committed to applying rigorous architectural standards from day one. Upon launch, our systems are targeted to feature comprehensive access controls, structured data isolation, and continuous cloud-based redundancy.
              </p>
              <div className="flex gap-6">
                <div className="flex items-center gap-2 text-slate-300">
                  <Server size={20} className="text-blue-500" />
                  <span>Cloud-Native Planning</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <ShieldCheck size={20} className="text-blue-500" />
                  <span>Role-Based Access Design</span>
                </div>
              </div>
            </div>
            
            <div className="md:w-1/3 flex justify-end mt-10 md:mt-0 relative z-10">
               <Link
                to="/platform-security"
                className="px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-xl"
              >
                Read Our Data Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EXISTING SECTION: Deployment Targets */}
      <section className="bg-[#1f2022] py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-2">Platform Rollout Goals</h2>
            <div className="w-16 h-1 bg-blue-500 mx-auto rounded"></div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-10 bg-[#161719] p-10 md:p-14 rounded-2xl border border-slate-800">
            <div className="max-w-2xl text-left">
              <h3 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
                Designed for rapid set-up & <br />
                seamless ecosystem deployment
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                *Deployment timelines will vary based on specific organizational requirements and existing infrastructure. ADMECH REALTY is building onboarding protocols aimed at minimising integration friction for early adopters upon launch.
              </p>
            </div>
            
            <div className="w-full md:w-auto flex-shrink-0">
              <Link
                to="/register"
                className="inline-flex items-center justify-center w-full md:w-auto px-8 py-4 border border-white text-white font-semibold rounded hover:bg-white hover:text-black transition-colors uppercase tracking-wider text-sm"
              >
                Start the Conversation
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default HomeSections;