
import React from 'react';
import { Shield, Zap, Database } from 'lucide-react';

const StatsSection = () => {
  return (
    <div className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 matrix-bg opacity-30"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="terminal-text text-3xl md:text-4xl font-bold mb-6">
              <span className="text-cyber-green">$</span> METRICS.stats <span className="text-cyber-green">&&</span> GROWTH
            </h2>
            <p className="text-gray-300 mb-6">
              Our platform has already helped launch hundreds of innovative projects, distributing millions in funding to talented developers worldwide.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-md bg-cyber-green/20 flex items-center justify-center mr-4">
                  <Shield className="h-5 w-5 text-cyber-green" />
                </div>
                <div>
                  <h3 className="font-mono text-xl font-bold mb-1">100% Secure Transactions</h3>
                  <p className="text-gray-400">Every transaction is cryptographically secured and verified on-chain</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-md bg-cyber-purple/20 flex items-center justify-center mr-4">
                  <Zap className="h-5 w-5 text-cyber-purple" />
                </div>
                <div>
                  <h3 className="font-mono text-xl font-bold mb-1">Lightning Fast Approvals</h3>
                  <p className="text-gray-400">Average time from proposal to funding is just 3.5 days</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 rounded-md bg-cyber-blue/20 flex items-center justify-center mr-4">
                  <Database className="h-5 w-5 text-cyber-blue" />
                </div>
                <div>
                  <h3 className="font-mono text-xl font-bold mb-1">Community Governance</h3>
                  <p className="text-gray-400">Over 15,000 active voters participating in proposal reviews</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="gradient-border bg-card p-6 text-center">
              <h3 className="text-4xl md:text-5xl font-mono font-bold text-cyber-green mb-2">$8M+</h3>
              <p className="text-gray-400">Total Funding Distributed</p>
            </div>
            
            <div className="gradient-border bg-card p-6 text-center">
              <h3 className="text-4xl md:text-5xl font-mono font-bold text-cyber-purple mb-2">300+</h3>
              <p className="text-gray-400">Projects Funded</p>
            </div>
            
            <div className="gradient-border bg-card p-6 text-center">
              <h3 className="text-4xl md:text-5xl font-mono font-bold text-cyber-blue mb-2">12K+</h3>
              <p className="text-gray-400">DAO Members</p>
            </div>
            
            <div className="gradient-border bg-card p-6 text-center">
              <h3 className="text-4xl md:text-5xl font-mono font-bold text-cyber-pink mb-2">93%</h3>
              <p className="text-gray-400">Project Success Rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
