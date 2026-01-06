import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import GymSetup from "../pages/GymSetup";
import AddMember from "../pages/AddMember";
import MembersList from "../pages/MembersList";
import FeeDueMembers from "../pages/FeeDueMembers";


import AdminLogin from "../pages/admin/AdminLogin";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminGymMembers from "../pages/admin/AdminGymMembers";

import ProtectedRoute from "./ProtectedRoute";
import OnboardingRoute from "./OnboardingRoute";
import AdminProtectedRoute from "./AdminProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* User */}
      <Route path="/login" element={<Login />} />

      <Route
        path="/setup-gym"
        element={
          <ProtectedRoute>
            <GymSetup />
          </ProtectedRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <OnboardingRoute>
              <Dashboard />
            </OnboardingRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/add-member"
        element={
          <ProtectedRoute>
            <OnboardingRoute>
              <AddMember />
            </OnboardingRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/members"
        element={
          <ProtectedRoute>
            <OnboardingRoute>
              <MembersList />
            </OnboardingRoute>
          </ProtectedRoute>
        }
      />

      <Route
        path="/fee-due"
        element={
          <ProtectedRoute>
            <OnboardingRoute>
              <FeeDueMembers />
            </OnboardingRoute>
          </ProtectedRoute>
        }
      />

      {/* Admin */}
      <Route path="/admin-login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminDashboard />
          </AdminProtectedRoute>
        }
      />
      <Route
  path="/admin/gym/:gymId/members"
  element={
    <AdminProtectedRoute>
      <AdminGymMembers />
    </AdminProtectedRoute>
  }
/>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
