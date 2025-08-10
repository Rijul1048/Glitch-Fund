
import React from 'react';
import { Terminal, Zap, Shield, Code, Cpu, Coins } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SignInModal from './SignInModal';
import CyberArt3D from './CyberArt3D';

const HeroSection = () => {
  return <div className="relative overflow-hidden py-20 md:py-28">
      {/* Background pattern with digital matrix effect */}
      <div className="absolute inset-0 matrix-bg code-pattern"></div>
      
      {/* Data nodes and cyber lines - for tech-savvy feel */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        <div className="data-node" style={{ top: '10%', left: '15%' }}></div>
        <div className="data-node" style={{ top: '70%', left: '80%' }}></div>
        <div className="data-node" style={{ top: '30%', left: '75%' }}></div>
        <div className="data-node" style={{ top: '85%', left: '25%' }}></div>
        <div className="data-node" style={{ top: '50%', left: '50%' }}></div>
        <div className="data-line" style={{ top: '12%', left: '17%', width: '20%', transform: 'rotate(30deg)' }}></div>
        <div className="data-line" style={{ top: '72%', left: '40%', width: '38%', transform: 'rotate(-15deg)' }}></div>
        <div className="data-line" style={{ top: '32%', left: '55%', width: '18%', transform: 'rotate(45deg)' }}></div>
        <div className="data-line" style={{ top: '55%', left: '30%', width: '22%', transform: 'rotate(-60deg)' }}></div>
      </div>
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Terminal className="h-8 w-8 text-cyber-green" />
            <h2 className="text-2xl text-white font-mono font-bold">Glitch<span className="text-cyber-green">Fund</span><span className="blink-cursor">_</span></h2>
          </div>
          
          <div className="flex flex-col-reverse md:flex-row items-center justify-center md:gap-8 mb-8">
            <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
              <div className="console-window mb-6">
                <div className="console-header px-3 py-1 bg-cyber-dark/80 border-b border-cyber-green/30 flex items-center">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-1"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-1"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="ml-2 text-xs font-mono text-gray-400">system.terminal</span>
                </div>
                <div className="px-4 py-3 bg-cyber-dark/50 border border-t-0 border-cyber-green/30">
                  <p className="font-mono text-sm text-gray-300 mb-1">$ initiating_sequence...</p>
                  <p className="font-mono text-sm text-gray-300 mb-1">$ access_granted</p>
                  <h1 className="terminal-text glow text-4xl md:text-6xl font-bold glitch" data-text="DECENTRALIZE THE FUTURE">
                    DECENTRALIZE THE FUTURE
                  </h1>
                </div>
              </div>
              
              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-8 typing-animation">The first DAO for crowdfunding innovative tech projects</p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="cybr-btn bg-cyber-green text-black hover:bg-cyber-green/90 font-medium px-8 py-6 text-lg flex items-center gap-2">
                  <Coins className="h-5 w-5" /> Fund Projects
                </Button>
                <SignInModal />
              </div>
            </div>
            
            <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
              <div className="tech-frame p-4 animate-float">
                <div className="relative">
                  <CyberArt3D />
                  <div className="tech-scanner"></div>
                  <div className="absolute bottom-0 left-0 right-0 text-center text-xs font-mono text-cyber-green opacity-70">
                    // decentralized funding protocol //
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 bg-black/20 border border-cyber-green/20 rounded-lg transition-all duration-300 hover:border-cyber-green/60 hover:bg-black/30 tech-card">
              <div className="w-14 h-14 rounded-full bg-cyber-green/20 flex items-center justify-center mb-4 animate-pulse-glow">
                <Zap className="h-7 w-7 text-cyber-green" />
              </div>
              <h3 className="text-xl font-mono font-bold mb-2 flex items-center">
                <span className="tech-bracket">[</span>
                Fast Funding
                <span className="tech-bracket">]</span>
              </h3>
              <p className="text-gray-400 text-center">Get your projects funded in days, not months</p>
              <div className="tech-meter mt-4">
                <div className="tech-meter-bar" style={{ width: '75%' }}></div>
              </div>
            </div>
            
            <div className="flex flex-col items-center p-6 bg-black/20 border border-cyber-purple/20 rounded-lg transition-all duration-300 hover:border-cyber-purple/60 hover:bg-black/30 tech-card">
              <div className="w-14 h-14 rounded-full bg-cyber-purple/20 flex items-center justify-center mb-4 animate-pulse-glow">
                <Shield className="h-7 w-7 text-cyber-purple" />
              </div>
              <h3 className="text-xl font-mono font-bold mb-2 flex items-center">
                <span className="tech-bracket">[</span>
                Secure Governance
                <span className="tech-bracket">]</span>
              </h3>
              <p className="text-gray-400 text-center">Community-driven decisions protected by blockchain</p>
              <div className="tech-meter mt-4">
                <div className="tech-meter-bar bg-cyber-purple" style={{ width: '90%' }}></div>
              </div>
            </div>
            
            <div className="flex flex-col items-center p-6 bg-black/20 border border-cyber-blue/20 rounded-lg transition-all duration-300 hover:border-cyber-blue/60 hover:bg-black/30 tech-card">
              <div className="w-14 h-14 rounded-full bg-cyber-blue/20 flex items-center justify-center mb-4 animate-pulse-glow">
                <Cpu className="h-7 w-7 text-cyber-blue" />
              </div>
              <h3 className="text-xl font-mono font-bold mb-2 flex items-center">
                <span className="tech-bracket">[</span>
                Open Source
                <span className="tech-bracket">]</span>
              </h3>
              <p className="text-gray-400 text-center">Transparent code and governance for all members</p>
              <div className="tech-meter mt-4">
                <div className="tech-meter-bar bg-cyber-blue" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export default HeroSection;
