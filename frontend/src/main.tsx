import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// React entry point. Mounts the <App /> component on the element with id "root".
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);