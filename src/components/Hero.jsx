import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero animate-fade-in delay-200">
      <h1>
        Elevate Your <br />
        <span className="gradient-text">Builder Passport</span>
      </h1>
      <p>
        Showcase your on-chain contributions on Stacks and build your verifiable reputation on Talent Protocol. The ultimate dashboard for the Builder Event.
      </p>
      <button className="btn-primary" style={{ marginTop: '16px' }}>
        <span>Explore Challenges</span>
        <ArrowRight size={18} />
      </button>
    </section>
  );
};

export default Hero;
