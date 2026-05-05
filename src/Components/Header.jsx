import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Menu, X, ArrowRight } from 'lucide-react';
import logo from "../assets/logo.png"

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Glassy effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Max 5 items as per strict guidelines
  const navLinks = [
    { name: 'About Us', path: '/company' },
    { name: 'Architecture', path: '/architecture' },
    { name: 'Developers', path: '/developers' },
    { name: 'Brokers', path: '/brokers' },
    { name: 'Solutions', path: '/solutions' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#1a2b4c]/95 backdrop-blur-md shadow-lg py-3 border-b border-blue-800/50' 
          : 'bg-[#1a2b4c] py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo Section - Exact Registered Name */}
          <Link to="/" className="flex items-center gap-1 group">
            <img src={logo} className='h-11' alt="" />
            <span className="font-bold text-xl tracking-tight text-white">
              ADMECH<span className="text-blue-400"> REALTY</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm font-medium text-blue-100 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-400 transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop CTA - Specific Action Name (Guideline Rule) */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/register"
              className="group flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-500 transition-all duration-300 shadow-md hover:shadow-blue-500/25"
            >
              Register Early Interest
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-blue-100 hover:text-white transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-[#1e293b] border-b border-blue-800/50 shadow-xl lg:hidden overflow-hidden"
          >
            <div className="flex flex-col px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="px-4 py-3 text-blue-100 font-medium hover:bg-blue-800/50 hover:text-white rounded-lg transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-blue-800/50 my-2 mx-4"></div>
              <Link
                to="/register"
                className="mx-4 mt-2 mb-2 bg-blue-600 text-white px-5 py-3 rounded-lg text-sm font-semibold text-center hover:bg-blue-500 transition-colors flex justify-center items-center gap-2"
              >
                Register Early Interest
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;