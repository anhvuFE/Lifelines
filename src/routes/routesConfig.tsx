import { lazy, Suspense } from 'react';
import type { RouteObject } from 'react-router-dom';
import { MainLayout, FullscreenLayout } from '@/components/templates';
import { PageLoader } from '@/components/atoms';
import { ROUTES } from '@/constants/routes';

// Lazy load pages for code splitting
const Home = lazy(() => import('@/pages/Home/Home'));
const Products = lazy(() => import('@/pages/Products/Products'));
const SampleExperience = lazy(() => import('@/pages/SampleExperience/SampleExperience'));
const Process = lazy(() => import('@/pages/Process/Process'));
const About = lazy(() => import('@/pages/About/About'));
const Contact = lazy(() => import('@/pages/Contact/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound/NotFound'));

// Wrap lazy components with Suspense
const withSuspense = (Component: React.LazyExoticComponent<React.FC>) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);

export const routesConfig: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: withSuspense(Home),
      },
      {
        path: ROUTES.PRODUCTS.slice(1),
        element: withSuspense(Products),
      },
      {
        path: ROUTES.PROCESS.slice(1),
        element: withSuspense(Process),
      },
      {
        path: ROUTES.ABOUT.slice(1),
        element: withSuspense(About),
      },
      {
        path: ROUTES.CONTACT.slice(1),
        element: withSuspense(Contact),
      },
      {
        path: '*',
        element: withSuspense(NotFound),
      },
    ],
  },
  {
    path: ROUTES.EXPERIENCE,
    element: <FullscreenLayout />,
    children: [
      {
        index: true,
        element: withSuspense(SampleExperience),
      },
    ],
  },
];
