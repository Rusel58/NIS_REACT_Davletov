import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('No #root element');

function LoadingScreen() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        fontFamily: 'sans-serif',
        background: '#f5f5f5',
        color: '#374151',
      }}
    >
      <p style={{ margin: 0 }}>Loading app…</p>
    </div>
  );
}

const root = createRoot(rootEl);
root.render(<LoadingScreen />);

Promise.all([
  import('@/shared/config/i18n'),
  import('./app/App'),
])
  .then(([, { App }]) => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    );
  })
  .catch((e) => {
    const message = e instanceof Error ? e.message : String(e);
    root.render(
      <div
        style={{
          padding: 20,
          color: '#b91c1c',
          fontFamily: 'sans-serif',
          maxWidth: 600,
        }}
      >
        <h1>Error loading app</h1>
        <pre style={{ whiteSpace: 'pre-wrap' }}>{message}</pre>
      </div>
    );
    console.error(e);
  });
