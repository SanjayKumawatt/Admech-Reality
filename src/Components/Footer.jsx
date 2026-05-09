import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowRight } from 'lucide-react';
import logo from "../assets/logo.png"

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-slate-300 border-t border-blue-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand & Identity Section */}
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-1 group mb-6 inline-flex">
              <img src={logo} className='h-11' alt="Admech Realty Logo" />
              <span className="font-bold text-xl tracking-tight text-white">
                ADMECH<span className="text-blue-400"> REALTY</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              Operates a centralized platform connecting property developers and brokers through automated workflows and secure, data-driven architecture.
            </p>
            <Link 
              to="/demo" 
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-white transition-colors"
            >
              Schedule a Platform Demo <ArrowRight size={16} />
            </Link>
          </div>

          {/* Platform Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Platform</h4>
            <ul className="space-y-4">
              {[
                { name: 'Company', path: '/company' }, 
                { name: 'Platform', path: '/platform' }, // Changed from Architecture
                { name: 'Developers', path: '/developers' },
                { name: 'Brokers', path: '/brokers' },
                { name: 'Solutions', path: '/solutions' },
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-slate-400 hover:text-blue-400 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Mandatory Contact & Address Details */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Registered Office</h4>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  <strong className="text-slate-300 block mb-1">ADMECH REALTY PRIVATE LIMITED</strong>
                  37, Heena Palace, Khajrana,<br />
                  Indore, Madhya Pradesh,<br />
                  India, 452016
                </span>
              </div>
              
              <div className="flex items-center gap-3 mt-4">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <div 
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  contact@admechrealtech.in
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-slate-800 bg-[#0a0f1c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} ADMECH REALTY PRIVATE LIMITED. All rights reserved.
            </p>
            
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;