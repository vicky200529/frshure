import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import GrowthAnalyticsHub from './pages/growth-analytics-hub';
import ProfileBuilder from './pages/profile-builder';
import JobDiscoveryEngine from './pages/job-discovery-engine';
import EmployerConnectPortal from './pages/employer-connect-portal';
import StudentDashboard from './pages/student-dashboard';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<EmployerConnectPortal />} />
        <Route path="/growth-analytics-hub" element={<GrowthAnalyticsHub />} />
        <Route path="/profile-builder" element={<ProfileBuilder />} />
        <Route path="/job-discovery-engine" element={<JobDiscoveryEngine />} />
        <Route path="/employer-connect-portal" element={<EmployerConnectPortal />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
