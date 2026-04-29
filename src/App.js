import React from 'react';
import './App.css';

function App() {
  return (
    <div className="container">
      {/* Background decoration */}
      <div className="bg-shape shape-1"></div>
      <div className="bg-shape shape-2"></div>
      
      {/* Main Content */}
      <div className="content">
        <div className="logo-wrapper">
          <div className="heart-icon">❤️</div>
        </div>
        
        <h1 className="title">
          Cromaria Care <span className="">Foundation</span>
        </h1>
        
        <div className="status-badge">
          <span className="dot m"></span>
          Under Construction
        </div>
        
        <div className="progress-section">
          <div className="progress-label">
            <span>Site Launch Progress</span>
            <span className="percentage">2%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '2%' }}></div>
          </div>
          <p className="progress-note">
            Our website is being built with care. 
            <br />
            <strong>Site will be visible on 20% completion</strong>
          </p>
        </div>
        
        <div className="contact-info">
          <p>Coming soon to serve you better ✨</p>
        </div>
      </div>
    </div>
  );
}

export default App;