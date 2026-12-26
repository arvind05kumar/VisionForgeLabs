import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/global.css';

const rootEl = document.getElementById('root')!;
const hasPrerenderedMarkup =
  rootEl.innerHTML.trim().length > 0 && !rootEl.innerHTML.includes('<!--__APP_HTML__-->');

if (hasPrerenderedMarkup) {
  ReactDOM.hydrateRoot(
    rootEl,
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
