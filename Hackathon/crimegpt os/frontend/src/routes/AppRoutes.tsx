import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { ROUTES } from "../constants/routes";
import { ProtectedRoute } from "./ProtectedRoute";

// Layouts
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Pages
import Login from "../pages/Authentication/Login";
import ForgotPassword from "../pages/Authentication/ForgotPassword";
import ResetPassword from "../pages/Authentication/ResetPassword";
import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import Roles from "../pages/Roles";
import Permissions from "../pages/Permissions";
import Audit from "../pages/Audit";
import Profile from "../pages/Profile";
import Settings from "../pages/Settings";
import Notifications from "../pages/Notifications";

// Placeholder Module Pages
import AIAssistant from "../pages/AIAssistant";
import Analytics from "../pages/Analytics";
import Cases from "../pages/Cases";
import Documents from "../pages/Documents";
import Evidence from "../pages/Evidence";
import OCR from "../pages/OCR";
import Legal from "../pages/Legal";
import Search from "../pages/Search";
import Investigation from "../pages/Investigation";

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
        <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />
      </Route>

      {/* Protected Mainframe Application Routes */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
        <Route path={ROUTES.USERS} element={<Users />} />
        <Route path={ROUTES.ROLES} element={<Roles />} />
        <Route path={ROUTES.PERMISSIONS} element={<Permissions />} />
        <Route path={ROUTES.AUDIT} element={<Audit />} />
        <Route path={ROUTES.PROFILE} element={<Profile />} />
        <Route path={ROUTES.SETTINGS} element={<Settings />} />
        <Route path={ROUTES.NOTIFICATIONS} element={<Notifications />} />
        
        {/* Intelligence Module Placeholders */}
        <Route path={ROUTES.AI_ASSISTANT} element={<AIAssistant />} />
        <Route path={ROUTES.ANALYTICS} element={<Analytics />} />
        <Route path={ROUTES.CASES} element={<Cases />} />
        <Route path={ROUTES.DOCUMENTS} element={<Documents />} />
        <Route path={ROUTES.EVIDENCE} element={<Evidence />} />
        <Route path={ROUTES.OCR} element={<OCR />} />
        <Route path={ROUTES.LEGAL} element={<Legal />} />
        <Route path={ROUTES.SEARCH} element={<Search />} />
        <Route path={ROUTES.INVESTIGATION} element={<Investigation />} />
      </Route>

      {/* Redirect wildcards back to main login/dashboard */}
      <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
    </Routes>
  );
};
