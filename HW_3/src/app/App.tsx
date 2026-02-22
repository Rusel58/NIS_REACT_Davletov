import { RouterProvider } from 'react-router-dom';
import { router } from './router/routes';
import { AppProvider } from './providers/AppProvider';
import { ThemeProvider } from './providers/ThemeProvider';
import { AuthInit } from '@/features/auth';
import { ErrorBoundary } from '@/shared/ui';

export function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <ThemeProvider>
          <AuthInit>
            <RouterProvider router={router} />
          </AuthInit>
        </ThemeProvider>
      </AppProvider>
    </ErrorBoundary>
  );
}
