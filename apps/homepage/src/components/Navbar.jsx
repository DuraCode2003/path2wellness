import React, { useState, useEffect } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Resources', href: '#resources' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass shadow-lg'
          : 'bg-transparent'
      }`}
      style={isScrolled ? {backgroundColor: 'rgba(255, 255, 255, 0.8)'} : {}}
    >
      <div className="container-lg">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="flex items-center gap-2 text-2xl font-bold bg-gradient-primary text-transparent transition-all duration-300" style={{backgroundClip: 'text', WebkitBackgroundClip: 'text'}}>
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P2W</span>
              </div>
              Path2Wellness
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md-block">
            <div className="flex items-center gap-8" style={{marginLeft: '2.5rem'}}>
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="relative text-gray-700 px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg hover:bg-white hover:shadow-md transform hover:scale-105"
                  style={{
                    color: isScrolled ? '#374151' : '#6b7280',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                    e.target.style.color = 'white';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.color = isScrolled ? '#374151' : '#6b7280';
                  }}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden md-block">
            <button className="btn btn-primary text-sm relative overflow-hidden" style={{padding: '0.75rem 2rem'}}>
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 transition-opacity duration-300 hover:opacity-100"></div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md-hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-3 rounded-lg transition-all duration-300 hover:bg-white hover:shadow-lg transform hover:scale-110"
              style={{
                color: isScrolled ? '#374151' : '#6b7280',
                background: isMobileMenuOpen ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'transparent'
              }}
            >
              {isMobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" style={{color: isMobileMenuOpen ? 'white' : 'inherit'}} />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md-hidden glass shadow-xl border-t border-white" style={{
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          animation: 'slideDown 0.3s ease-out'
        }}>
          <div className="px-4 py-6 flex flex-col gap-3">
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-700 block px-4 py-3 text-base font-medium transition-all duration-300 rounded-xl hover:bg-gradient-primary hover:text-white transform hover:scale-105 hover:shadow-md"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  animationDelay: `${index * 0.1}s`,
                  animation: 'fadeInUp 0.5s ease-out forwards',
                  opacity: 0
                }}
              >
                {item.name}
              </a>
            ))}
            <button 
              className="btn btn-primary text-base mt-6 w-full relative overflow-hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                padding: '1rem 2rem',
                animation: 'fadeInUp 0.5s ease-out forwards',
                animationDelay: '0.5s',
                opacity: 0
              }}
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 transition-opacity duration-300 hover:opacity-100"></div>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
