import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

// Layouts
import { PublicLayout } from './layouts/PublicLayout';
import { CustomerLayout } from './layouts/CustomerLayout';
import { TailorLayout } from './layouts/TailorLayout';
import { AdminLayout } from './layouts/AdminLayout';

// Route Guards
import { ProtectedRoute } from './guards/ProtectedRoute';

// Public Pages
import { LandingPage } from '../features/landing/LandingPage';
import { HowItWorksPage } from '../features/public/HowItWorksPage';
import { TailorsPage } from '../features/public/TailorsPage';
import { InspirationPage } from '../features/public/InspirationPage';
import { NotFoundPage } from '../features/public/NotFoundPage';

// Auth Pages
import { LoginPage } from '../features/auth/LoginPage';
import { SignupPage } from '../features/auth/SignupPage';
import { OnboardingPage } from '../features/auth/OnboardingPage';

// Protected Customer Pages
import { CustomerDashboard } from '../features/customer/CustomerDashboard';
import { CustomerOrders } from '../features/customer/CustomerOrders';
import { CustomerStudio } from '../features/customer/CustomerStudio';
import { CustomerMeasurements } from '../features/customer/CustomerMeasurements';
import { CustomerProfile } from '../features/customer/CustomerProfile';

// Protected Tailor Pages
import { TailorDashboard } from '../features/tailor/TailorDashboard';
import { TailorSchedule } from '../features/tailor/TailorSchedule';
import { TailorKyc } from '../features/tailor/TailorKyc';
import { TailorEarnings } from '../features/tailor/TailorEarnings';

// Protected Admin Pages
import { AdminDashboard } from '../features/admin/AdminDashboard';
import { AdminTailors } from '../features/admin/AdminTailors';
import { AdminOrders } from '../features/admin/AdminOrders';
import { AdminAnalytics } from '../features/admin/AdminAnalytics';

export const router = createBrowserRouter([
  // Public Section
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'how-it-works', element: <HowItWorksPage /> },
      { path: 'tailors', element: <TailorsPage /> },
      { path: 'inspiration', element: <InspirationPage /> },
    ],
  },

  // Auth Section
  { path: '/login', element: <LoginPage /> },
  { path: '/signup', element: <SignupPage /> },
  { 
    path: '/onboarding', 
    element: (
      <ProtectedRoute>
        <OnboardingPage />
      </ProtectedRoute>
    ) 
  },

  // Protected Customer Portal (/app/*)
  {
    path: '/app',
    element: (
      <ProtectedRoute allowedRoles={['customer']}>
        <CustomerLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <CustomerDashboard /> },
      { path: 'orders', element: <CustomerOrders /> },
      { path: 'studio', element: <CustomerStudio /> },
      { path: 'measurements', element: <CustomerMeasurements /> },
      { path: 'profile', element: <CustomerProfile /> },
      { path: '*', element: <Navigate to="/app" replace /> },
    ],
  },

  // Protected Tailor Portal (/tailor/*)
  {
    path: '/tailor',
    element: (
      <ProtectedRoute allowedRoles={['tailor']}>
        <TailorLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <TailorDashboard /> },
      { path: 'schedule', element: <TailorSchedule /> },
      { path: 'kyc', element: <TailorKyc /> },
      { path: 'earnings', element: <TailorEarnings /> },
      { path: '*', element: <Navigate to="/tailor" replace /> },
    ],
  },

  // Protected Admin Portal (/admin/*)
  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'tailors', element: <AdminTailors /> },
      { path: 'orders', element: <AdminOrders /> },
      { path: 'analytics', element: <AdminAnalytics /> },
      { path: '*', element: <Navigate to="/admin" replace /> },
    ],
  },

  // Global 404 Route
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
