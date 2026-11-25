import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import AppRoutes  from './app-routes';
import './index.css';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <RouterProvider router={AppRoutes} />
  </StrictMode>
);
