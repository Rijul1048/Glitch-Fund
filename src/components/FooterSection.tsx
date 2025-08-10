
import React from 'react';
import { Terminal, Github, Twitter, MessageSquare } from 'lucide-react';

const FooterSection = () => {
  return (
    <footer className="bg-cyber-dark pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="h-6 w-6 text-cyber-green" />
              <h2 className="text-xl text-white font-mono font-bold">Glitch<span className="text-cyber-green">Fund</span></h2>
            </div>
            <p className="text-gray-400 mb-6">
              Decentralized autonomous organization for funding innovative tech projects.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">
                <MessageSquare className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-mono text-lg font-bold mb-4">Platform</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">How it Works</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">Submit Project</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">Vote on Proposals</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">DAO Governance</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-mono text-lg font-bold mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">Documentation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">API Reference</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">Smart Contracts</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">Security</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-mono text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-cyber-green transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-muted pt-8 mt-8 text-center md:text-left md:flex md:justify-between md:items-center">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} GlitchFund DAO. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0">
            <ul className="flex flex-wrap justify-center md:justify-start space-x-6">
              <li><a href="#" className="text-gray-500 hover:text-cyber-green transition-colors text-sm">Terms</a></li>
              <li><a href="#" className="text-gray-500 hover:text-cyber-green transition-colors text-sm">Privacy</a></li>
              <li><a href="#" className="text-gray-500 hover:text-cyber-green transition-colors text-sm">Cookies</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
