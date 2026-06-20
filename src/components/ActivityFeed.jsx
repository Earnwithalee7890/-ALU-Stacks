import React from 'react';
import { GitCommit, Coins, Link2 } from 'lucide-react';

const ActivityFeed = () => {
  const activities = [
    {
      id: 1,
      type: 'stx',
      title: 'Deployed Clarity 4 Contract',
      desc: 'Mainnet transaction confirmed',
      time: '2h ago',
      icon: <Coins size={20} />
    },
    {
      id: 2,
      type: 'git',
      title: 'Merged PR #142',
      desc: 'Added WalletConnect v2 support',
      time: '5h ago',
      icon: <GitCommit size={20} />
    },
    {
      id: 3,
      type: 'stx',
      title: 'Created Chainhook',
      desc: 'Tracking SIP-010 token transfers',
      time: '1d ago',
      icon: <Link2 size={20} />
    }
  ];

  return (
    <div className="glass-panel activity-feed">
      <div className="activity-header">
        Recent Builder Activity
      </div>
      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className={`activity-item ${activity.type}`}>
            <div className="activity-icon">
              {activity.icon}
            </div>
            <div className="activity-details">
              <h4>{activity.title}</h4>
              <p>{activity.desc}</p>
            </div>
            <div className="activity-time">
              {activity.time}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
