import { lazy, Suspense } from 'react';
import { Navigate, Outlet, RouteObject } from 'react-router-dom';
import { LandingLayout } from '@/pages/Landing/Layout';

// Lazy loaded pages
const FeaturesPage = lazy(() => import('@/pages/Landing/AI Model Builder/Features'));
const TemplatesPage = lazy(() => import('@/pages/Landing/AI Model Builder/Templates'));
const CommunityPage = lazy(() => import('@/pages/Landing/AI Model Builder/Community'));


// Landing pages
import LandingPage from '@/pages/Landing';
import { SupportPage } from '@/pages/Landing/AI Model Builder/Support/SupportPage';

// Utility function for lazy loading
function withSuspense(Component: React.ComponentType) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Component />
    </Suspense>
  );
}

// Lazy loaded model pages for landing
const ModelsOverviewPage = lazy(() => import('../pages/Landing/Models/ModelsOverview'));
const ModelDetailsPage = lazy(() => import('../pages/Landing/Models/ModelDetails'));
const ModelArchitecturePage = lazy(() => import('../pages/Landing/Models/ModelArchitecture'));
const ModelCaseStudiesPage = lazy(() => import('../pages/Landing/Models/ModelCaseStudies'));

// Lazy loaded additional pages
const IntelligencePage = lazy(() => import('../pages/Landing/Intelligence/IntelligencePage'));
const ApplicationsPage = lazy(() => import('../pages/Landing/Applications/ApplicationsPage'));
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

export const landingRoutes: RouteObject[] = [
  {
    element: <LandingLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: 'features', element: <FeaturesPage /> },
      { path: 'templates', element: <TemplatesPage /> },
      { path: 'community', element: <CommunityPage /> },
      { path: 'support', element: <SupportPage /> },
      // Intelligence route
      { path: 'intelligence', element: withSuspense(IntelligencePage) },
      // Applications route
      { path: 'applications', element: withSuspense(ApplicationsPage) },
      // Research route
      { path: 'research', element: withSuspense(ResearchPage) },
      // AGI route
      { path: 'agi', element: withSuspense(AGIPage) },
      // Contact route
      { path: 'contact', element: withSuspense(ContactPage) },
      // Careers route
      { path: 'careers', element: withSuspense(CareersPage) },
      // About route
      { path: 'about', element: withSuspense(AboutPage) },
      // Partners route
      { path: 'partners', element: withSuspense(PartnersPage) },
      // Publications route
      { path: 'publications', element: withSuspense(PublicationsPage) },
      // Modèles routes
      { path: 'models', element: withSuspense(ModelsOverviewPage) },
      { path: 'models/:modelId', element: withSuspense(ModelDetailsPage) },
      { path: 'models/llm-alpha', element: withSuspense(ModelDetailsPage) },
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
    element: <Navigate to="/" replace />,
  },
];
