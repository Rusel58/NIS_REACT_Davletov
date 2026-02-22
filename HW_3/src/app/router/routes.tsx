import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';
import { MainLayout } from '@/widgets/layout';

const DashboardPage = lazy(() => import('@/pages/dashboard'));
const ProductsListPage = lazy(() => import('@/pages/products-list'));
const ProductDetailPage = lazy(() => import('@/pages/product-detail'));
const ProfilePage = lazy(() => import('@/pages/profile'));
const SettingsPage = lazy(() => import('@/pages/settings'));
const LogoutPage = lazy(() => import('@/pages/logout'));
const LoginPage = lazy(() => import('@/pages/login'));
const RegisterPage = lazy(() => import('@/pages/register'));
const NotFoundPage = lazy(() => import('@/pages/not-found'));

function LazyPage({ Component }: { Component: React.LazyExoticComponent<React.ComponentType> }) {
  return (
    <Suspense fallback={<div className="page-loading" role="status">Loading…</div>}>
      <Component />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <PublicRoute>
        <LazyPage Component={LoginPage} />
      </PublicRoute>
    ),
  },
  {
    path: '/register',
    element: (
      <PublicRoute>
        <LazyPage Component={RegisterPage} />
      </PublicRoute>
    ),
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <LazyPage Component={DashboardPage} /> },
      { path: 'products', element: <LazyPage Component={ProductsListPage} /> },
      { path: 'products/:id', element: <LazyPage Component={ProductDetailPage} /> },
      { path: 'profile', element: <LazyPage Component={ProfilePage} /> },
      { path: 'settings', element: <LazyPage Component={SettingsPage} /> },
      { path: 'logout', element: <LazyPage Component={LogoutPage} /> },
    ],
  },
  { path: '*', element: <LazyPage Component={NotFoundPage} /> },
]);
