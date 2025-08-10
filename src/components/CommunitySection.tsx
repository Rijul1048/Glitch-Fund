
import React from 'react';
import { Button } from '@/components/ui/button';
import { Terminal } from 'lucide-react';

const TestimonialCard = ({ quote, author, role }: { quote: string, author: string, role: string }) => {
  return (
    <div className="bg-card p-6 rounded-lg shadow-lg border border-muted">
      <div className="text-cyber-green">&gt; _</div>
      <p className="text-gray-300 mt-4 mb-6 italic">{quote}</p>
      <div className="flex items-center">
        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mr-3">
          <span className="font-mono text-cyber-green">{author.charAt(0)}</span>
        </div>
        <div>
          <p className="font-medium">{author}</p>
          <p className="text-sm text-gray-400">{role}</p>
        </div>
      </div>
    </div>
  );
};

const CommunitySection = () => {
  const testimonials = [
    {
      quote: "GlitchFund helped me secure $50K for my privacy-focused browser extension in just a week. The community feedback actually improved our project scope.",
      author: "Alex Chen",
      role: "Founder, SecureShield"
    },
    {
      quote: "The transparent voting process ensures only the most innovative projects get funded. As a DAO member, I love having a voice in which tech gets built.",
      author: "Maya Johnson",
      role: "DAO Member & Developer"
    },
    {
      quote: "After traditional VCs turned us down, GlitchFund's community recognized the potential of our decentralized storage solution and fully funded our seed round.",
      author: "Jamal Washington",
      role: "CTO, DistributedBits"
    }
  ];

  return (
    <div className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Terminal className="h-6 w-6 text-cyber-purple" />
            <h2 className="terminal-text text-3xl md:text-4xl font-bold">
              <span className="text-cyber-purple">&lt;/</span> COMMUNITY BUZZ <span className="text-cyber-purple">&gt;</span>
            </h2>
          </div>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Join thousands of hackers, founders and investors building the decentralized future
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              author={testimonial.author}
              role={testimonial.role}
            />
          ))}
        </div>

        <div className="gradient-border bg-card p-8 md:p-12 rounded-lg text-center max-w-4xl mx-auto">
          <h3 className="font-mono text-2xl md:text-3xl font-bold mb-4">Ready to join the revolution?</h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Connect with our community of hackers, contribute to innovative projects, or launch your own idea today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="cybr-btn bg-cyber-green text-black hover:bg-cyber-green/90 font-medium px-8 py-6">
              Join the DAO
            </Button>
            <Button variant="outline" className="border-cyber-purple text-cyber-purple hover:bg-cyber-purple/10 px-8 py-6">
              Launch a Project
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunitySection;
