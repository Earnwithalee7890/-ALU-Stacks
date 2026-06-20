import React from 'react';
import ProfileCard from './ProfileCard';
import Stats from './Stats';
import ActivityFeed from './ActivityFeed';

const Dashboard = () => {
  return (
    <div className="dashboard-grid animate-fade-in delay-300">
      <div>
        <ProfileCard />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <Stats />
        <ActivityFeed />
      </div>
    </div>
  );
};

export default Dashboard;
