
import React from 'react';

const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      title: "Submit Your Project",
      description: "Create a detailed proposal explaining your project, required funding, and timeline.",
      color: "cyber-green",
    },
    {
      number: "02",
      title: "Community Review",
      description: "DAO members review, discuss and provide feedback on your proposal.",
      color: "cyber-blue",
    },
    {
      number: "03",
      title: "Voting Period",
      description: "Token holders vote on whether to fund your project based on merit and viability.",
      color: "cyber-purple",
    },
    {
      number: "04",
      title: "Receive Funding",
      description: "If approved, receive funding directly to your wallet in multiple milestone releases.",
      color: "cyber-pink",
    },
  ];

  return (
    <div className="py-20 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="terminal-text text-3xl md:text-4xl font-bold mb-4">
            <span className="text-cyber-purple">&gt;</span> HOW IT WORKS <span className="text-cyber-purple">&lt;</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Get your innovative projects funded through our streamlined community process
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Line connector */}
              {index < steps.length - 1 && (
                <div className="absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-gray-500 to-gray-500 hidden lg:block" style={{width: 'calc(100% - 60px)', left: '60px'}}></div>
              )}
              
              {/* Step Card */}
              <div className="gradient-border bg-card p-6 h-full flex flex-col items-center text-center">
                <div className={`h-16 w-16 rounded-full bg-${step.color}/20 flex items-center justify-center mb-6 terminal-text text-2xl font-bold text-${step.color}`}>
                  {step.number}
                </div>
                <h3 className="font-mono text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HowItWorksSection;
