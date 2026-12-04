import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import LegalPage from './components/LegalPage.tsx';
import './index.css';

const path = window.location.pathname.replace(/\/+$/, '');

createRoot(document.getElementById('root')!).render(
  path === '/mentions-legales' ? (
    <LegalPage kind="mentions" />
  ) : path === '/confidentialite' ? (
    <LegalPage kind="confidentialite" />
  ) : (
    <App />
  ),
);
