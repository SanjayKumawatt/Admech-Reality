import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Briefcase, ArrowRight, Database } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative bg-[#1a2b4c] min-h-screen flex flex-col justify-center pt-20 overflow-hidden">
      {/* Background Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col lg:flex-row items-center z-10 flex-grow">
        
        {/* Left Content Section */}
        <div className="lg:w-1/2 text-white pr-0 lg:pr-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            
            {/* Concrete, Operational Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              The Central Operating Platform for Real Estate
            </h1>
            
            {/* Clear use-case, no futuristic language */}
            <p className="text-lg text-blue-100/80 mb-8 max-w-xl leading-relaxed">
              ADMECH REALTY provides the infrastructure for developers and brokers to manage properties, track inventory, and accelerate sales through a single, powerful software platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* Operational Action Button */}
              <Link
                to="/demo"
                className="inline-flex justify-center items-center gap-2 bg-white text-[#1a2b4c] px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Book a Demo
                <ArrowRight size={18} />
              </Link>
              {/* Product-focused secondary button */}
              <Link
                to="/platform"
                className="inline-flex justify-center items-center gap-2 bg-transparent border border-blue-400/30 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-800/30 transition-colors"
              >
                Explore the Platform
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Right Image Section */}
        <div className="lg:w-1/2 mt-16 lg:mt-0 relative w-full flex justify-center lg:justify-end">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-lg aspect-square lg:aspect-auto lg:h-[500px]"
          >
            {/* Shadow effect behind image */}
            <div className="absolute -inset-2 bg-blue-500/20 rounded-2xl blur-xl z-0"></div>
            
            {/* Offset border styling */}
            <div className="absolute top-6 -right-6 w-full h-full border-2 border-blue-400/30 rounded-xl z-0 hidden sm:block"></div>
            
            {/* Actual Professional Image */}
            <img 
              src="https://images.pexels.com/photos/26957412/pexels-photo-26957412.jpeg" 
              alt="Real Estate Platform Operations" 
              className="relative z-10 w-full h-full object-cover rounded-xl shadow-2xl border border-slate-700/50"
            />

            {/* Floating Tech Badge - Changed to look like an active SaaS feature */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 sm:-left-10 bg-[#0f172a] border border-blue-500/30 p-4 rounded-xl shadow-xl z-20 flex items-center gap-4"
            >
              <div className="bg-blue-600/20 p-2 rounded-lg">
                <Database className="text-blue-400" size={24} />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Database Sync</div>
                <div className="text-xs text-emerald-400 font-medium">Live & Operational</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Audience Bar */}
      <div className="grid grid-cols-2 bg-blue-800/40 border-t border-blue-700/50 backdrop-blur-md relative z-10">
        <Link to="/developers" className="group flex items-center justify-center gap-3 py-5 hover:bg-blue-700/50 transition-colors border-r border-blue-700/50">
          <Building2 className="text-blue-300 group-hover:text-white transition-colors" size={24} />
          <span className="text-blue-100 font-medium group-hover:text-white transition-colors">Built for Developers</span>
          <ArrowRight className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" size={18} />
        </Link>
        <Link to="/brokers" className="group flex items-center justify-center gap-3 py-5 hover:bg-blue-700/50 transition-colors">
          <Briefcase className="text-blue-300 group-hover:text-white transition-colors" size={24} />
          <span className="text-blue-100 font-medium group-hover:text-white transition-colors">Built for Brokers</span>
          <ArrowRight className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" size={18} />
        </Link>
      </div>
    </div>
  );
};

export default Hero;