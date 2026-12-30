import { createHashRouter, Navigate } from 'react-router';
import { HomePage } from './HomePage';

// Hash routes (#/…) because GitHub Pages does not rewrite URLs.
export const router = createHashRouter([
  { path: '/', element: <HomePage /> },
  { path: '*', element: <Navigate to="/" replace /> },
]);
