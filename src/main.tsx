import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { setupMockFetch } from './lib/mockFetch.ts';

// Setup Mock Fetch to intercept all REST API calls and run in pure local mode
setupMockFetch();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

