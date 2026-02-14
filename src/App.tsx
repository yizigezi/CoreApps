import React from 'react';

export default function App() {
  return (
    <div className="app">
      <h1>CoreApps</h1>
      <p>React + Vite + Electron + TypeScript</p>
      <button
        type="button"
        onClick={() => window.electronAPI?.openExternal('https://electronjs.org')}
      >
        Open Electron Docs
      </button>
    </div>
  );
}
