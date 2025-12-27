import React from 'react';

function LoadingSpinner() {
  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <p>Loading books...</p>
    </div>
  );
}

export default LoadingSpinner;