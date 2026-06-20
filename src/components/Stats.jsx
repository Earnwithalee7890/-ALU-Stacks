import React from 'react';
import { Star, Code, Award } from 'lucide-react';

const Stats = () => {
  const stats = [
    { title: 'Talent Score', value: '840', icon: <Star size={16} /> },
    { title: 'Smart Contracts', value: '12', icon: <Code size={16} /> },
    { title: 'Bounties Won', value: '3', icon: <Award size={16} /> },
  ];

  return (
    <div className="stats-container">
      <div className="stat-row">
        {stats.map((stat, idx) => (
          <div key={idx} className="glass-panel stat-card">
            <div className="stat-title">
              {stat.icon}
              <span>{stat.title}</span>
            </div>
            <div className="stat-value">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
