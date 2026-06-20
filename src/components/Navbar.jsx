import React, { useState, useEffect } from 'react';
import { Wallet, LogOut } from 'lucide-react';
import { showConnect, userSession } from './userSession';

const Navbar = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (userSession.isSignInPending()) {
      userSession.handlePendingSignIn().then((userData) => {
        setUserData(userData);
      });
    } else if (userSession.isUserSignedIn()) {
      setUserData(userSession.loadUserData());
    }
  }, []);

  const handleConnect = () => {
    showConnect({
      appDetails: {
        name: 'ALU Stacks Builder Passport',
        icon: window.location.origin + '/favicon.svg',
      },
      onFinish: () => {
        setUserData(userSession.loadUserData());
      },
      userSession,
    });
  };

  const handleDisconnect = () => {
    userSession.signUserOut('/');
    setUserData(null);
  };

  const truncateAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 5)}...${address.substring(address.length - 4)}`;
  };

  return (
    <header className="navbar animate-fade-in delay-100">
      <div className="navbar-logo">
        <div className="logo-icon">A</div>
        <span>ALU<span className="gradient-text">Stacks</span></span>
      </div>
      
      {userData ? (
        <button className="btn-secondary" onClick={handleDisconnect}>
          <LogOut size={18} />
          <span>{truncateAddress(userData.profile.stxAddress.mainnet)}</span>
        </button>
      ) : (
        <button className="btn-primary" onClick={handleConnect}>
          <Wallet size={18} />
          <span>Connect Wallet</span>
        </button>
      )}
    </header>
  );
};

export default Navbar;
