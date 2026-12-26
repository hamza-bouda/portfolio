import type {} from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App.tsx';
import '@fontsource-variable/mona-sans/wdth.css';
import './styles/index.css';

declare module 'react' {
  interface CSSProperties {
    [variable: `--${string}`]: string | number | undefined;
  }
}

createRoot(document.getElementById('root')!).render(<App />);
