import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { DoctorDashboardPage } from '../pages/doctor/DoctorDashboardPage';
import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { LandingPage } from '../pages/public/LandingPage';
import { PrivacyPolicy } from '../pages/shared/PrivacyPolicy';
import { TermsOfService } from '../pages/shared/TermsOfService';
import { DoctorPrescriptionsPage } from '../pages/doctor/DoctorPrescriptionsPage';
import { PatientDashboardPage } from '../pages/patient/PatientDashboardPage';
import { HospitalsPage } from '../pages/patient/HospitalsPage';
import { DoctorsPage } from '../pages/patient/DoctorsPage';
import { MedicalHistoryLayout } from '../pages/patient/MedicalHistoryLayout';
import { PatientTimelinePage } from '../pages/patient/PatientTimelinePage';
import LabsPage from '../pages/patient/history/LabsPage';
import DocumentsPage from '../pages/patient/history/DocumentsPage';
import PrescriptionsPage from '../pages/patient/history/PrescriptionsPage';
import { ProfilePage } from '../pages/shared/ProfilePage';
import { SuperAdminDashboardPage } from '../pages/super-admin/SuperAdminDashboardPage';
import { SuperAdminHospitalsPage } from '../pages/super-admin/SuperAdminHospitalsPage';
import { SuperAdminAuditLogsPage } from '../pages/super-admin/SuperAdminAuditLogsPage';
import { SuperAdminSystemConfigPage } from '../pages/super-admin/SuperAdminSystemConfigPage';
import { SuperAdminHospitalAdminsPage } from '../pages/super-admin/SuperAdminHospitalAdminsPage';
import { Layout } from '../components/layouts/Layout';
import { ProtectedRoute } from '../components/shared/ProtectedRoute';
import { LoadingScreen } from '../components/shared/LoadingScreen';
import { ROLES, getDashboardRoute } from '../constants/roles';
import { useAuth } from './providers/AuthContext';
import { TimelineSearchProvider } from './providers/TimelineSearchContext';

function DashboardRedirect() {
  const { user } = useAuth();
  return <Navigate to={getDashboardRoute(user?.role)} replace />;
}

function HomeRoute() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <LoadingScreen />;
  return user ? <Navigate to={getDashboardRoute(user.role)} replace /> : <LandingPage />;
}

function SignedOutRoute({ children }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return <LoadingScreen />;
  if (user) return <Navigate to={getDashboardRoute(user.role)} replace />;
  return children;
}

function RoleBranch({ role }) {
  return <ProtectedRoute allowedRoles={[role]}><Outlet /></ProtectedRoute>;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeRoute />} />
        <Route path="/login" element={<SignedOutRoute><LoginPage /></SignedOutRoute>} />
        <Route path="/register" element={<SignedOutRoute><RegisterPage /></SignedOutRoute>} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="patient" element={<RoleBranch role={ROLES.PATIENT} />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<PatientDashboardPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="hospitals" element={<HospitalsPage />} />
            <Route path="doctors" element={<DoctorsPage />} />
            <Route path="history" element={<TimelineSearchProvider><MedicalHistoryLayout /></TimelineSearchProvider>}>
              <Route index element={<Navigate to="timeline" replace />} />
              <Route path="timeline" element={<PatientTimelinePage />} />
              <Route path="prescriptions" element={<PrescriptionsPage />} />
              <Route path="labs" element={<LabsPage />} />
              <Route path="documents" element={<DocumentsPage />} />
              <Route path="*" element={<Navigate to="timeline" replace />} />
            </Route>
          </Route>
          <Route path="doctor" element={<RoleBranch role={ROLES.DOCTOR} />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DoctorDashboardPage />} />
            <Route path="prescriptions" element={<DoctorPrescriptionsPage />} />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Route>
          <Route path="admin" element={<RoleBranch role={ROLES.HOSPITAL_ADMIN} />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Route>
          <Route path="super-admin" element={<RoleBranch role={ROLES.SUPER_ADMIN} />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<SuperAdminDashboardPage />} />
            <Route path="hospitals" element={<SuperAdminHospitalsPage />} />
            <Route path="hospital-admins" element={<SuperAdminHospitalAdminsPage />} />
            <Route path="audit-logs" element={<SuperAdminAuditLogsPage />} />
            <Route path="platform" element={<SuperAdminSystemConfigPage />} />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Route>
          <Route path="*" element={<DashboardRedirect />} />
        </Route>
        <Route path="*" element={<HomeRoute />} />
      </Routes>
    </BrowserRouter>
  );
}
