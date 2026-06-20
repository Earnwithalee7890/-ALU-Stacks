import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="app-wrapper">
      <div className="container">
        <Navbar />
        <main>
          <Hero />
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default App;
