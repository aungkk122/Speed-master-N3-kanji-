import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './liquid-glass.css';
import {initPWA} from './pwa.js';

createRoot(document.getElementById('root')!).render(<App />);

initPWA();
