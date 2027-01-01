import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { router } from './app/router';
import { applyFontScale, readFontScale } from './settings/fontScale';
import './i18n';
import '@fontsource-variable/overpass/index.css';
import './index.css';

applyFontScale(readFontScale());

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root element');

createRoot(root).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
