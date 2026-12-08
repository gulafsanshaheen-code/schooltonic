import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Self-hosted variable fonts: Sora stands in for the reference's licensed
// heading face, Inter for its body text.
import '@fontsource-variable/sora/index.css';
import '@fontsource-variable/inter/index.css';
import '@fontsource/caveat/500.css';
import './styles/index.css';
import { App } from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element in index.html');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
