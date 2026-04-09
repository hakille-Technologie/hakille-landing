import { lazy, Suspense } from 'react';
import { RouteObject } from 'react-router-dom';
import { LandingLayout } from '@/pages/Landing/Layout';
import { LoadingSkeleton } from '@/components/Common/LoadingSkeleton';

// Landing pages
import LandingPage from '@/pages/Landing';

// Utility function for lazy loading
function withSuspense(Component: React.ComponentType) {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <Component />
    </Suspense>
  );
}

// Lazy loaded model pages
const ModelsOverviewPage = lazy(() => import('../pages/Landing/Models/ModelsOverview'));
const ModelDetailsPage = lazy(() => import('../pages/Landing/Models/ModelDetails'));
const ModelArchitecturePage = lazy(() => import('../pages/Landing/Models/ModelArchitecture'));
const ModelCaseStudiesPage = lazy(() => import('../pages/Landing/Models/ModelCaseStudies'));

// Lazy loaded pages
const IntelligencePage = lazy(() => import('../pages/Landing/Intelligence/IntelligencePage'));
const ApplicationsPage = lazy(() => import('../pages/Landing/Applications/ApplicationsPage'));
const AfricaPage = lazy(() => import('../pages/Landing/Africa/AfricaPage'));
const ResearchPage = lazy(() => import('../pages/Landing/Research/ResearchPage'));
const AGIPage = lazy(() => import('../pages/Landing/AGI/AGIPage'));
const ContactPage = lazy(() => import('../pages/Landing/Contact/ContactPage'));
const CareersPage = lazy(() => import('../pages/Landing/Careers/CareersPage'));
const AboutPage = lazy(() => import('../pages/Landing/About/AboutPage'));
const PartnersPage = lazy(() => import('../pages/Landing/Partners/PartnersPage'));
const PublicationsPage = lazy(() => import('../pages/Landing/Publications/PublicationsPage'));

// Legal pages
const TermsOfServicePage = lazy(() => import('../pages/Landing/Legal/TermsOfService'));
const PrivacyPolicyPage = lazy(() => import('../pages/Landing/Legal/PrivacyPolicy'));
const SecurityPage = lazy(() => import('../pages/Landing/Legal/SecurityPage'));

// 404 page
const NotFoundPage = lazy(() => import('../pages/Landing/NotFound/NotFoundPage'));

export const landingRoutes: RouteObject[] = [
  {
    element: <LandingLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: 'intelligence', element: withSuspense(IntelligencePage) },
      { path: 'applications', element: withSuspense(ApplicationsPage) },
      { path: 'africa', element: withSuspense(AfricaPage) },
      { path: 'research', element: withSuspense(ResearchPage) },
      { path: 'agi', element: withSuspense(AGIPage) },
      { path: 'contact', element: withSuspense(ContactPage) },
      { path: 'careers', element: withSuspense(CareersPage) },
      { path: 'about', element: withSuspense(AboutPage) },
      { path: 'partners', element: withSuspense(PartnersPage) },
      { path: 'publications', element: withSuspense(PublicationsPage) },
      { path: 'models', element: withSuspense(ModelsOverviewPage) },
      { path: 'models/:modelId', element: withSuspense(ModelDetailsPage) },
      { path: 'research/architecture', element: withSuspense(ModelArchitecturePage) },
      { path: 'case-studies', element: withSuspense(ModelCaseStudiesPage) },
      { path: 'terms', element: withSuspense(TermsOfServicePage) },
      { path: 'privacy', element: withSuspense(PrivacyPolicyPage) },
      { path: 'security', element: withSuspense(SecurityPage) },
    ],
  },
];

export const routes: RouteObject[] = [
  ...landingRoutes,
  {
    path: '*',
    element: withSuspense(NotFoundPage),
  },
];
