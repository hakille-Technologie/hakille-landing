import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/components/Layout/RootLayout';
import { routes } from './routes.config';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Toaster } from '@/components/ui/toaster';

/**
 * Main router configuration with React Router v7 features
 * - Relative route paths for better maintainability
 * - Error boundaries for graceful error handling
 * - Data loading and action handling
 * - Proper route organization with public and protected routes
 */
export const router = createBrowserRouter(
  [
    {
      element: (
        <>
          <RootLayout />
          <Toaster />
        </>
      ),
      errorElement: <ErrorBoundary />,
      children: routes,
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
      v7_normalizeFormMethod: true,
      v7_fetcherPersist: true,
    },
    basename: '/', // Set this if your app is not hosted at the root
  }
);
