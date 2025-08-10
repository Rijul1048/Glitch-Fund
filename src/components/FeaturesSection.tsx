
import React from 'react';
import { Code, Database, Network, Server, Shield, Terminal, Zap } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => {
  return (
    <div className="card-highlight bg-card p-6 rounded-lg transition-all duration-300 hover:translate-y-[-5px]">
      <div className="flex flex-col space-y-4">
        <div className="w-10 h-10 rounded-md bg-cyber-green/20 flex items-center justify-center">
          <Icon className="h-5 w-5 text-cyber-green" />
        </div>
        <h3 className="font-mono text-xl font-bold">{title}</h3>
        <p className="text-gray-400">{description}</p>
      </div>
    </div>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Smart Contract Security",
      description: "All funds are secured by audited smart contracts with multi-sig protection"
    },
    {
      icon: Zap,
      title: "Lightning Fast Proposals",
      description: "Submit and receive funding for your projects in as little as 48 hours"
    },
    {
      icon: Database,
      title: "On-chain Transparency",
      description: "All transactions and governance decisions permanently recorded on the blockchain"
    },
    {
      icon: Network,
      title: "Community Governance",
      description: "Token holders vote on project funding and platform development"
    },
    {
      icon: Terminal,
      title: "Developer-First",
      description: "Built by hackers, for hackers, with comprehensive documentation and APIs"
    },
    {
      icon: Code,
      title: "Open Source Ethos",
      description: "Contribute to our codebase and help shape the future of crowdfunding"
    },
  ];

  return (
    <div className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark to-background z-0"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="terminal-text text-3xl md:text-4xl font-bold glow mb-4">
            <span className="text-cyber-green">&lt;</span> POWERED BY CUTTING-EDGE TECH <span className="text-cyber-green">/&gt;</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Our platform combines the best of blockchain technology with hacker ingenuity to create the most powerful crowdfunding DAO ever built.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
