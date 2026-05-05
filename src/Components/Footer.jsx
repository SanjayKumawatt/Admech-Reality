import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Mail, MapPin, Globe, ArrowRight } from 'lucide-react';
import logo from "../assets/logo.png"

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-slate-300 border-t border-blue-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand & Identity Section */}
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-1 group mb-6 inline-flex">
              <img src={logo} className='h-11' alt="" />
              <span className="font-bold text-xl tracking-tight text-white">
                ADMECH<span className="text-blue-400"> REALTY</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              Engineering a centralized platform to connect developers and brokers through data-driven workflows and intelligent architecture.
            </p>
            <Link 
              to="/register" 
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-white transition-colors"
            >
              Register Early Interest <ArrowRight size={16} />
            </Link>
          </div>

          {/* Platform Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Platform</h4>
            <ul className="space-y-4">
              {[
                { name: 'About Us', path: '/company' }, 
                { name: 'Architecture', path: '/architecture' },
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
                <a 
                  href="mailto:contact@admechrealtech.in" 
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  contact@admechrealtech.in
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Globe size={18} className="text-blue-500 shrink-0" />
                <a 
                  href="https://admechrealtech.in" 
                  target="_blank" 
                  rel="noreferrer"
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  admechrealtech.in
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Bar - Strictly adhering to guidelines */}
      <div className="border-t border-slate-800 bg-[#0a0f1c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} ADMECH REALTY PRIVATE LIMITED. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="hidden md:inline">Domain: admechrealtech.in</span>
              
              {/* This is the single combined legal page required by guidelines */}
              <Link 
                to="/legal" 
                className="uppercase text-slate-400 hover:text-blue-400 transition-colors font-medium"
              >
                Official Policies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;