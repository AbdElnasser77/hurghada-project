import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LanguageProvider } from './context/LanguageContext';
import { WhatsAppProvider } from './context/WhatsAppContext';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <WhatsAppProvider>
        <App />
      </WhatsAppProvider>
    </LanguageProvider>
  </StrictMode>
);
