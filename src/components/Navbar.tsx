
import { Button } from '@/components/ui/button';
import { Terminal } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import SignInModal from './SignInModal';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-cyber-dark/80 backdrop-blur-md py-3 shadow-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Terminal className="h-6 w-6 text-cyber-green mr-2" />
            <span className="text-xl font-mono font-bold">
              Glitch<span className="text-cyber-green">Fund</span>
            </span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-300 hover:text-cyber-green transition-colors">
              How It Works
            </a>
            <a href="#" className="text-gray-300 hover:text-cyber-green transition-colors">
              Projects
            </a>
            <a href="#" className="text-gray-300 hover:text-cyber-green transition-colors">
              Community
            </a>
            <a href="#" className="text-gray-300 hover:text-cyber-green transition-colors">
              Docs
            </a>
          </div>
          
          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <SignInModal />
            <Button className="bg-cyber-green text-cyber-dark hover:bg-cyber-green/90">
              Launch App
            </Button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-cyber-green focus:outline-none"
            >
              <svg 
                className="h-6 w-6" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-gray-300 hover:text-cyber-green transition-colors">
                How It Works
              </a>
              <a href="#" className="text-gray-300 hover:text-cyber-green transition-colors">
                Projects
              </a>
              <a href="#" className="text-gray-300 hover:text-cyber-green transition-colors">
                Community
              </a>
              <a href="#" className="text-gray-300 hover:text-cyber-green transition-colors">
                Docs
              </a>
              <div className="pt-4 flex flex-col space-y-3">
                <SignInModal />
                <Button className="bg-cyber-green text-cyber-dark hover:bg-cyber-green/90 w-full">
                  Launch App
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
