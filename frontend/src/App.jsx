import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NoPage from "./pages/NoPage";
import AuthPage from "./pages/AuthPage";
import SupperAdminPage from "./pages/SupperAdminPage";
import AdminPage from "./pages/AdminPage"
import InvestmentsPage from "./pages/InvestmentsPage";
import MyInvestments from "./pages/MyInvestments";
import Profile from "./pages/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import Accounts from "./components/Accounts";
import AccessProtection from "./components/AccessProtection";
import Organization from "./components/Organization";
import ForgotPasswordForm from "./components/ForgotPasswordForm";
import ResetPassword from "./pages/ResetPassword";
import CheckEmail from "./pages/CheckEmail";
import VerifyEmail from "./pages/VerifyEmail";
import FillForm from "./pages/FillForm"
import ManageProjects from "./pages/ManageProjects";
import MapPage from "./pages/MapPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth-page" element={<AuthPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordForm />} />
        <Route path="/reset-password/:userId/:token" element={<ResetPassword />} />
        <Route path="/investments" element={ <InvestmentsPage />} />
        <Route path="/check-email" element={<CheckEmail />} />
        <Route path="/verify-email/:id/:token" element={<VerifyEmail />} />
        <Route path="/fill-form/:id/:token" element={<FillForm />} />

        {/* Protected Routes */}
        <Route
          path="/my-investments"
          element={
            <ProtectedRoute>
              <MyInvestments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/map"
          element={
            <AccessProtection allowedRoles={["admin", "super-admin"]}>
              <MapPage />
            </AccessProtection>
          }
        />

        {/* Super-Admin Routes */}
        <Route
          path="/super-admin"
          element={
            <ProtectedRoute>
              <SupperAdminPage />
            </ProtectedRoute>
          }
        >
          {/* Admin Routes */}
          <Route
            path="admin"
            element={
              <ProtectedRoute>
                <AdminPage /> 
              </ProtectedRoute>
            }
          />
          <Route
            path="accounts"
            element={
              <AccessProtection allowedRoles={["superadmin"]}>
                <Accounts />
              </AccessProtection>
            }
          />
          <Route
            path="manage-projects"
            element={
              <AccessProtection allowedRoles={["superadmin"]}>
                <ManageProjects />
              </AccessProtection>
            }
          />
        </Route>

        <Route path="*" element={<NoPage />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
