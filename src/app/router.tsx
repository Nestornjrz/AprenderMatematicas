import { createHashRouter, Navigate } from 'react-router';
import { HomePage } from './HomePage';
import { Layout } from './Layout';

// Hash routes (#/…) because GitHub Pages does not rewrite URLs.
export const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
