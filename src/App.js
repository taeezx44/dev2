import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Dev2</h1>
        <p>Your modern web application is now live!</p>
        <div className="features">
          <div className="feature">
            <h3>🚀 Fast</h3>
            <p>Built with React for optimal performance</p>
          </div>
          <div className="feature">
            <h3>📱 Responsive</h3>
            <p>Works perfectly on all devices</p>
          </div>
          <div className="feature">
            <h3>🎨 Modern</h3>
            <p>Clean and beautiful user interface</p>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
