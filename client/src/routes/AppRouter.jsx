import { Routes, Route, Navigate } from 'react-router-dom';

import PublicLayout from '../layouts/PublicLayout';
import AdminLayout from '../layouts/AdminLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import AdminRoute from '../components/auth/AdminRoute';
import GuestRoute from '../components/auth/GuestRoute';

// Public Pages (15)
import HomePage from '../pages/public/HomePage';
import ServicesPage from '../pages/public/ServicesPage';
import OverviewPage from '../pages/public/OverviewPage';
import ServiceDetailPage from '../pages/public/ServiceDetailPage';
import PortfolioPage from '../pages/public/PortfolioPage';
import PortfolioDetailPage from '../pages/public/PortfolioDetailPage';
import AboutFaqsPage from '../pages/public/AboutFaqsPage';
import ContactPage from '../pages/public/ContactPage';
import EnquiryPage from '../pages/public/EnquiryPage';
import EnquirySuccessPage from '../pages/public/EnquirySuccessPage';
import PrivacyPage from '../pages/public/PrivacyPage';
import TermsPage from '../pages/public/TermsPage';
import CookiesPage from '../pages/public/CookiesPage';
import NotFoundPage from '../pages/public/NotFoundPage';
import ServiceUnavailablePage from '../pages/public/ServiceUnavailablePage';

// User Auth & Phase 2 Portal Pages (4)
import LoginPage from '../pages/user/LoginPage';
import ForgotAccessPage from '../pages/user/ForgotAccessPage';
import MyEnquiriesPage from '../pages/user/MyEnquiriesPage';
import ProfilePage from '../pages/user/ProfilePage';

// Admin Panel Pages (15)
import AdminLoginPage from '../pages/admin/AdminLoginPage';
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminEnquiriesPage from '../pages/admin/AdminEnquiriesPage';
import AdminServicesPage from '../pages/admin/AdminServicesPage';
import AdminContentPage from '../pages/admin/AdminContentPage';
import AdminBannersPage from '../pages/admin/AdminBannersPage';
import AdminPortfolioPage from '../pages/admin/AdminPortfolioPage';
import AdminMediaPage from '../pages/admin/AdminMediaPage';
import AdminSettingsPage from '../pages/admin/AdminSettingsPage';
import AdminSocialLinksPage from '../pages/admin/AdminSocialLinksPage';
import AdminReportsPage from '../pages/admin/AdminReportsPage';
import AdminNotificationsPage from '../pages/admin/AdminNotificationsPage';
import AdminAppVersionsPage from '../pages/admin/AdminAppVersionsPage';
import AdminAuditLogsPage from '../pages/admin/AdminAuditLogsPage';
import AdminSeoPage from '../pages/admin/AdminSeoPage';

export default function AppRouter() {
  return (
    <Routes>
      {/* Public & User Portal Layout */}
      <Route element={<PublicLayout />}>
        {/* Public Pages (15) */}
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/overview" element={<OverviewPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/portfolio/:slug" element={<PortfolioDetailPage />} />
        <Route path="/about-faqs" element={<AboutFaqsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/enquiry" element={<EnquiryPage />} />
        <Route path="/enquiry/success" element={<EnquirySuccessPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/cookies" element={<CookiesPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="/503" element={<ServiceUnavailablePage />} />

        {/* Guest-Only Auth Pages */}
        <Route
          path="/login"
          element={
            <GuestRoute mode="user">
              <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path="/forgot-access"
          element={
            <GuestRoute mode="user">
              <ForgotAccessPage />
            </GuestRoute>
          }
        />

        {/* Protected User Portal Pages */}
        <Route
          path="/my-enquiries"
          element={
            <ProtectedRoute>
              <MyEnquiriesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        {/* Wildcard 404 fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Admin Login (Guest-only for admins) */}
      <Route
        path="/admin/login"
        element={
          <GuestRoute mode="admin">
            <AdminLoginPage />
          </GuestRoute>
        }
      />

      {/* Protected Admin Panel Layout (ALL 14 modules guarded by AdminRoute) */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboardPage />} />
        <Route path="enquiries" element={<AdminEnquiriesPage />} />
        <Route path="services" element={<AdminServicesPage />} />
        <Route path="content" element={<AdminContentPage />} />
        <Route path="banners" element={<AdminBannersPage />} />
        <Route path="portfolio" element={<AdminPortfolioPage />} />
        <Route path="media" element={<AdminMediaPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route path="social-links" element={<AdminSocialLinksPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="notifications" element={<AdminNotificationsPage />} />
        <Route path="app-versions" element={<AdminAppVersionsPage />} />
        <Route path="audit-logs" element={<AdminAuditLogsPage />} />
        <Route path="seo" element={<AdminSeoPage />} />
      </Route>
    </Routes>
  );
}
