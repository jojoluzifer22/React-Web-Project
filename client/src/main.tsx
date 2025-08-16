import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.tsx';

import '@fontsource/prompt/300.css'; // light
import '@fontsource/prompt/400.css'; // normal
import '@fontsource/prompt/600.css'; // semi-bold

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        {' '}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
