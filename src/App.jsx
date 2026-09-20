import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Public
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';

// Entrepreneur Pages
import EntrepreneurDashboard from './pages/entrepreneur/EntrepreneurDashboard';
import ProjectsPage from './pages/entrepreneur/ProjectsPage';
import ApprovalNavigatorPage from './pages/entrepreneur/ApprovalNavigatorPage';
import DocumentVaultPage from './pages/entrepreneur/DocumentVaultPage';
import ApplicationsPage from './pages/entrepreneur/ApplicationsPage';
import CompliancePage from './pages/entrepreneur/CompliancePage';
import InspectionsPage from './pages/entrepreneur/InspectionsPage';
import IncentivesPage from './pages/entrepreneur/IncentivesPage';
import LicencesPage from './pages/entrepreneur/LicencesPage';
import RenewalsPage from './pages/entrepreneur/RenewalsPage';
import GrievancesPage from './pages/entrepreneur/GrievancesPage';
import AIAssistantPage from './pages/entrepreneur/AIAssistantPage';
import NotificationsPage from './pages/entrepreneur/NotificationsPage';
import ChangeImpactPage from './pages/entrepreneur/ChangeImpactPage';
import DependencyGraphPage from './pages/entrepreneur/DependencyGraphPage';
import DepartmentPipelinePage from './pages/entrepreneur/DepartmentPipelinePage';

// Settings & Support
import SettingsPage from './pages/settings/SettingsPage';
import HelpPage from './pages/support/HelpPage';

// Government Officer Pages
import OfficerDashboard from './pages/officer/OfficerDashboard';
import OfficerSLAMonitorPage from './pages/officer/OfficerSLAMonitorPage';

// Inspector Pages
import InspectorDashboard from './pages/inspector/InspectorDashboard';
import InspectorWorkspacePage from './pages/inspector/InspectorWorkspacePage';
import InspectorReportPage from './pages/inspector/InspectorReportPage';

// Other Government portals
import DepartmentDashboard from './pages/department/DepartmentDashboard';
import PolicyDashboard from './pages/policymaker/PolicyDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';

import { ProjectProvider } from './context/ProjectContext';
import ErrorBoundary from './components/ui/ErrorBoundary';

export default function App() {
  // Global portal switcher state - makes demo switching instant
  const [portal, setPortal] = useState('entrepreneur');

  const portalProps = { portal, onPortalChange: (p) => setPortal(p) };

  return (
    <ErrorBoundary>
      <ProjectProvider>
        <BrowserRouter>
          <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<LoginPage />} />

          {/* Entrepreneur Portal Routes */}
          <Route path="/dashboard" element={<EntrepreneurDashboard {...portalProps} />} />
          <Route path="/projects" element={<ProjectsPage {...portalProps} />} />
          <Route path="/approval-navigator" element={<ApprovalNavigatorPage {...portalProps} />} />
          <Route path="/dependency-graph" element={<DependencyGraphPage {...portalProps} />} />
          <Route path="/department-pipeline" element={<DepartmentPipelinePage {...portalProps} />} />
          <Route path="/change-impact" element={<ChangeImpactPage {...portalProps} />} />
          <Route path="/document-vault" element={<DocumentVaultPage {...portalProps} />} />
          <Route path="/applications" element={<ApplicationsPage {...portalProps} />} />
          <Route path="/compliance" element={<CompliancePage {...portalProps} />} />
          <Route path="/inspections" element={<InspectionsPage {...portalProps} />} />
          <Route path="/incentives" element={<IncentivesPage {...portalProps} />} />
          <Route path="/licences" element={<LicencesPage {...portalProps} />} />
          <Route path="/renewals" element={<RenewalsPage {...portalProps} />} />
          <Route path="/grievances" element={<GrievancesPage {...portalProps} />} />
          <Route path="/notifications" element={<NotificationsPage {...portalProps} />} />
          <Route path="/ai-assistant" element={<AIAssistantPage {...portalProps} />} />
          <Route path="/help" element={<HelpPage {...portalProps} />} />
          <Route path="/settings" element={<SettingsPage {...portalProps} />} />

          {/* Government Officer Portal */}
          <Route path="/officer" element={<OfficerDashboard {...portalProps} />} />
          <Route path="/officer/sla" element={<OfficerSLAMonitorPage {...portalProps} />} />
          <Route path="/officer/inspections" element={<InspectorWorkspacePage {...portalProps} />} />
          <Route path="/officer/*" element={<OfficerDashboard {...portalProps} />} />

          {/* Inspector Portal */}
          <Route path="/inspector" element={<InspectorDashboard {...portalProps} />} />
          <Route path="/inspector/workspace" element={<InspectorWorkspacePage {...portalProps} />} />
          <Route path="/inspector/report" element={<InspectorReportPage {...portalProps} />} />
          <Route path="/inspector/*" element={<InspectorDashboard {...portalProps} />} />

          {/* Department Head Portal */}
          <Route path="/department" element={<DepartmentDashboard {...portalProps} />} />
          <Route path="/department/*" element={<DepartmentDashboard {...portalProps} />} />

          {/* Policy Maker Portal */}
          <Route path="/policy" element={<PolicyDashboard {...portalProps} />} />
          <Route path="/policy/*" element={<PolicyDashboard {...portalProps} />} />

          {/* Admin Portal */}
          <Route path="/admin" element={<AdminDashboard {...portalProps} />} />
          <Route path="/admin/*" element={<AdminDashboard {...portalProps} />} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ProjectProvider>
  </ErrorBoundary>
  );
}
