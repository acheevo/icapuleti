import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { APP_CONFIG } from '@/config/app';
import { language, restaurant } from '@/content/restaurant';
import './restaurant.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Failed to find the root element');

document.documentElement.lang = language;
document.title = `${APP_CONFIG.name} | ${restaurant.titleSuffix}`;
document.querySelector('meta[name="description"]')?.setAttribute('content', restaurant.description);
const structuredData = document.createElement('script');
structuredData.type = 'application/ld+json';
structuredData.textContent = JSON.stringify(restaurant.structuredData);
document.head.append(structuredData);

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
