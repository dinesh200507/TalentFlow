import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';

async function prepareMswNonBlocking() {
  if (!import.meta.env.DEV) return;
  try {
    const { worker } = await import('./mocks/browser');
    await worker.start({
      onUnhandledRequest: 'bypass',
      serviceWorker: { url: '/mockServiceWorker.js' },
    });
  } catch (err) {
    // If MSW fails to register (e.g., worker file missing), continue without it
    console.warn('[MSW] disabled:', err);
  }
}

// Render immediately; start MSW in the background so failures don't block the app
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

prepareMswNonBlocking();
