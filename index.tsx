
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Safer shim for process.env that preserves existing values
if (typeof window !== 'undefined') {
  (window as any).process = (window as any).process || {};
  (window as any).process.env = {
    ...((window as any).process.env || {}),
    // Preserve injected API_KEY if present
    API_KEY: (window as any).process?.env?.API_KEY || (window as any).API_KEY || ''
  };
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
