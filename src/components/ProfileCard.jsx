import React from 'react';

const ProfileCard = () => {
  return (
    <div className="glass-panel profile-card">
      <div className="profile-avatar">
        <img src="https://i.pravatar.cc/150?img=11" alt="Builder Avatar" />
        <div className="status-indicator"></div>
      </div>
      <div className="profile-info">
        <h2>Alex Satoshi</h2>
        <p>@alexbuilds.btc</p>
        <span className="badge">Clarity Pioneer</span>
      </div>
      <div style={{ marginTop: 'auto', width: '100%' }}>
        <button className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
          View Talent Passport
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
